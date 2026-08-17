/**
 * Browser-half smoke test without a browser: feed the bundle a fake
 * `window.__ModuleLoader__`, run its factory with a real React, then render the
 * pet to static markup with a stubbed `useSessions` snapshot. Catches the
 * failures that would otherwise only show up as a blank overlay after a restart:
 * a bad module shape, a missing export, or a render-time crash.
 *
 * Run: node tests/smoke.mjs
 */
import { pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { makeResolver } from "./resolve-roots.mjs";

const here = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const pluginRoot = join(here, "..");

/** Resolve one bare specifier from the first root that supplies it. */
const resolveFrom = makeResolver(pluginRoot);

const react = await import(pathToFileURL(resolveFrom("react")).href);
const server = await import(pathToFileURL(resolveFrom("react-dom/server")).href);
const React = react.default ?? react;
const renderToStaticMarkup = (server.default ?? server).renderToStaticMarkup;

/** Captured module registration. */
let registered;
const styleTags = [];
/** Nodes appended to the fake `document.body` — i.e. the portal layer. */
const bodyNodes = [];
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
	/* Faithful enough for the stylesheet's once-per-document guard: a selector
	   naming an already-inserted tag's css id resolves to that tag. */
	querySelector: (selector) => styleTags.find((tag) => selector.includes(String(tag.dataset.pluginCss))) ?? null,
	createElement: () => {
		const node = {
			dataset: {},
			className: "",
			remove() {
				const at = bodyNodes.indexOf(node);
				if (at >= 0) bodyNodes.splice(at, 1);
			}
		};
		return node;
	},
	head: {
		appendChild(tag) {
			styleTags.push(tag);
		}
	},
	body: {
		appendChild(node) {
			bodyNodes.push(node);
		}
	}
};

await import(pathToFileURL(join(pluginRoot, "lib", "client.js")).href);

if (registered === undefined) throw new Error("bundle never called window.__ModuleLoader__.load");
if (registered.id !== "@dsh-external/dsh-client-ui-eva-unit01") throw new Error("wrong module id: " + registered.id);

const mod = registered.factory((spec) => {
	if (spec === "react") return React;
	throw new Error("unexpected require: " + spec);
});

if (typeof mod.apply !== "function") throw new Error("missing apply export");
if (!Array.isArray(mod.inject) || !mod.inject.includes("slots")) throw new Error("missing slots injection");
if (!mod.inject.includes("sessions")) throw new Error("missing sessions injection");
if (typeof mod.Eva01 !== "function") throw new Error("missing Eva01 component");
for (const name of ["readFeed", "feedSig", "subscribeFeed", "moodOf", "labelOf", "syncTargetOf"]) {
	if (typeof mod[name] !== "function") throw new Error("missing " + name + " export");
}

/** Assert one fact, collecting failures instead of stopping at the first. */
const failures = [];
let asserted = 0;
function check(what, ok, detail) {
	asserted += 1;
	if (ok !== true) failures.push(what + (detail === undefined ? "" : ": " + detail));
}

//#region conversation fold
const FOLD_CASES = [
	{
		name: "empty conversation",
		snap: { nodes: [], runningCalls: [], lastAgentError: null },
		want: { tools: 0, angels: 0, op: null, error: null }
	},
	{
		name: "two landed tools",
		snap: {
			nodes: [
				{ kind: "tool-result", isError: false },
				{ kind: "assistant" },
				{ kind: "tool-result", isError: false }
			],
			runningCalls: [],
			lastAgentError: null
		},
		want: { tools: 2, angels: 0, op: null, error: null }
	},
	{
		name: "failed tool + turn error are angels",
		snap: {
			nodes: [
				{ kind: "tool-result", isError: true },
				{ kind: "turn-error", message: "boom" }
			],
			runningCalls: [],
			lastAgentError: null
		},
		want: { tools: 1, angels: 2, op: null, error: null }
	},
	{
		name: "running call names the operation and counts",
		snap: {
			nodes: [{ kind: "tool-result", isError: false }],
			runningCalls: [{ callId: "c1", name: "pwsh" }, { callId: "c2", name: "grep" }],
			lastAgentError: null
		},
		want: { tools: 3, angels: 0, op: "grep", error: null }
	},
	{
		name: "agent error text surfaces",
		snap: { nodes: [], runningCalls: [], lastAgentError: "model call failed" },
		want: { tools: 0, angels: 0, op: null, error: "model call failed" }
	},
	{
		name: "shapes this version does not know fold to empty",
		snap: {},
		want: { tools: 0, angels: 0, op: null, error: null }
	}
];
const folds = [];
for (const item of FOLD_CASES) {
	const got = mod.readFeed(item.snap);
	const ok = got.tools === item.want.tools && got.angels === item.want.angels && got.op === item.want.op && got.error === item.want.error;
	check("fold " + item.name, ok, JSON.stringify(got));
	folds.push({ case: item.name, tools: got.tools, angels: got.angels, op: String(got.op), error: String(got.error), ok });
}

