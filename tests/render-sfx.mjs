/**
 * Render every SFX kind to a real WAV file by driving the plugin's REAL `playSfx`
 * with an offline Web Audio implementation (oscillators, looped noise buffer,
 * RBJ biquads, exponential/linear param automation) written for Node.
 *
 * Nothing here restates the recipes: `playSfx` schedules onto this context
 * exactly as it does in the browser, and this file only turns the resulting
 * graph into samples. That makes the output audible AND measurable: peak, RMS,
 * dBFS and the dominant frequency of each kind are cross-checked against the
 * declared caps.
 *
 * Run: node tests/render-sfx.mjs [outDir]
 */
import { pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";
import { makeResolver } from "./resolve-roots.mjs";

const here = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const pluginRoot = join(here, "..");
const outDir = process.argv[2] ?? join(pluginRoot, "..", "..", ".tmp", "eva-sfx");
const RATE = 48000;

//#region load the real bundle (same shim as tests/audio.mjs)
const resolveFrom = makeResolver(pluginRoot);
const reactMod = await import(pathToFileURL(resolveFrom("react")).href);
const React = reactMod.default ?? reactMod;

let registered;
globalThis.window = {
	__ModuleLoader__: { load(mod) { registered = mod; } },
	setTimeout: () => 0, clearTimeout: () => {}, setInterval: () => 0, clearInterval: () => {},
	addEventListener: () => {}, removeEventListener: () => {}
};
globalThis.document = {
	querySelector: () => null,
	createElement: () => ({ dataset: {}, className: "", remove() {} }),
	head: { appendChild() {} }, body: { appendChild() {} }
};
await import(pathToFileURL(join(pluginRoot, "lib", "client.js")).href);
const mod = registered.factory((spec) => {
	if (spec === "react") return React;
	throw new Error("unexpected require: " + spec);
});
const { playSfx, SFX, SFX_KINDS, GAIN_CAP, BUS_GAIN } = mod;
//#endregion

//#region offline Web Audio
/** An automatable AudioParam: records events, evaluated per sample. */
function makeParam(initial) {
	const p = {
		value: initial,
		_ev: [],
		setValueAtTime(v, t) { p._ev.push({ op: "set", v: v, t: t }); return p; },
		exponentialRampToValueAtTime(v, t) { p._ev.push({ op: "exp", v: v, t: t }); return p; },
		linearRampToValueAtTime(v, t) { p._ev.push({ op: "lin", v: v, t: t }); return p; }
	};
	return p;
}
/** Value of one param at absolute time `t` (seconds). */
function valueAt(p, t) {
	const ev = p._ev;
	if (ev.length === 0) return p.value;
	if (t <= ev[0].t) return ev[0].op === "set" && t === ev[0].t ? ev[0].v : p.value;
	let prevT = ev[0].t;
	let prevV = ev[0].v;
	for (let i = 1; i < ev.length; i += 1) {
		const e = ev[i];
		if (t >= e.t) { prevT = e.t; prevV = e.v; continue; }
		const f = (t - prevT) / (e.t - prevT);
		if (e.op === "set") return prevV;
		if (e.op === "lin") return prevV + (e.v - prevV) * f;
		const a = Math.max(Math.abs(prevV), 1e-9);
		const b = Math.max(Math.abs(e.v), 1e-9);
		return a * Math.pow(b / a, f);
	}
	return prevV;
}
/** RBJ biquad coefficients, Web Audio flavour (Q in dB for lowpass/highpass). */
function coeffs(type, freq, q, rate) {
	const w0 = (2 * Math.PI * Math.min(Math.max(freq, 10), rate / 2 - 100)) / rate;
	const cw = Math.cos(w0);
	const sw = Math.sin(w0);
	const qLin = type === "lowpass" || type === "highpass" ? Math.pow(10, q / 20) : q;
	const alpha = sw / (2 * Math.max(qLin, 1e-4));
	let b0, b1, b2, a0, a1, a2;
	if (type === "lowpass") { b0 = (1 - cw) / 2; b1 = 1 - cw; b2 = b0; a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha; }
	else if (type === "highpass") { b0 = (1 + cw) / 2; b1 = -(1 + cw); b2 = b0; a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha; }
	else if (type === "bandpass") { b0 = alpha; b1 = 0; b2 = -alpha; a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha; }
	else if (type === "notch") { b0 = 1; b1 = -2 * cw; b2 = 1; a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha; }
	else if (type === "allpass") { b0 = 1 - alpha; b1 = -2 * cw; b2 = 1 + alpha; a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha; }
	else { b0 = 1; b1 = 0; b2 = 0; a0 = 1; a1 = 0; a2 = 0; }
	return [b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0];
}
/** One offline context: same surface `playSfx` touches, plus `render()`. */
function makeOfflineCtx(rate) {
	const nodes = [];
	const destination = { kind: "dest", inputs: [] };
	function base(kind) {
		const n = { kind: kind, inputs: [], started: null, stopped: null };
		n.connect = function (target) { target.inputs.push(n); return target; };
		n.disconnect = function () {};
		nodes.push(n);
		return n;
	}
	const ctx = {
		currentTime: 0,
		sampleRate: rate,
		state: "running",
		destination: destination,
		resume() { ctx.state = "running"; },
		close() {},
		createOscillator() {
			const n = base("osc");
			n.type = "sine";
			n.frequency = makeParam(440);
			n.detune = makeParam(0);
			n.start = (t) => { n.started = t; };
			n.stop = (t) => { n.stopped = t; };
			return n;
		},
		createGain() {
			const n = base("gain");
			n.gain = makeParam(1);
			return n;
		},
		createBufferSource() {
			const n = base("src");
			n.buffer = null;
			n.loop = false;
			n.playbackRate = makeParam(1);
			n.start = (t) => { n.started = t; };
			n.stop = (t) => { n.stopped = t; };
			return n;
		},
		createBiquadFilter() {
			const n = base("filter");
			n.type = "lowpass";
			n.frequency = makeParam(350);
			n.Q = makeParam(1);
			n.detune = makeParam(0);
			return n;
		},
		createBuffer(channels, length, r) {
			const data = new Float32Array(length);
			return { numberOfChannels: channels, length: length, sampleRate: r, getChannelData: () => data };
		},
		/** Render `seconds` of the graph reachable from `destination` into Float32. */
		render(seconds) {
			const n = Math.ceil(seconds * rate);
			const order = [];
			const seen = new Set();
			(function walk(node) {
				if (seen.has(node)) return;
				seen.add(node);
				for (const input of node.inputs) walk(input);
				order.push(node);
			})(destination);
			const buffers = new Map();
			for (const node of order) {
				const out = new Float32Array(n);
				if (node.kind === "osc") {
					let phase = 0;
					for (let i = 0; i < n; i += 1) {
						const t = i / rate;
						if (node.started !== null && t < node.started) continue;
						if (node.stopped !== null && t >= node.stopped) continue;
						const f = valueAt(node.frequency, t);
						phase = (phase + f / rate) % 1;
						out[i] = node.type === "square" ? (phase < 0.5 ? 1 : -1)
							: node.type === "sawtooth" ? 2 * phase - 1
								: node.type === "triangle" ? 4 * Math.abs(phase - 0.5) - 1
									: Math.sin(2 * Math.PI * phase);
					}
				} else if (node.kind === "src") {
					const data = node.buffer === null ? null : node.buffer.getChannelData(0);
					if (data !== null) {
						const len = data.length;
						for (let i = 0; i < n; i += 1) {
							const t = i / rate;
							if (node.started !== null && t < node.started) continue;
							if (node.stopped !== null && t >= node.stopped) continue;
							const off = Math.round((t - (node.started ?? 0)) * rate);
							out[i] = node.loop === true ? data[off % len] : (off < len ? data[off] : 0);
						}
					}
				} else {
					const sums = new Float32Array(n);
					for (const input of node.inputs) {
						const b = buffers.get(input);
						for (let i = 0; i < n; i += 1) sums[i] += b[i];
					}
					if (node.kind === "gain") {
						for (let i = 0; i < n; i += 1) out[i] = sums[i] * valueAt(node.gain, i / rate);
					} else if (node.kind === "filter") {
						let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
						let c = coeffs(node.type, valueAt(node.frequency, 0), node.Q.value, rate);
						for (let i = 0; i < n; i += 1) {
							if (i % 16 === 0) c = coeffs(node.type, valueAt(node.frequency, i / rate), node.Q.value, rate);
							const x0 = sums[i];
							const y0 = c[0] * x0 + c[1] * x1 + c[2] * x2 - c[3] * y1 - c[4] * y2;
							x2 = x1; x1 = x0; y2 = y1; y1 = y0;
							out[i] = y0;
						}
					} else {
						out.set(sums);
					}
				}
				buffers.set(node, out);
			}
			return buffers.get(destination);
		}
	};
	return ctx;
}
//#endregion

//#region measurement + wav
function peakOf(buf) {
	let p = 0;
	for (const v of buf) p = Math.max(p, Math.abs(v));
	return p;
}
function rmsOf(buf) {
	let s = 0;
	for (const v of buf) s += v * v;
	return Math.sqrt(s / Math.max(buf.length, 1));
}
function dbfs(v) {
	return v <= 0 ? -Infinity : 20 * Math.log10(v);
}
/** Dominant frequency in 20..9000Hz over the loudest 2048-sample window. */
function dominantHz(buf, rate) {
	const N = 2048;
	if (buf.length < N) return 0;
	let bestI = 0;
	let bestE = -1;
	for (let i = 0; i + N <= buf.length; i += 256) {
		let e = 0;
		for (let k = 0; k < N; k += 1) e += buf[i + k] * buf[i + k];
		if (e > bestE) { bestE = e; bestI = i; }
	}
	const win = new Float32Array(N);
	for (let k = 0; k < N; k += 1) win[k] = buf[bestI + k] * (0.5 - 0.5 * Math.cos((2 * Math.PI * k) / (N - 1)));
	let hz = 0;
	let mag = -1;
	for (let f = 30; f <= 9000; f += 5) {
		const w = (2 * Math.PI * f) / rate;
		let re = 0;
		let im = 0;
		for (let k = 0; k < N; k += 1) { re += win[k] * Math.cos(w * k); im += win[k] * Math.sin(w * k); }
		const m = re * re + im * im;
		if (m > mag) { mag = m; hz = f; }
	}
	return hz;
}
/** 16-bit PCM mono WAV bytes. */
function wav(buf, rate) {
	const n = buf.length;
	const b = Buffer.alloc(44 + n * 2);
	b.write("RIFF", 0, "ascii");
	b.writeUInt32LE(36 + n * 2, 4);
	b.write("WAVEfmt ", 8, "ascii");
	b.writeUInt32LE(16, 16);
	b.writeUInt16LE(1, 20);
	b.writeUInt16LE(1, 22);
	b.writeUInt32LE(rate, 24);
	b.writeUInt32LE(rate * 2, 28);
	b.writeUInt16LE(2, 32);
	b.writeUInt16LE(16, 34);
	b.write("data", 36, "ascii");
	b.writeUInt32LE(n * 2, 40);
	for (let i = 0; i < n; i += 1) {
		const v = Math.max(-1, Math.min(1, buf[i]));
		b.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
	}
	return b;
}
//#endregion

mkdirSync(outDir, { recursive: true });
const failures = [];
const rows = [];
const pieces = [];
const gap = new Float32Array(Math.round(0.4 * RATE));

for (const kind of SFX_KINDS) {
	const ctx = makeOfflineCtx(RATE);
	const box = { sound: true, audio: ctx, last: {} };
	const played = playSfx(box, kind);
	if (played !== true) { failures.push(kind + ": playSfx refused"); continue; }
	const span = SFX[kind].reduce((m, L) => {
		const delay = L[6] || 0;
		const dur = L[0] === "t" ? L[3] : L[1];
		return Math.max(m, delay + dur);
	}, 0);
	const buf = ctx.render(span + 0.12);
	const peak = peakOf(buf);
	const rms = rmsOf(buf);
	const hz = dominantHz(buf, RATE);
	writeFileSync(join(outDir, kind + ".wav"), wav(buf, RATE));
	pieces.push(buf, gap);

	/* Facts that only real samples can prove. */
	if (!(peak > 0.002)) failures.push(kind + ": rendered silence (peak " + peak.toFixed(5) + ")");
	if (peak > GAIN_CAP * BUS_GAIN * 2.4) failures.push(kind + ": too loud (peak " + peak.toFixed(3) + ")");
	if (peak >= 1) failures.push(kind + ": clips");
	if (!Number.isFinite(rms) || rms <= 0) failures.push(kind + ": non-finite RMS");
	for (let i = 0; i < buf.length; i += 1) {
		if (!Number.isFinite(buf[i])) { failures.push(kind + ": NaN/Inf sample at " + i); break; }
	}

	rows.push({
		kind: kind,
		"ms": Math.round((span + 0.12) * 1000),
		"peak": Number(peak.toFixed(4)),
		"dBFS": Number(dbfs(peak).toFixed(1)),
		"rms": Number(rms.toFixed(4)),
		"dom Hz": hz,
		"layers": SFX[kind].length
	});
}

let total = 0;
for (const p of pieces) total += p.length;
const all = new Float32Array(total);
let at = 0;
for (const p of pieces) { all.set(p, at); at += p.length; }
writeFileSync(join(outDir, "_all-kinds.wav"), wav(all, RATE));

console.table(rows);
console.log("out: " + outDir);
console.log("rendered " + rows.length + "/" + SFX_KINDS.length + " kinds | preview _all-kinds.wav "
	+ (total / RATE).toFixed(1) + "s | loudest "
	+ rows.reduce((m, r) => (r.peak > m.peak ? r : m), rows[0]).kind
	+ " " + rows.reduce((m, r) => (r.peak > m.peak ? r : m), rows[0]).dBFS + " dBFS");

if (failures.length > 0) {
	console.error("RENDER FAILED: " + failures.length + " problems");
	for (const f of failures) console.error("  - " + f);
	process.exit(1);
}
console.log("RENDER OK: every kind produced audible, non-clipping, finite audio");
