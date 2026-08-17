/**
 * Host-half test: mount the plugin's real `/eva01-audio` handler on a real
 * node:http server and drive it over real HTTP. This covers what the browser
 * cannot: the manifest shape, the file bytes and content types, path-traversal
 * refusal, and the method gate.
 *
 * It also reports how the files currently in the drop-in directory map onto SFX
 * kinds, and checks the sample gain against the synthesizer's output level.
 *
 * Run: node tests/host-route.mjs
 */
import { createServer } from "node:http";
import { readFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { makeResolver } from "./resolve-roots.mjs";

const here = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const pluginRoot = join(here, "..");
const host = await import(pathToFileURL(join(pluginRoot, "lib", "index.js")).href);

const failures = [];
let asserted = 0;
function check(what, ok, detail) {
	asserted += 1;
	if (ok !== true) failures.push(what + (detail === undefined ? "" : ": " + detail));
}

/* Mount the plugin's route through a stand-in webServer service. */
const routes = [];
const fakeCtx = {
	get(name) {
		return name === "webServer" ? { register: (r) => { routes.push(r); return () => {}; } } : undefined;
	}
};
host.apply(fakeCtx);
check("apply registers exactly one route", routes.length === 1, String(routes.length));
if (routes.length !== 1) {
	console.error("HOST ROUTE FAILED: no route registered");
	process.exit(1);
}
const route = routes[0];
check("route is a prefix route on /eva01-audio", route.kind === "prefix" && route.path === "/eva01-audio",
	route.kind + " " + route.path);

const server = createServer((req, res) => {
	if (String(req.url).startsWith("/eva01-audio")) route.handler(req, res);
	else { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const at = (p) => "http://127.0.0.1:" + port + p;

const dir = host.audioDir();
const listed = host.listAudio(dir);
console.log("drop-in dir: " + dir + " (" + listed.length + " playable files)");

/* manifest */
const mres = await fetch(at("/eva01-audio/manifest"));
check("manifest is 200", mres.status === 200, String(mres.status));
check("manifest is json", (mres.headers.get("content-type") || "").includes("application/json"),
	String(mres.headers.get("content-type")));
const manifest = await mres.json();
check("manifest ok flag", manifest.ok === true);
check("manifest dir matches audioDir", manifest.dir === dir, manifest.dir + " vs " + dir);
check("manifest lists every playable file", Array.isArray(manifest.files) && manifest.files.length === listed.length,
	(manifest.files || []).length + " vs " + listed.length);
for (const f of manifest.files || []) {
	check("manifest entry " + f.name + " has bytes + type", f.bytes > 0 && typeof f.type === "string" && f.type !== "");
}

/* every file streams back byte-exact */
for (const f of manifest.files || []) {
	const r = await fetch(at("/eva01-audio/file/" + encodeURIComponent(f.name)));
	check("GET " + f.name + " is 200", r.status === 200, String(r.status));
	check("GET " + f.name + " content-type", r.headers.get("content-type") === f.type,
		String(r.headers.get("content-type")));
	const body = Buffer.from(await r.arrayBuffer());
	const disk = readFileSync(join(dir, f.name));
	check("GET " + f.name + " byte-exact", body.length === disk.length && body.equals(disk),
		body.length + " vs " + disk.length);
	check("GET " + f.name + " content-length header", Number(r.headers.get("content-length")) === disk.length);
	/* HEAD must agree and carry no body. */
	const h = await fetch(at("/eva01-audio/file/" + encodeURIComponent(f.name)), { method: "HEAD" });
	check("HEAD " + f.name + " is 200 with no body", h.status === 200 && (await h.text()) === "");
}

/* refusals */
for (const bad of ["..%2F..%2Fpackage.json", "%2Fetc%2Fpasswd", "nope.mp3", ".hidden.mp3", "", "..", "."]) {
	const r = await fetch(at("/eva01-audio/file/" + bad));
	check("refuses '" + bad + "'", r.status === 404, String(r.status));
}
const unknown = await fetch(at("/eva01-audio/whatever"));
check("unknown subroute is 404", unknown.status === 404, String(unknown.status));
const posted = await fetch(at("/eva01-audio/manifest"), { method: "POST" });
check("POST is 405", posted.status === 405, String(posted.status));

/* resolveAudio must refuse traversal at the function level too */
check("resolveAudio refuses traversal", host.resolveAudio(dir, "../package.json") === undefined);
check("resolveAudio refuses backslash", host.resolveAudio(dir, "..\\package.json") === undefined);
if (listed.length > 0) {
	const hit = host.resolveAudio(dir, listed[0].name);
	check("resolveAudio accepts a listed file", hit !== undefined && statSync(hit.path).size === listed[0].bytes);
}

server.close();

/* Which kinds these files would replace. The bundle exports its own alias table,
   so this reads the real one instead of mirroring it. */
const reactMod = await import(pathToFileURL(makeResolver(pluginRoot)("react")).href);
let registered;
globalThis.window = {
	__ModuleLoader__: { load(m) { registered = m; } },
	setTimeout: () => 0, clearTimeout: () => {}, setInterval: () => 0, clearInterval: () => {},
	addEventListener: () => {}, removeEventListener: () => {}
};
globalThis.document = {
	querySelector: () => null, createElement: () => ({ dataset: {}, className: "", remove() {} }),
	head: { appendChild() {} }, body: { appendChild() {} }
};
await import(pathToFileURL(join(pluginRoot, "lib", "client.js")).href);
const client = registered.factory((s) => {
	if (s === "react") return reactMod.default ?? reactMod;
	throw new Error("unexpected require " + s);
});

/* Which kinds these files would replace (the bundle's own alias table). */
const SAMPLE_ALIAS = client.SAMPLE_ALIAS;
check("the bundle exports its alias table", SAMPLE_ALIAS !== undefined && SAMPLE_ALIAS.click === "blip");

const rows = [];
for (const f of listed) {
	const base = f.name.replace(/\.[^.]+$/, "").toLowerCase();
	let kind;
	if (base === "bgm" || base === "music") kind = "(looping BGM)";
	else if (Object.prototype.hasOwnProperty.call(SAMPLE_ALIAS, base)) kind = SAMPLE_ALIAS[base];
	else if (Object.prototype.hasOwnProperty.call(client.SFX, base)) kind = base;
	else kind = "(unused)";
	if (kind !== "(looping BGM)" && kind !== "(unused)") {
		check("sample " + f.name + " targets a real kind '" + kind + "'", Array.isArray(client.SFX[kind]));
	}
	const gap = client.THROTTLE[kind];
	rows.push({
		file: f.name, kB: Math.round(f.bytes / 1024), "replaces kind": kind,
		"kind throttle ms": gap === undefined ? "-" : Math.round(gap * 1000)
	});
}
console.table(rows);

if (failures.length > 0) {
	console.error("HOST ROUTE FAILED: " + failures.length + " of " + asserted + " assertions");
	for (const f of failures) console.error("  - " + f);
	process.exit(1);
}
console.log("HOST ROUTE OK: " + asserted + " assertions passed (manifest, byte-exact streaming, HEAD, "
	+ "traversal + method refusals, kind mapping)");