/** A token stream must not re-fold: same nodes/calls/error, different partial text. */
const streamA = { nodes: [{ kind: "tool-result", isError: false }], runningCalls: [], lastAgentError: null, partial: { blocks: [{ text: "he" }] } };
const streamB = { nodes: [{ kind: "tool-result", isError: false }], runningCalls: [], lastAgentError: null, partial: { blocks: [{ text: "hello" }] } };
check("streaming tokens leave the change key equal", mod.feedSig(streamA) === mod.feedSig(streamB), mod.feedSig(streamA) + " vs " + mod.feedSig(streamB));
check("a new tool result moves the change key", mod.feedSig(streamA) !== mod.feedSig({ nodes: [{ kind: "tool-result" }, { kind: "tool-result" }], runningCalls: [], lastAgentError: null }));
//#endregion

//#region live subscription
/** Fake session face: a mutable snapshot plus real subscriber notification. */
function fakeFace(initial) {
	let snap = initial;
	const subs = new Set();
	return {
		getSnapshot: () => snap,
		subscribe(fn) {
			subs.add(fn);
			return () => subs.delete(fn);
		},
		push(next) {
			snap = next;
			for (const fn of subs) fn();
		},
		get subscriberCount() {
			return subs.size;
		}
	};
}

const face = fakeFace({ nodes: [], runningCalls: [], lastAgentError: "stale failure from before this page loaded" });
const seen = [];
const off = mod.subscribeFeed({ binding: (id) => (id === "s1" ? { sessionId: id, session: face } : undefined) }, "s1", (feed, first) => {
	seen.push({ first, tools: feed.tools, op: feed.op, error: feed.error });
});
check("initial read is reported as the baseline", seen.length === 1 && seen[0].first === true && seen[0].error === "stale failure from before this page loaded", JSON.stringify(seen));
check("subscriber attached", face.subscriberCount === 1);

face.push({ nodes: [], runningCalls: [{ callId: "c9", name: "read" }], lastAgentError: "stale failure from before this page loaded" });
check("running call is reported as a later change", seen.length === 2 && seen[1].first === false && seen[1].op === "read", JSON.stringify(seen[1]));

face.push({ nodes: [], runningCalls: [{ callId: "c9", name: "read" }], lastAgentError: "stale failure from before this page loaded", partial: { blocks: [{ text: "streaming" }] } });
check("token-only change does not notify again", seen.length === 2, "got " + seen.length + " reports");

face.push({ nodes: [{ kind: "tool-result", isError: true }], runningCalls: [], lastAgentError: "fresh angel" });
check("new error text is a later change, not a baseline", seen.length === 3 && seen[2].first === false && seen[2].error === "fresh angel", JSON.stringify(seen[2]));

off();
check("disposer detaches the subscriber", face.subscriberCount === 0);

const noneSeen = [];
const offNone = mod.subscribeFeed(undefined, "s1", (feed, first) => noneSeen.push({ first, error: feed.error, tools: feed.tools }));
check("absent sessions service folds to empty once", noneSeen.length === 1 && noneSeen[0].first === true && noneSeen[0].error === null, JSON.stringify(noneSeen));
offNone();

const throwSeen = [];
mod.subscribeFeed({ binding: () => { throw new Error("scope pruned"); } }, "s1", (feed) => throwSeen.push(feed))();
check("a throwing binding degrades instead of crashing", throwSeen.length === 1 && throwSeen[0].tools === 0);
//#endregion

