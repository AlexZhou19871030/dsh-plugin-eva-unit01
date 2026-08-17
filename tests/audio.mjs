/**
 * Audio-half test without a browser and without speakers: drive the module-scope
 * synthesizer (`playSfx`) with a fake `AudioContext` that records every node,
 * parameter event and connection, then assert the things you cannot hear in a
 * screenshot — that each kind really schedules an envelope, that nothing is
 * louder than the cap, that every refusal path builds zero nodes, and that a
 * hostile or absent Web Audio never throws.
 *
 * Run: node tests/audio.mjs
 */
import { pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { makeResolver } from "./resolve-roots.mjs";

const here = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const pluginRoot = join(here, "..");

/** Resolve one bare specifier from the first root that supplies it. */
const resolveFrom = makeResolver(pluginRoot);

const reactMod = await import(pathToFileURL(resolveFrom("react")).href);
const React = reactMod.default ?? reactMod;

let registered;
/* No AudioContext on this fake window on purpose: assertion (e) needs a page
   where Web Audio simply does not exist. */
globalThis.window = {
	__ModuleLoader__: {
		load(mod) {
			registered = mod;
		}
	},
	setTimeout: () => 0,
	clearTimeout: () => {},
	setInterval: () => 0,
	clearInterval: () => {},
	addEventListener: () => {},
	removeEventListener: () => {}
};
globalThis.document = {
	querySelector: () => null,
	createElement: () => ({ dataset: {}, className: "", remove() {} }),
	head: { appendChild() {} },
	body: { appendChild() {} }
};

await import(pathToFileURL(join(pluginRoot, "lib", "client.js")).href);
if (registered === undefined) throw new Error("bundle never called window.__ModuleLoader__.load");

const mod = registered.factory((spec) => {
	if (spec === "react") return React;
	throw new Error("unexpected require: " + spec);
});

for (const name of ["playSfx", "SFX", "SFX_KINDS", "SFX_ALIAS", "GAIN_CAP", "BUS_GAIN", "THROTTLE", "ACTIONS"]) {
	if (mod[name] === undefined) throw new Error("missing audio export: " + name);
}
const { playSfx, SFX, SFX_KINDS, SFX_ALIAS, GAIN_CAP, BUS_GAIN, THROTTLE, ACTIONS } = mod;

/** Summed-peak ceiling for one kind's overlapping layers (roar is the loudest). */
const OVERLAP_CAP = 0.26;
/** No single kind may keep scheduling past this many seconds. */
const SPAN_CAP = 2;
/** Filter types the recipes are allowed to ask for. */
const FILTERS = ["lowpass", "highpass", "bandpass", "notch", "peaking", "lowshelf", "highshelf", "allpass"];
/** Oscillator waveforms the recipes are allowed to ask for. */
const WAVES = ["sine", "square", "sawtooth", "triangle"];

const failures = [];
let asserted = 0;
/** Assert one fact, collecting failures instead of stopping at the first. */
function check(what, ok, detail) {
	asserted += 1;
	if (ok !== true) failures.push(what + (detail === undefined ? "" : ": " + detail));
}

//#region fake AudioContext
/**
 * A recording stand-in for `AudioContext`.
 * @param opts - `failOsc` / `failResume` / `failBuffer` / `failGain` make the
 *   matching factory throw, standing in for a policy-blocked browser.
 */
function makeCtx(opts) {
	const o = opts || {};
	const log = { nodes: [], edges: [], resumes: 0, buffers: 0 };
	let ids = 0;
	function param(node, name) {
		const p = {
			value: 0,
			setValueAtTime(v, t) {
				node.events.push({ param: name, op: "set", v: v, t: t });
				return p;
			},
			exponentialRampToValueAtTime(v, t) {
				node.events.push({ param: name, op: "exp", v: v, t: t });
				return p;
			},
			linearRampToValueAtTime(v, t) {
				node.events.push({ param: name, op: "lin", v: v, t: t });
				return p;
			}
		};
		return p;
	}
	function node(type) {
		ids += 1;
		const n = { id: ids, kind: type, events: [], out: [], started: null, stopped: null };
		n.connect = function (target) {
			n.out.push(target);
			log.edges.push({ from: n, to: target });
			return target;
		};
		n.disconnect = function () {};
		log.nodes.push(n);
		return n;
	}
	const ctx = {
		currentTime: 0,
		sampleRate: 48000,
		state: "suspended",
		destination: { type: "destination" },
		resume() {
			log.resumes += 1;
			if (o.failResume === true) throw new Error("resume denied by policy");
			ctx.state = "running";
		},
		close() {},
		createOscillator() {
			if (o.failOsc === true) throw new Error("oscillator denied");
			const n = node("osc");
			n.frequency = param(n, "frequency");
			n.detune = param(n, "detune");
			n.start = function (t) {
				n.started = t;
			};
			n.stop = function (t) {
				n.stopped = t;
			};
			return n;
		},
		createGain() {
			if (o.failGain === true) throw new Error("gain denied");
			const n = node("gain");
			n.gain = param(n, "gain");
			return n;
		},
		createBufferSource() {
			const n = node("src");
			n.buffer = null;
			n.loop = false;
			n.playbackRate = param(n, "playbackRate");
			n.start = function (t) {
				n.started = t;
			};
			n.stop = function (t) {
				n.stopped = t;
			};
			return n;
		},
		createBiquadFilter() {
			const n = node("filter");
			n.type = "lowpass";
			n.frequency = param(n, "frequency");
			n.Q = param(n, "Q");
			n.detune = param(n, "detune");
			return n;
		},
		createBuffer(channels, length, rate) {
			log.buffers += 1;
			if (o.failBuffer === true) throw new Error("buffer denied");
			const data = new Float32Array(length);
			return {
				numberOfChannels: channels,
				length: length,
				sampleRate: rate,
				getChannelData() {
					return data;
				}
			};
		}
	};
	return { ctx: ctx, log: log };
}

/** A fresh pet bag wired to one fake context. */
function makeBox(ctx, sound) {
	return { sound: sound === undefined ? true : sound, audio: ctx, last: {} };
}

/** Count nodes of one recorded category (`kind`; `.type` holds wave/filter type). */
function count(log, type) {
	return log.nodes.filter((n) => n.kind === type).length;
}

/** The bus is the one gain that carries a static value and feeds `destination`. */
function busOf(log, ctx) {
	return log.nodes.find((n) => n.kind === "gain" && n.out.indexOf(ctx.destination) >= 0) ?? null;
}

/** Every layer's declared peak, clamped exactly like the player clamps it. */
function peakOf(layer) {
	const raw = layer[0] === "t" ? layer[5] : layer[5];
	return Math.min(raw, GAIN_CAP);
}

/** [start, end] seconds of one layer relative to the call. */
function spanOf(layer) {
	const delay = (layer[0] === "t" ? layer[6] : layer[6]) || 0;
	const dur = layer[0] === "t" ? layer[3] : layer[1];
	return [delay, delay + dur];
}
//#endregion

//#region (g) static recipe validity
for (const kind of SFX_KINDS) {
	const layers = SFX[kind];
	check("recipe " + kind + " is a non-empty array", Array.isArray(layers) && layers.length > 0);
	let span = 0;
	for (let i = 0; i < layers.length; i += 1) {
		const L = layers[i];
		const at = kind + " L" + (i + 1);
		if (L[0] === "t") {
			check(at + " tone shape", L.length >= 7 && L.length <= 8, JSON.stringify(L));
			check(at + " wave known", WAVES.indexOf(L[4]) >= 0, String(L[4]));
			check(at + " freqs audible", L[1] >= 20 && L[1] <= 20000 && L[2] >= 20 && L[2] <= 20000, L[1] + "->" + L[2]);
			check(at + " dur positive", L[3] > 0 && L[3] <= 2, String(L[3]));
			check(at + " gain within cap", L[5] > 0 && L[5] <= GAIN_CAP, String(L[5]));
		} else if (L[0] === "n") {
			check(at + " noise shape", L.length >= 7 && L.length <= 8, JSON.stringify(L));
			check(at + " filter known", FILTERS.indexOf(L[2]) >= 0, String(L[2]));
			check(at + " filter freq audible", L[3] >= 20 && L[3] <= 20000, String(L[3]));
			check(at + " Q positive", L[4] > 0 && L[4] <= 24, String(L[4]));
			check(at + " dur positive", L[1] > 0 && L[1] <= 2, String(L[1]));
			check(at + " gain within cap", L[5] > 0 && L[5] <= GAIN_CAP, String(L[5]));
		} else {
			check(at + " has a known tag", false, JSON.stringify(L));
		}
		span = Math.max(span, spanOf(L)[1]);
	}
	check("recipe " + kind + " ends within " + SPAN_CAP + "s", span <= SPAN_CAP, span.toFixed(2) + "s");
}
//#endregion

//#region (a) every kind builds nodes with an envelope + (b) loudness
const gainRows = [];
for (const kind of SFX_KINDS) {
	const { ctx, log } = makeCtx();
	const box = makeBox(ctx);
	let threw = null;
	let played = false;
	try {
		played = playSfx(box, kind);
	} catch (error) {
		threw = error;
	}
	check("play " + kind + " does not throw", threw === null, threw && threw.message);
	check("play " + kind + " reports played", played === true);

	const layers = SFX[kind];
	const tones = layers.filter((L) => L[0] === "t").length;
	const noises = layers.filter((L) => L[0] === "n").length;
	check("nodes " + kind + " oscillators", count(log, "osc") === tones, count(log, "osc") + " != " + tones);
	check("nodes " + kind + " noise sources", count(log, "src") === noises, count(log, "src") + " != " + noises);
	check("nodes " + kind + " filters", count(log, "filter") === noises, count(log, "filter") + " != " + noises);
	check("nodes " + kind + " gains (layers + bus)", count(log, "gain") === tones + noises + 1,
		count(log, "gain") + " != " + (tones + noises + 1));
	check("nodes " + kind + " buffer built once at most", log.buffers === (noises > 0 ? 1 : 0), String(log.buffers));

	/* The recipe's waveforms and filter settings must reach the nodes verbatim. */
	const wantWaves = layers.filter((L) => L[0] === "t").map((L) => L[4]).sort().join(",");
	const gotWaves = log.nodes.filter((n) => n.kind === "osc").map((n) => n.type).sort().join(",");
	check("waves " + kind + " match the recipe", wantWaves === gotWaves, gotWaves + " vs " + wantWaves);
	const wantFilters = layers.filter((L) => L[0] === "n").map((L) => L[2] + "@" + L[4]).sort().join(",");
	const gotFilters = log.nodes.filter((n) => n.kind === "filter").map((n) => n.type + "@" + n.Q.value).sort().join(",");
	check("filters " + kind + " match the recipe", wantFilters === gotFilters, gotFilters + " vs " + wantFilters);
	for (const node of log.nodes) {
		if (node.kind !== "src") continue;
		check("noise source in " + kind + " loops the shared buffer", node.loop === true && node.buffer !== null);
	}

	const bus = busOf(log, ctx);
	check("bus " + kind + " exists", bus !== null);
	if (bus !== null) {
		check("bus " + kind + " gain is " + BUS_GAIN, bus.gain.value === BUS_GAIN, String(bus.gain.value));
		check("bus " + kind + " is the only node touching destination",
			log.edges.filter((e) => e.to === ctx.destination).length === 1);
	}

	let peak = 0;
	for (const node of log.nodes) {
		if (node.kind !== "gain" || node === bus) continue;
		const sets = node.events.filter((e) => e.op === "set");
		const exps = node.events.filter((e) => e.op === "exp");
		check("envelope on a " + kind + " gain has a floor", sets.length >= 1 && sets[0].v <= 0.001,
			JSON.stringify(node.events));
		check("envelope on a " + kind + " gain ramps up then down", exps.length >= 2, String(exps.length));
		if (exps.length >= 2) {
			check("envelope on a " + kind + " gain decays last", exps[exps.length - 1].v <= 0.001,
				String(exps[exps.length - 1].v));
			check("envelope on a " + kind + " gain rises before it falls",
				exps[0].t < exps[exps.length - 1].t, exps[0].t + " >= " + exps[exps.length - 1].t);
		}
		for (const e of node.events) {
			if (e.param !== "gain") continue;
			peak = Math.max(peak, e.v);
			check("gain event in " + kind + " within cap " + GAIN_CAP, e.v <= GAIN_CAP, String(e.v));
		}
		check("layer gain in " + kind + " feeds the bus", bus === null || node.out.indexOf(bus) >= 0);
	}

	/* Summed peak of whatever overlaps, sampled every 5ms across the kind. */
	let overlap = 0;
	const end = layers.reduce((m, L) => Math.max(m, spanOf(L)[1]), 0);
	for (let t = 0; t <= end; t += 0.005) {
		let sum = 0;
		for (const L of layers) {
			const [s, e] = spanOf(L);
			if (t >= s && t <= e) sum += peakOf(L);
		}
		overlap = Math.max(overlap, sum);
	}
	check("overlap peak of " + kind + " within " + OVERLAP_CAP, overlap <= OVERLAP_CAP + 1e-9, overlap.toFixed(3));

	for (const node of log.nodes) {
		if (node.kind !== "osc" && node.kind !== "src") continue;
		check("source in " + kind + " started", node.started !== null);
		check("source in " + kind + " stopped after it started", node.stopped > node.started,
			node.started + " -> " + node.stopped);
	}

	gainRows.push({
		kind: kind,
		layers: layers.length,
		tones: tones,
		noise: noises,
		"layer peak": Number(peak.toFixed(3)),
		"summed peak": Number(overlap.toFixed(3)),
		"out peak": Number((overlap * BUS_GAIN).toFixed(3)),
		"throttle ms": THROTTLE[kind] === undefined ? "-" : Math.round(THROTTLE[kind] * 1000),
		span: Number(end.toFixed(2))
	});
}
//#endregion

//#region (c) unknown kinds are ignored
{
	const { ctx, log } = makeCtx();
	const box = makeBox(ctx);
	const junk = ["nope", "", "growl2", "constructor", "__proto__", "toString", "hasOwnProperty",
		null, undefined, 42, {}, [], () => {}, Symbol.iterator];
	for (const kind of junk) {
		let threw = null;
		let out = true;
		try {
			out = playSfx(box, kind);
		} catch (error) {
			threw = error;
		}
		check("unknown kind " + String(kind) + " does not throw", threw === null, threw && threw.message);
		check("unknown kind " + String(kind) + " refuses", out === false, String(out));
	}
	check("unknown kinds build zero nodes", log.nodes.length === 0, String(log.nodes.length));
	check("unknown kinds never resume the context", log.resumes === 0, String(log.resumes));
	/* A missing bag must be as safe as a missing kind. */
	check("null box refuses", playSfx(null, "blip") === false);
	check("undefined box refuses", playSfx(undefined, "blip") === false);
}
//#endregion

//#region (d) muted pet builds nothing
{
	const { ctx, log } = makeCtx();
	const box = makeBox(ctx, false);
	for (const kind of SFX_KINDS) check("muted refuses " + kind, playSfx(box, kind) === false);
	check("muted builds zero nodes", log.nodes.length === 0, String(log.nodes.length));
	check("muted never resumes the context", log.resumes === 0, String(log.resumes));
	/* A non-boolean truthy flag must not count as sound-on either. */
	check("sound must be exactly true", playSfx({ sound: 1, audio: ctx, last: {} }, "blip") === false);
}
//#endregion

//#region (e) absent / hostile Web Audio stays silent and quiet
{
	const noises = [];
	const realWarn = console.warn;
	const realError = console.error;
	console.warn = (...a) => noises.push(["warn", a]);
	console.error = (...a) => noises.push(["error", a]);
	try {
		/* no context at all (this fake window has no AudioContext) */
		const bare = { sound: true, audio: undefined, last: {} };
		for (const kind of SFX_KINDS) {
			let threw = null;
			let out = true;
			try {
				out = playSfx(bare, kind);
			} catch (error) {
				threw = error;
			}
			check("no context: " + kind + " does not throw", threw === null, threw && threw.message);
			check("no context: " + kind + " refuses", out === false);
		}
		check("no context: nothing cached on the bag", bare.bus === undefined && bare.noise === undefined);

		/* oscillators denied */
		const osc = makeCtx({ failOsc: true });
		let threw = null;
		let out = true;
		try {
			out = playSfx(makeBox(osc.ctx), "roar");
		} catch (error) {
			threw = error;
		}
		check("denied oscillator does not throw", threw === null, threw && threw.message);
		check("denied oscillator refuses", out === false, String(out));

		/* gain denied: even the bus cannot be built */
		const gain = makeCtx({ failGain: true });
		threw = null;
		try {
			out = playSfx(makeBox(gain.ctx), "blip");
		} catch (error) {
			threw = error;
		}
		check("denied gain does not throw", threw === null, threw && threw.message);
		check("denied gain refuses", out === false, String(out));

		/* resume() rejected: scheduling still proceeds, silently */
		const res = makeCtx({ failResume: true });
		threw = null;
		try {
			out = playSfx(makeBox(res.ctx), "blip");
		} catch (error) {
			threw = error;
		}
		check("rejected resume does not throw", threw === null, threw && threw.message);
		check("rejected resume still schedules", out === true, String(out));
		check("rejected resume was attempted once", res.log.resumes === 1, String(res.log.resumes));

		/* createBuffer refused: noise layers drop out, tones survive */
		const buf = makeCtx({ failBuffer: true });
		const bbox = makeBox(buf.ctx);
		threw = null;
		try {
			out = playSfx(bbox, "thud");
		} catch (error) {
			threw = error;
		}
		check("denied buffer does not throw", threw === null, threw && threw.message);
		check("denied buffer still plays the tones", out === true, String(out));
		check("denied buffer builds no noise source", count(buf.log, "src") === 0, String(count(buf.log, "src")));
		check("denied buffer keeps both thud oscillators", count(buf.log, "osc") === 2, String(count(buf.log, "osc")));
		playSfx(bbox, "spark");
		check("denied buffer is not retried per call", buf.log.buffers === 1, String(buf.log.buffers));
	} finally {
		console.warn = realWarn;
		console.error = realError;
	}
	check("failure paths log nothing", noises.length === 0, JSON.stringify(noises).slice(0, 200));
}
//#endregion

//#region (f) throttling
for (const kind of Object.keys(THROTTLE)) {
	const gap = THROTTLE[kind];
	const { ctx, log } = makeCtx();
	const box = makeBox(ctx);
	check("throttled kind " + kind + " exists", Array.isArray(SFX[kind]));
	check("throttle " + kind + " first play lands", playSfx(box, kind) === true);
	const after = log.nodes.length;
	check("throttle " + kind + " second play refused", playSfx(box, kind) === false);
	check("throttle " + kind + " built no extra nodes", log.nodes.length === after, log.nodes.length + " != " + after);
	ctx.currentTime += gap - 0.001;
	check("throttle " + kind + " still refused just inside the window", playSfx(box, kind) === false);
	ctx.currentTime += 0.002;
	check("throttle " + kind + " plays again past the window", playSfx(box, kind) === true);
	check("throttle " + kind + " built more nodes after the window", log.nodes.length > after);
}
{
	/* An unthrottled kind must be free to repeat immediately. `roar` used to be the
	   example here; T21 gave it a gap because the berserk slot takes a ~5s user
	   file, so the property is now demonstrated with a kind that is still free. */
	const { ctx } = makeCtx();
	const box = makeBox(ctx);
	check("unthrottled thud repeats", playSfx(box, "thud") === true && playSfx(box, "thud") === true);
	check("thud really is unthrottled", THROTTLE.thud === undefined, String(THROTTLE.thud));
	/* The T21 additions must be throttled, and each gap must stay under its own span. */
	for (const kind of ["alarm", "up", "atfield", "roar"]) {
		const span = SFX[kind].reduce((m, L) => Math.max(m, spanOf(L)[1]), 0);
		check("T21 kind " + kind + " is throttled", typeof THROTTLE[kind] === "number" && THROTTLE[kind] > 0,
			String(THROTTLE[kind]));
		check("T21 gap for " + kind + " stays under its span", THROTTLE[kind] <= span,
			THROTTLE[kind] + " > " + span.toFixed(2));
	}
}
//#endregion

//#region (h) shared noise buffer + (i) alias + (j) action contract
{
	const { ctx, log } = makeCtx();
	const box = makeBox(ctx);
	playSfx(box, "thud");
	ctx.currentTime += 1;
	playSfx(box, "spark");
	ctx.currentTime += 1;
	playSfx(box, "roar");
	check("noise buffer is generated once per context", log.buffers === 1, String(log.buffers));
	check("noise buffer is cached on the bag", box.noise !== undefined && box.noise !== null);
	check("bus is generated once per context", log.nodes.filter((n) => n.out.indexOf(ctx.destination) >= 0).length === 1);
}
{
	const a = makeCtx();
	const b = makeCtx();
	playSfx(makeBox(a.ctx), "growl");
	playSfx(makeBox(b.ctx), "roar");
	const seq = (log) => log.nodes.map((n) => n.kind).join(",");
	check("growl is an alias of roar", seq(a.log) === seq(b.log), seq(a.log) + " vs " + seq(b.log));
	check("alias table maps growl", SFX_ALIAS.growl === "roar");
}
{
	/* Every sound an action declares must exist, or the pet moves in silence. */
	const wanted = [];
	for (const name of Object.keys(ACTIONS)) {
		const sound = ACTIONS[name].sound;
		if (sound === null || sound === undefined) continue;
		wanted.push(sound);
		check("action " + name + " sound '" + sound + "' is implemented", Array.isArray(SFX[sound]));
	}
	check("actions declare at least ten sounds", wanted.length >= 10, String(wanted.length));
	/* Legacy call sites in the component must keep working. */
	for (const kind of ["blip", "up", "down", "thud", "alarm"]) {
		check("legacy kind " + kind + " survives", Array.isArray(SFX[kind]));
	}
	const { ctx } = makeCtx();
	check("legacy growl call site still plays", playSfx(makeBox(ctx), "growl") === true);
}
//#endregion

console.table(gainRows);
const loudest = gainRows.reduce((m, r) => (r["summed peak"] > m["summed peak"] ? r : m), gainRows[0]);
console.log("kinds: " + SFX_KINDS.length + " | layer cap " + GAIN_CAP + " | bus " + BUS_GAIN
	+ " | loudest " + loudest.kind + " summed " + loudest["summed peak"] + " -> out " + loudest["out peak"]);

if (failures.length > 0) {
	console.error("AUDIO FAILED: " + failures.length + " of " + asserted + " assertions");
	for (const f of failures) console.error("  - " + f);
	process.exit(1);
}
console.log("AUDIO OK: " + asserted + " assertions passed over " + SFX_KINDS.length + " kinds"
	+ " (envelopes, gain caps, mute/absent/hostile-context silence, throttling, alias, action contract)");
