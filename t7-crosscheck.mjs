/**
 * T7 cross-check: prove the action triple is complete and that every one-shot
 * keyframe returns to identity. Independent of tests/smoke.mjs — it parses the
 * stylesheet out of the source instead of trusting the test's own regexes.
 *
 * Run: node t7-crosscheck.mjs
 */
import { pathToFileURL } from "node:url";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { makeResolver } from "./tests/resolve-roots.mjs";

const here = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const source = readFileSync(join(here, "lib", "client.js"), "utf8");

/* ---- stylesheet extraction: the literals of the CSS array ---------------- */
const regionStart = source.indexOf("const CSS = [");
const regionEnd = source.indexOf('].join("\\n");', regionStart);
if (regionStart < 0 || regionEnd < 0) throw new Error("cannot find the CSS array");
const cssLines = [];
for (const line of source.slice(regionStart, regionEnd).split("\n")) {
	const t = line.trim();
	if (!t.startsWith('"')) continue;
	const lit = t.endsWith(",") ? t.slice(0, -1) : t;
	cssLines.push(JSON.parse(lit));
}
const cssText = cssLines.join("\n");

/* ---- load the bundle the way the browser would --------------------------- */
const resolveFrom = makeResolver(here);
const react = await import(pathToFileURL(resolveFrom("react")).href);
const React = react.default ?? react;
let registered;
globalThis.window = { __ModuleLoader__: { load: (m) => { registered = m; } }, setTimeout: () => 0, clearTimeout: () => {}, setInterval: () => 0, clearInterval: () => {}, addEventListener: () => {}, removeEventListener: () => {} };
globalThis.document = { querySelector: () => null, createElement: () => ({ dataset: {}, className: "", remove() {} }), head: { appendChild() {} }, body: { appendChild() {} } };
await import(pathToFileURL(join(here, "lib", "client.js")).href);
const mod = registered.factory((spec) => {
	if (spec === "react") return React;
	throw new Error("unexpected require: " + spec);
});
const ACTIONS = mod.ACTIONS;
const NAMES = mod.ACTION_NAMES;

/* ---- keyframe parsing with real brace matching --------------------------- */
/** name -> { stopSelector: declText } */
const KF = {};
const KF_DUP = [];
for (let i = 0; i < cssText.length; ) {
	const at = cssText.indexOf("@keyframes ", i);
	if (at < 0) break;
	const open = cssText.indexOf("{", at);
	const name = cssText.slice(at + 11, open).trim();
	let depth = 0;
	let end = open;
	for (; end < cssText.length; end += 1) {
		if (cssText[end] === "{") depth += 1;
		else if (cssText[end] === "}") {
			depth -= 1;
			if (depth === 0) break;
		}
	}
	const body = cssText.slice(open + 1, end);
	if (KF[name] !== undefined) KF_DUP.push(name);
	const stops = {};
	for (let j = 0; j < body.length; ) {
		const b = body.indexOf("{", j);
		if (b < 0) break;
		const c = body.indexOf("}", b);
		const sel = body.slice(j, b).trim();
		for (const one of sel.split(",")) stops[one.trim()] = body.slice(b + 1, c).trim();
		j = c + 1;
	}
	KF[name] = stops;
	i = end + 1;
}

let failed = 0;
let passed = 0;
const fails = [];
function check(label, ok, detail) {
	if (ok) { passed += 1; return; }
	failed += 1;
	fails.push(label + (detail === undefined ? "" : " -- " + detail));
}