//#region mood priority
const MOOD_CASES = [
	{ state: { berserk: true, alert: true, op: "pwsh", running: true, busy: 3, pending: true }, want: "berserk" },
	{ state: { berserk: false, alert: true, op: "pwsh", running: true, busy: 1, pending: false }, want: "alert" },
	{ state: { berserk: false, alert: false, op: "pwsh", running: true, busy: 1, pending: false }, want: "tool" },
	{ state: { berserk: false, alert: false, op: null, running: true, busy: 1, pending: false }, want: "active" },
	{ state: { berserk: false, alert: false, op: null, running: false, busy: 0, pending: true }, want: "pending" },
	{ state: { berserk: false, alert: false, op: null, running: false, busy: 0, pending: false }, want: "idle" }
];
const moods = [];
for (const item of MOOD_CASES) {
	const got = mod.moodOf(item.state);
	check("mood " + item.want, got === item.want, got);
	moods.push({ want: item.want, got, label: mod.labelOf(got), sync: mod.syncTargetOf(got) });
}
check("every mood has a distinct label", new Set(moods.map((m) => m.label)).size === moods.length);
check("every mood has a distinct sync target", new Set(moods.map((m) => m.sync)).size === moods.length);
//#endregion

//#region HUD markup per mood (the states SSR cannot reach through effects)
const HUD_CASES = [
	{
		name: "idle umbilical",
		props: { mood: "idle", sync: 60, power: 0, busy: 0, feed: { tools: 0, angels: 0, op: null, error: null } },
		want: ["<b>IDLE</b>", "SYNC 60.0%", "UMBILICAL LINKED"],
		absent: ["PATTERN BLUE", "eva01-op"]
	},
	{
		name: "other sessions running",
		props: { mood: "active", sync: 88, power: 0, busy: 3, feed: { tools: 0, angels: 0, op: null, error: null } },
		want: ["<b>ACTIVE</b>", "ACT 3"],
		absent: ["PATTERN BLUE"]
	},
	{
		name: "landed tool count",
		props: { mood: "active", sync: 88, power: 0, busy: 1, feed: { tools: 7, angels: 0, op: null, error: null } },
		want: ["<b>ACTIVE</b>", "TOOL 7"],
		absent: ["ACT 1"]
	},
	{
		name: "running tool name",
		props: { mood: "tool", sync: 94, power: 0, busy: 1, feed: { tools: 8, angels: 0, op: "pwsh", error: null } },
		want: ["<b>OPERATE</b>", "eva01-op", "OP pwsh"],
		absent: ["TOOL 8", "PATTERN BLUE"]
	},
	{
		name: "single angel alert",
		props: { mood: "alert", sync: 33, power: 0, busy: 0, feed: { tools: 2, angels: 1, op: null, error: "boom" } },
		want: ["<b>ALERT</b>", "eva01-alarm", "PATTERN BLUE", "TOOL 2"],
		absent: ["×1"]
	},
	{
		name: "multiple angels counted",
		props: { mood: "alert", sync: 33, power: 0, busy: 0, feed: { tools: 4, angels: 3, op: null, error: "boom" } },
		want: ["PATTERN BLUE ×3"],
		absent: []
	},
	{
		name: "berserk countdown",
		props: { mood: "berserk", sync: 400, power: 125, busy: 0, feed: { tools: 0, angels: 0, op: null, error: null } },
		want: ["<b>BERSERK</b>", "PWR 2:05", "width:100%"],
		absent: ["PATTERN BLUE"]
	}
];
const huds = [];
for (const item of HUD_CASES) {
	const html = renderToStaticMarkup(React.createElement(mod.Hud, item.props));
	const missing = item.want.filter((needle) => !html.includes(needle));
	const leaked = item.absent.filter((needle) => html.includes(needle));
	check("hud " + item.name, missing.length === 0 && leaked.length === 0, "missing " + JSON.stringify(missing) + " leaked " + JSON.stringify(leaked));
	huds.push({ case: item.name, missing: missing.length, leaked: leaked.length, bytes: html.length });
}
//#endregion

/** One session-list snapshot per mood the pet must render. */
const SNAPSHOTS = {
	idle: { ids: ["s1"], byId: { s1: { running: false } }, current: "s1" },
	active: { ids: ["s1", "s2"], byId: { s1: { running: true }, s2: { running: true } }, current: "s1" },
	pending: { ids: ["s1"], byId: { s1: { running: false, pendingInteraction: { kind: "ask" } } }, current: "s1" },
	empty: { ids: [], byId: {}, current: undefined }
};

