/**
 * Sample-layer test (T21): the user-file half of the audio system, driven without
 * a browser. A fake `window.fetch` serves bytes, a fake `decodeAudioData` returns
 * buffers with chosen peaks, and the real `playSfx` / `playSample` decide what is
 * scheduled and how loud.
 *
 * The four facts this pins down:
 *   (a) a kind with a file plays the file and builds no synth node;
 *   (b) every file is levelled by its own measured peak, not a blanket gain, so a
 *       -0.2 dBFS rip and a -10 dBFS rip come out at the same loudness;
 *   (c) a long file cannot overlap itself - its duration becomes the kind's gap,
 *       even for kinds whose declared throttle is shorter;
 *   (d) a missing / undecodable file falls back to the synthesizer, silently.
 *
 * Run: node tests/sample-layer.mjs
 */
import { pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { makeResolver } from "./resolve-roots.mjs";

const here = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const pluginRoot = join(here, "..");
const resolveFrom = makeResolver(pluginRoot);
const reactMod = await import(pathToFileURL(resolveFrom("react")).href);

const fetched = [];
let registered;
globalThis.window = {
	__ModuleLoader__: { load(m) { registered = m; } },
	setTimeout: () => 0, clearTimeout: () => {}, setInterval: () => 0, clearInterval: () => {},
	addEventListener: () => {}, removeEventListener: () => {},
	/** Serves any name; `missing.mp3` 404s so the fallback path is exercised. */
	fetch(url) {
		fetched.push(url);
		if (String(url).includes("missing")) return Promise.resolve({ ok: false, status: 404 });
		return Promise.resolve({ ok: true, arrayBuffer: () => Promise.resolve(new ArrayBuffer(64)) });
	}
};
globalThis.document = {
	querySelector: () => null, createElement: () => ({ dataset: {}, className: "", remove() {} }),
	head: { appendChild() {} }, body: { appendChild() {} }
};
await import(pathToFileURL(join(pluginRoot, "lib", "client.js")).href);
const mod = registered.factory((spec) => {
	if (spec === "react") return reactMod.default ?? reactMod;
	throw new Error("unexpected require " + spec);
});
const {
	playSfx, SFX, THROTTLE, mapSamples, peakOfBuffer, sampleGainFor,
	SAMPLE_PEAK_TARGET, SAMPLE_GAIN_MAX, BGM_PEAK_TARGET, SAMPLE_ALIAS
} = mod;

const failures = [];
let asserted = 0;
function check(what, ok, detail) {
	asserted += 1;
	if (ok !== true) failures.push(what + (detail === undefined ? "" : ": " + detail));
}

/** A decoded-buffer stand-in whose peak and duration are chosen by the test. */
function fakeBuffer(peak, duration, rate) {
	const r = rate === undefined ? 48000 : rate;
	const len = Math.max(2, Math.round(duration * r));
	const data = new Float32Array(len);
	data[0] = peak;
	data[1] = -peak * 0.5;
	return {
		numberOfChannels: 1, length: len, duration: duration, sampleRate: r,
		getChannelData: () => data
	};
}
/** Recording context: enough surface for both the sample path and the synth path. */
function makeCtx(decoded) {
	const log = { nodes: [], edges: [], decodes: 0 };
	function node(kind) {
		const n = { kind: kind, gain: null, out: [], buffer: null, started: null, stopped: null };
		n.connect = (t) => { n.out.push(t); log.edges.push([n, t]); return t; };
		n.disconnect = () => {};
		log.nodes.push(n);
		return n;
	}
	function param() {
		const p = {
			value: 0,
			setValueAtTime: () => p, exponentialRampToValueAtTime: () => p, linearRampToValueAtTime: () => p
		};
		return p;
	}
	const ctx = {
		currentTime: 0, sampleRate: 48000, state: "running", destination: { kind: "dest" },
		resume() {}, close() {},
		decodeAudioData() {
			log.decodes += 1;
			return decoded === null ? Promise.reject(new Error("undecodable")) : Promise.resolve(decoded);
		},
		createOscillator() {
			const n = node("osc");
			n.frequency = param();
			n.detune = param();
			n.start = (t) => { n.started = t; };
			n.stop = (t) => { n.stopped = t; };
			return n;
		},
		createGain() {
			const n = node("gain");
			n.gain = param();
			return n;
		},
		createBufferSource() {
			const n = node("src");
			n.playbackRate = param();
			n.start = (t) => { n.started = t === undefined ? 0 : t; };
			n.stop = (t) => { n.stopped = t; };
			return n;
		},
		createBiquadFilter() {
			const n = node("filter");
			n.frequency = param();
			n.Q = param();
			n.detune = param();
			return n;
		},
		createBuffer(ch, len, rate) {
			return { numberOfChannels: ch, length: len, sampleRate: rate, getChannelData: () => new Float32Array(len) };
		}
	};
	return { ctx: ctx, log: log };
}
/** Let the decode promise settle. */
const settle = () => new Promise((r) => setImmediate(r));

//#region (0) manifest mapping of the shipped alias table
{
	const mapped = mapSamples([
		{ name: "click.mp3" }, { name: "task-start.mp3" }, { name: "task-done.mp3" }, { name: "alert.mp3" },
		{ name: "berserk.mp3" }, { name: "atfield.mp3" }, { name: "unplug.mp3" }, { name: "bgm.mp3" },
		{ name: "nonsense.mp3" }, { name: "GROWL.mp3" }
	]);
	check("click maps to blip", mapped.map.blip === "click.mp3", mapped.map.blip);
	check("task-start maps to up", mapped.map.up === "task-start.mp3", mapped.map.up);
	check("task-done maps to taskdone", mapped.map.taskdone === "task-done.mp3", mapped.map.taskdone);
	check("alert maps to alarm", mapped.map.alarm === "alert.mp3", mapped.map.alarm);
	check("berserk maps to roar", mapped.map.roar === "berserk.mp3", mapped.map.roar);
	check("a kind-named file maps to itself", mapped.map.atfield === "atfield.mp3" && mapped.map.unplug === "unplug.mp3");
	check("bgm becomes the loop track", mapped.bgm === "bgm.mp3", String(mapped.bgm));
	check("unknown names are reported unused", mapped.unused.indexOf("nonsense.mp3") >= 0);
	check("a legacy alias name is NOT a slot", mapped.map.growl === undefined && mapped.unused.indexOf("GROWL.mp3") >= 0);
	for (const kind of Object.keys(mapped.map)) {
		check("mapped slot '" + kind + "' is a real kind", Array.isArray(SFX[kind]));
	}
	for (const base of Object.keys(SAMPLE_ALIAS)) {
		check("alias " + base + " points at a real kind", Array.isArray(SFX[SAMPLE_ALIAS[base]]));
	}
}
//#endregion

//#region (a) file replaces the recipe, and only from the second call
{
	const buf = fakeBuffer(0.9, 1.2);
	const { ctx, log } = makeCtx(buf);
	const box = { sound: true, audio: ctx, last: {}, samples: { blip: "click.mp3" } };
	check("first call falls back to the synth", playSfx(box, "blip") === true);
	const synthNodes = log.nodes.filter((n) => n.kind === "osc").length;
	check("fallback built the recipe's oscillators", synthNodes === SFX.blip.filter((L) => L[0] === "t").length,
		String(synthNodes));
	check("the file was requested once", fetched.filter((u) => String(u).includes("click.mp3")).length === 1,
		JSON.stringify(fetched));
	await settle();
	await settle();
	check("the file decoded", log.decodes === 1, String(log.decodes));
	ctx.currentTime += 5;
	const before = log.nodes.length;
	check("second call plays the sample", playSfx(box, "blip") === true);
	const added = log.nodes.slice(before);
	check("sample play builds no oscillator", added.every((n) => n.kind !== "osc"),
		added.map((n) => n.kind).join(","));
	check("sample play builds one source + one gain",
		added.filter((n) => n.kind === "src").length === 1 && added.filter((n) => n.kind === "gain").length === 1,
		added.map((n) => n.kind).join(","));
	const src = added.find((n) => n.kind === "src");
	check("the source carries the decoded buffer", src.buffer === buf);
	check("the source started", src.started !== null);
}
//#endregion

//#region (b) per-file levelling
{
	check("peakOfBuffer measures the peak", Math.abs(peakOfBuffer(fakeBuffer(0.75, 0.5)) - 0.75) < 1e-6);
	check("peakOfBuffer of an unreadable buffer is 1",
		peakOfBuffer({ numberOfChannels: 1, length: 4, getChannelData() { throw new Error("no"); } }) === 1);
	check("a hot file is attenuated", Math.abs(sampleGainFor(1, SAMPLE_PEAK_TARGET) - SAMPLE_PEAK_TARGET) < 1e-9);
	check("a quiet file is lifted", sampleGainFor(0.1, SAMPLE_PEAK_TARGET) > sampleGainFor(1, SAMPLE_PEAK_TARGET));
	check("a measurably quiet file is capped, not exploded", sampleGainFor(0.01, SAMPLE_PEAK_TARGET) === SAMPLE_GAIN_MAX);
	check("an unmeasurable (near-silent) file is not amplified at all",
		Math.abs(sampleGainFor(0.0001, SAMPLE_PEAK_TARGET) - SAMPLE_PEAK_TARGET) < 1e-9,
		String(sampleGainFor(0.0001, SAMPLE_PEAK_TARGET)));
	check("bgm target is below the effect target", BGM_PEAK_TARGET < SAMPLE_PEAK_TARGET);

	/* Two files mastered 14dB apart must come out at the same peak. */
	const levels = [];
	for (const peak of [0.98, 0.2]) {
		const buf = fakeBuffer(peak, 0.8);
		const { ctx, log } = makeCtx(buf);
		const box = { sound: true, audio: ctx, last: {}, samples: { blip: "click.mp3" } };
		playSfx(box, "blip");
		await settle();
		await settle();
		ctx.currentTime += 5;
		const before = log.nodes.length;
		playSfx(box, "blip");
		const g = log.nodes.slice(before).find((n) => n.kind === "gain");
		levels.push(g.gain.value * peak);
		check("levelled gain for peak " + peak + " is within cap", g.gain.value <= SAMPLE_GAIN_MAX);
	}
	check("both files land on the same output peak", Math.abs(levels[0] - levels[1]) < 1e-6,
		levels.map((v) => v.toFixed(4)).join(" vs "));
	check("that peak is the declared target", Math.abs(levels[0] - SAMPLE_PEAK_TARGET) < 1e-6, levels[0].toFixed(4));
}
//#endregion

//#region (c) a long file cannot overlap itself
{
	const buf = fakeBuffer(0.9, 5.3);
	const { ctx } = makeCtx(buf);
	const box = { sound: true, audio: ctx, last: {}, samples: { alarm: "alert.mp3" } };
	playSfx(box, "alarm");
	await settle();
	await settle();
	ctx.currentTime += 10;
	check("the sample plays", playSfx(box, "alarm") === true);
	check("declared throttle is shorter than the file", THROTTLE.alarm < buf.duration,
		THROTTLE.alarm + " vs " + buf.duration);
	ctx.currentTime += THROTTLE.alarm + 0.05;
	check("past the declared throttle the file still refuses", playSfx(box, "alarm") === false);
	ctx.currentTime += buf.duration * 0.95;
	check("past the file's own length it plays again", playSfx(box, "alarm") === true);
	/* The four T21 additions must all carry a declared gap now. */
	for (const kind of ["alarm", "up", "atfield", "roar"]) {
		check("kind " + kind + " is throttled", typeof THROTTLE[kind] === "number" && THROTTLE[kind] > 0,
			String(THROTTLE[kind]));
	}
}
//#endregion

//#region (d) refusals fall back to the synth, silently
{
	const noise = [];
	const warn = console.warn;
	const error = console.error;
	console.warn = (...a) => noise.push(a);
	console.error = (...a) => noise.push(a);
	try {
		/* 404 file: synth answers every time, forever. */
		const a = makeCtx(fakeBuffer(0.9, 1));
		const boxA = { sound: true, audio: a.ctx, last: {}, samples: { blip: "missing.mp3" } };
		check("404 file: first call plays the synth", playSfx(boxA, "blip") === true);
		await settle();
		await settle();
		a.ctx.currentTime += 5;
		check("404 file: later calls still play the synth", playSfx(boxA, "blip") === true);
		check("404 file: oscillators were built", a.log.nodes.some((n) => n.kind === "osc"));
		check("404 file: nothing was decoded", a.log.decodes === 0, String(a.log.decodes));

		/* undecodable bytes: same fallback */
		const b = makeCtx(null);
		const boxB = { sound: true, audio: b.ctx, last: {}, samples: { blip: "click.mp3" } };
		playSfx(boxB, "blip");
		await settle();
		await settle();
		b.ctx.currentTime += 5;
		check("undecodable file falls back to the synth", playSfx(boxB, "blip") === true);
		check("undecodable file built oscillators", b.log.nodes.filter((n) => n.kind === "osc").length >= 2);

		/* a sample must not defeat mute, nor an unknown kind */
		const c = makeCtx(fakeBuffer(0.9, 1));
		const boxC = { sound: false, audio: c.ctx, last: {}, samples: { blip: "click.mp3" } };
		check("muted pet ignores samples too", playSfx(boxC, "blip") === false);
		check("muted pet built nothing", c.log.nodes.length === 0, String(c.log.nodes.length));
		const d = makeCtx(fakeBuffer(0.9, 1));
		const boxD = { sound: true, audio: d.ctx, last: {}, samples: { nope: "click.mp3" } };
		check("a sample for an unknown kind is not playable", playSfx(boxD, "nope") === false);
		check("unknown kind built nothing", d.log.nodes.length === 0, String(d.log.nodes.length));
	} finally {
		console.warn = warn;
		console.error = error;
	}
	check("the sample layer logs nothing", noise.length === 0, JSON.stringify(noise).slice(0, 160));
}
//#endregion

if (failures.length > 0) {
	console.error("SAMPLE LAYER FAILED: " + failures.length + " of " + asserted + " assertions");
	for (const f of failures) console.error("  - " + f);
	process.exit(1);
}
console.log("SAMPLE LAYER OK: " + asserted + " assertions passed (manifest mapping, file-over-recipe, "
	+ "per-file levelling to " + SAMPLE_PEAK_TARGET + ", duration-derived throttle, silent fallbacks)");