/* ---- 1. triple completeness --------------------------------------------- */
const IDENTITY = /^(none|rotate\(0(deg)?\)|translate\(0,\s*0\)|translateX\(0\)|translateY\(0\)|scale\(1(\s*,\s*1)?\)|scaleX\(1\)|scaleY\(1\)|skew[XY]?\(0(deg)?\))$/;
function isIdentityTransform(value) {
	return value.trim().split(/\s+(?=[a-z])/).every((fn) => IDENTITY.test(fn.trim()));
}
function declMap(text) {
	const out = {};
	for (const part of text.split(";")) {
		const at = part.indexOf(":");
		if (at < 0) continue;
		out[part.slice(0, at).trim()] = part.slice(at + 1).trim();
	}
	return out;
}
const report = [];
for (const name of NAMES) {
	const def = ACTIONS[name];
	const trigger = ".eva01-root.is-act-" + name + " ";
	const rules = cssText.split("\n").filter((line) => line.startsWith(trigger) || line.includes("," + trigger));
	check("[table] " + name + " has ms/pri/moods/idle/sound", typeof def.ms === "number" && typeof def.pri === "number" && (def.moods === null || Array.isArray(def.moods)) && typeof def.idle === "number" && (def.sound === null || typeof def.sound === "string"));
	check("[selector] " + name + " has >=1 CSS rule", rules.length > 0, "none matched " + trigger);
	const bound = [];
	let longest = 0;
	for (const rule of rules) {
		const m = /animation:(eva01-[A-Za-z]+)\s+([0-9.]+)s([^}"]*)/.exec(rule);
		if (m === null) { check("[selector] " + name + " rule declares an animation", false, rule); continue; }
		bound.push(m[1]);
		const iter = /(?:^|\s)(\d+)(?:\s|$)/.exec(m[3]);
		const runs = iter === null ? 1 : Number(iter[1]);
		check("[selector] " + name + " rule " + m[1] + " is one-shot or bounded", runs >= 1 && !/infinite/.test(m[3]), rule);
		longest = Math.max(longest, Number(m[2]) * runs);
	}
	check("[keyframes] " + name + " binds >=1 keyframe set", bound.length > 0);
	for (const kf of bound) {
		check("[keyframes] " + kf + " is defined", KF[kf] !== undefined, "used by " + name);
		if (KF[kf] === undefined) continue;
		const stops = KF[kf];
		check("[identity] " + kf + " has a 0% stop", stops["0%"] !== undefined);
		check("[identity] " + kf + " has a 100% stop", stops["100%"] !== undefined);
		if (stops["0%"] === undefined || stops["100%"] === undefined) continue;
		check("[identity] " + kf + " 0% equals 100%", stops["0%"] === stops["100%"], "0%: " + stops["0%"] + " | 100%: " + stops["100%"]);
		const d = declMap(stops["0%"]);
		if (d.transform !== undefined) {
			check("[identity] " + kf + " 0%/100% transform is identity", isIdentityTransform(d.transform), d.transform);
		}
	}
	check("[timing] " + name + " css " + longest + "s fits ms " + def.ms, Math.round(longest * 1000) <= def.ms + 40);
	check("[sound] " + name + " sound is implemented", def.sound === null || Array.isArray(mod.SFX[def.sound]) || Array.isArray(mod.SFX[mod.SFX_ALIAS[def.sound]]), String(def.sound));
	report.push({ action: name, ms: def.ms, pri: def.pri, rules: rules.length, keyframes: bound.length, css_s: longest, sound: String(def.sound), idle: def.idle });
}
check("[table] no duplicate keyframe definitions", KF_DUP.length === 0, KF_DUP.join(","));
check("[table] action count >= 20", NAMES.length >= 20, String(NAMES.length));
/* Every ACTIONS key really reached the object (a duplicated literal key would
   silently collapse). */
for (const name of NAMES) {
	const hits = (source.match(new RegExp("^\\t{3}" + name + ": \\{", "gm")) || []).length;
	check("[table] " + name + " declared exactly once", hits === 1, "declarations: " + hits);
}

/* ---- 2. new T6 parts: class authored, referenced, and pivoted ------------ */
const PARTS = ["eva01-greaveL", "eva01-greaveR", "eva01-footL", "eva01-footR", "eva01-finL", "eva01-finR"];
const partRows = [];
for (const cls of PARTS) {
	const authored = source.includes('className: "' + cls + '"');
	const rules = cssText.split("\n").filter((line) => line.includes("." + cls)).length;
	const animated = cssText.split("\n").filter((line) => line.includes("." + cls) && line.includes("animation")).length;
	const pivot = cssText.split("\n").some((line) => line.includes("." + cls + "{") && line.includes("transform-origin"));
	check("[part] " + cls + " exists in the SVG", authored);
	check("[part] " + cls + " is referenced by CSS", rules > 0);
	check("[part] " + cls + " is animated somewhere", animated > 0);
	check("[part] " + cls + " has an explicit pivot", pivot);
	partRows.push({ part: cls, in_svg: authored, css_rules: rules, animated_rules: animated, pivot: pivot });
}

/* ---- 3. gating invariants ------------------------------------------------ */
for (const mood of ["alert", "berserk"]) {
	check("[gate] " + mood + " has no ambient idle break", mod.idlePool(mood).length === 0, mod.idlePool(mood).join(","));
}
for (const mood of ["idle", "active", "pending", "tool"]) {
	const pool = mod.idlePool(mood);
	check("[gate] " + mood + " pool is non-empty", pool.length > 0);
	check("[gate] " + mood + " pool respects its gates", pool.every((n) => ACTIONS[n].moods === null || ACTIONS[n].moods.indexOf(mood) >= 0));
	check("[gate] " + mood + " pool never outranks charge", pool.every((n) => ACTIONS[n].pri < ACTIONS.charge.pri));
}

console.table(report);
console.table(partRows);
const NEW = ["slash", "unbind", "guard", "shutdown", "turn", "crouch", "scan", "tapcore", "tiptoe", "rebound"];
console.log("actions total:", NAMES.length, "| new in T7:", NEW.filter((n) => ACTIONS[n] !== undefined).length, "/", NEW.length);
console.log("keyframe sets in stylesheet:", Object.keys(KF).length);
if (failed > 0) {
	for (const f of fails) console.log("FAIL:", f);
	console.log("CROSSCHECK FAILED:", failed, "of", failed + passed);
	process.exit(1);
}
console.log("CROSSCHECK OK:", passed, "assertions passed (triple completeness, identity endpoints, timing, sounds, parts, gates)");