const results = [];
for (const [name, snapshot] of Object.entries(SNAPSHOTS)) {
	const html = renderToStaticMarkup(React.createElement(mod.Eva01, {
		useSessions: (selector) => selector(snapshot)
	}));
	const label = /EVA-01 · <b>([A-Z]+)<\/b>/.exec(html);
	results.push({
		snapshot: name,
		label: label === null ? "(none)" : label[1],
		/* The body is now 16 rig sprites cut from the reference art, so "was the body
		   drawn" is counted in <image> elements; the handful of remaining <path>s are
		   the vector-only parts (mouth cavity, umbilical, berserk teeth). */
		sprites: (html.match(/<image/g) || []).length,
		paths: (html.match(/<path/g) || []).length,
		hasHud: html.includes("eva01-hud"),
		hasCable: html.includes("eva01-cablewrap"),
		hasEyes: (html.match(/eva01-eye/g) || []).length,
		rigGroups: ["head", "jaw", "chest", "core", "armL", "armR", "legL", "legR",
			"pylonL", "pylonR", "finL", "finR", "greaveL", "greaveR", "footL", "footR"]
			.filter((c) => html.includes('class="eva01-' + c + '"')).length,
		bytes: html.length
	});
}

/** Registration captured from a fake slots service. */
let registration;
let overlayEntry;
const sessionsFake = { binding: () => undefined };
/** Disposers handed back by `ctx.effect`, replayed at the end as a stop. */
const disposers = [];
mod.apply({
	effect: (fn) => {
		const off = fn();
		if (typeof off === "function") disposers.push(off);
	},
	get: (key) => (key === "sessions" ? sessionsFake : undefined),
	slots: {
		inject: (key, cb) => {
			if (key !== "shell.overlay") throw new Error("unexpected slot: " + key);
			cb();
		},
		register: (options, Component) => {
			registration = { options, component: typeof Component };
			overlayEntry = Component;
			return () => {};
		}
	}
});

check("overlay entry registered", typeof overlayEntry === "function");
const overlayHtml = overlayEntry === undefined ? "" : renderToStaticMarkup(React.createElement(overlayEntry, {
	useSessions: (selector) => selector(SNAPSHOTS.idle)
}));
check("overlay entry renders the pet", overlayHtml.includes("eva01-hud"));

/** Every mood the HUD can reach must carry its own CSS state rule (styles land during apply). */
const cssText = styleTags.length > 0 ? String(styleTags[0].textContent) : "";
for (const state of ["is-active", "is-pending", "is-tool", "is-alert", "is-berserk"]) {
	check("stylesheet covers ." + state, cssText.includes(state));
}
check("alarm row style shipped", cssText.includes("eva01-alarm"));
check("operation row style shipped", cssText.includes("eva01-op"));
check("alarm keyframes shipped", cssText.includes("@keyframes eva01-alarm"));

/* --- discrete action layer -------------------------------------------------
   The pet's mood loops never stopped running, but a bystander reads a slow bob
   as "not moving". These checks pin that every action in the table is actually
   wired to CSS: a trigger class, a keyframe set, and a duration that matches the
   JS timer that removes the class. A table entry with no rule is an action that
   silently does nothing — exactly the failure being guarded against here. */
const actionNames = mod.ACTION_NAMES;
check("action table is non-trivial", Array.isArray(actionNames) && actionNames.length >= 9, "actions: " + String(actionNames && actionNames.length));
for (const name of actionNames) {
	const trigger = ".eva01-root.is-act-" + name + " ";
	check("action " + name + " has a CSS binding", cssText.includes(trigger), "missing selector " + trigger);
	const rules = cssText.split("\n").filter((line) => line.startsWith(trigger));
	const named = rules.map((line) => (/animation:(eva01-[A-Za-z]+)/.exec(line) || [])[1]).filter(Boolean);
	check("action " + name + " binds at least one keyframe set", named.length > 0, "rules: " + rules.length);
	for (const kf of named) {
		check("action " + name + " keyframes " + kf + " shipped", cssText.includes("@keyframes " + kf + "{"), "missing @keyframes " + kf);
	}
	/* The JS timer clears the class at ms + 40; a CSS duration longer than that
	   would be cut off mid-pose. Compare against the longest bound duration. */
	const secs = rules.map((line) => Number((/animation:eva01-[A-Za-z]+ ([0-9.]+)s/.exec(line) || [0, 0])[1]) * (/ (\d) both/.test(line) ? Number((/ (\d) both/.exec(line))[1]) : 1));
	const longest = Math.max.apply(null, secs.concat([0]));
	check("action " + name + " duration matches its timer", Math.round(longest * 1000) <= mod.ACTIONS[name].ms + 40, name + ": css " + longest + "s vs timer " + mod.ACTIONS[name].ms + "ms");
}
/* Mood gating: an idle break must never fire an action its mood excludes. */
for (const mood of ["idle", "active", "pending", "tool", "alert", "berserk"]) {
	const pool = mod.idlePool(mood);
	const bad = pool.filter((name) => {
		const gate = mod.ACTIONS[name].moods;
		return gate !== null && gate.indexOf(mood) < 0;
	});
	check("idle pool for " + mood + " respects mood gates", bad.length === 0, "leaked: " + bad.join(","));
	check("idle pool for " + mood + " only holds weighted actions", pool.every((name) => mod.ACTIONS[name].idle > 0));
}
check("alert mood has no ambient idle break", mod.idlePool("alert").length === 0, "pool: " + mod.idlePool("alert").join(","));
check("berserk mood has no ambient idle break", mod.idlePool("berserk").length === 0, "pool: " + mod.idlePool("berserk").join(","));
/* Priority ordering is what keeps two actions off one transform. */
check("berserk charge outranks every ambient action", mod.idlePool("idle").every((name) => mod.ACTIONS[name].pri < mod.ACTIONS.charge.pri));
check("roar is berserk-only", mod.ACTIONS.roar.moods.length === 1 && mod.ACTIONS.roar.moods[0] === "berserk");
/* Amplitude: the idle bob had to grow to read as motion at 180px tall. */
const floatRule = (cssText.split("\n").filter((line) => line.startsWith("@keyframes eva01-float{"))[0] || "(none)");
check("idle bob amplitude raised past 10px", /translateY\(-1[0-9](\.\d+)?px\)/.test(floatRule), floatRule);
check("secondary motion: pylons animate", cssText.includes(".eva01-pylonL{animation:") && cssText.includes(".eva01-pylonR{animation:"));
check("secondary motion: ground shadow answers the bob", cssText.includes(".eva01-shadow{animation:eva01-shadowbob"));
check("berserk drops the jaw", cssText.includes(".eva01-root.is-berserk .eva01-jaw{animation:"));

//#region portal layer — the fix for "the pet is buried under the sidebar panel"
/* `.eva01-root` lives in a shell overlay cell whose stacking context is capped at
   z-index 20, below the sidebar panel's 50, so the pet has to leave that subtree
   entirely. These checks pin the three properties that make that safe. */
check("portal layer appended to body", bodyNodes.length === 1, JSON.stringify(bodyNodes.map((n) => n.className)));
check("portal layer carries the portal class", bodyNodes.length === 1 && bodyNodes[0].className === mod.PORTAL_CLASS, String(bodyNodes.length > 0 && bodyNodes[0].className));
check("portal layer tagged with the plugin id", bodyNodes.length === 1 && bodyNodes[0].dataset.plugin === registered.id, String(bodyNodes.length > 0 && bodyNodes[0].dataset.plugin));
check("portal layer rule is fixed and above the panel", /\.eva01-portal\{[^}]*position:fixed[^}]*z-index:60\}/.test(cssText), "rule: " + (/\.eva01-portal\{[^}]*\}/.exec(cssText) || ["(none)"])[0]);
/* THE regression red line: the layer spans the whole viewport, so it must be
   invisible to hit testing, while the pet inside it stays clickable. */
check("portal layer does not eat pointer events", /\.eva01-portal\{[^}]*pointer-events:none/.test(cssText));
check("pet itself keeps pointer events", /\.eva01-root\{[^}]*pointer-events:auto/.test(cssText));

/* Default landing spot must clear the right-edge sidebar panel (413px wide). */
const idleHtml = renderToStaticMarkup(React.createElement(mod.Eva01, {
	useSessions: (selector) => selector(SNAPSHOTS.idle)
}));
check("default landing spot is bottom-left", idleHtml.includes("left:24px") && idleHtml.includes("bottom:84px"), (/style="[^"]*"/.exec(idleHtml) || ["(no style)"])[0]);
check("default landing spot is not right-anchored", !idleHtml.includes("right:24px"));
/* Boots mirrored on purpose. The mirror rule keys off the left half of the
   viewport and the default spot is bottom-left, so booting unmirrored would flip
   the pet the first time it is dragged — a visible jump with no cause. Facing and
   landing spot have to agree; this pins that they do. */
check("pet boots mirrored, matching its bottom-left default", idleHtml.includes("is-left"));

/* Tier 1: a host that supplies react-dom portals the pet into the layer. */
const portalCalls = [];
const modPortal = registered.factory((spec) => {
	if (spec === "react") return React;
	if (spec === "react-dom") return {
		createPortal: (tree, host) => {
			portalCalls.push(host);
			return React.createElement("div", { "data-portal": host.className }, tree);
		},
		createRoot: () => {
			throw new Error("createPortal must be preferred over createRoot");
		}
	};
	throw new Error("unexpected require: " + spec);
});
let portalEntry;
const portalDisposers = [];
modPortal.apply({
	effect: (fn) => {
		const off = fn();
		if (typeof off === "function") portalDisposers.push(off);
	},
	get: () => sessionsFake,
	slots: {
		inject: (key, cb) => cb(),
		register: (options, Component) => {
			portalEntry = Component;
			return () => {};
		}
	}
});
check("stylesheet is not inserted twice", styleTags.length === 1, styleTags.length + " tags");
check("second layer created for the second instance", bodyNodes.length === 2, String(bodyNodes.length));
const portalHtml = portalEntry === undefined ? "" : renderToStaticMarkup(React.createElement(portalEntry, {
	useSessions: (selector) => selector(SNAPSHOTS.idle)
}));
check("react-dom host portals the pet into the layer", portalCalls.length === 1 && portalCalls[0].className === mod.PORTAL_CLASS, portalCalls.length + " calls");
check("portalled pet still renders fully", portalHtml.includes("eva01-hud") && portalHtml.includes("data-portal=\"eva01-portal\""), portalHtml.slice(0, 160));

/* Tier 3: no react-dom at all still yields a working pet, rendered in place. */
check("no react-dom degrades to in-place render", overlayHtml.includes("eva01-hud") && !overlayHtml.includes("data-portal"));
/* mountPet is the whole decision, so pin its branches directly. */
check("mountPet without a layer returns the tree unchanged", modPortal.mountPet("TREE", null) === "TREE");
check("mountPet with a layer portals instead of rendering in place", modPortal.mountPet("TREE", bodyNodes[0]) !== "TREE");
check("mountPet without react-dom always renders in place", mod.mountPet("TREE", bodyNodes[0]) === "TREE");

/* Stopping the plugin must leave no layer behind. */
const layersBefore = bodyNodes.length;
for (const off of disposers.concat(portalDisposers)) off();
check("disposers remove every portal layer", bodyNodes.length === 0, layersBefore + " before, " + bodyNodes.length + " after");
//#endregion

console.log("module id      :", registered.id);
console.log("exports        : apply=" + typeof mod.apply + " inject=" + JSON.stringify(mod.inject) + " Eva01=" + typeof mod.Eva01);
console.log("stylesheet     :", styleTags.length === 1 ? "inserted once" : "PROBLEM: " + styleTags.length + " tags");
console.log("registration   :", JSON.stringify(registration));
console.table(folds);
console.table(moods);
console.table(huds);
console.table(results);

const bad = results.filter((r) => r.label === "(none)" || !r.hasHud
	|| r.sprites !== 16 || r.rigGroups !== 16 || r.paths < 2 || r.hasEyes < 4);
if (bad.length > 0) {
	console.error("FAILED renders:", bad);
	process.exit(1);
}
if (failures.length > 0) {
	console.error("FAILED checks:");
	for (const line of failures) console.error("  - " + line);
	process.exit(1);
}
console.log("SMOKE OK:", results.length, "moods rendered,", FOLD_CASES.length, "folds,", MOOD_CASES.length, "mood priorities,", HUD_CASES.length, "HUD states, live subscription verified,", asserted, "assertions passed");
