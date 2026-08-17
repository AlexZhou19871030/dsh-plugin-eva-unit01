/**
 * Where the tests may find `react` on this machine.
 *
 * The pet's browser half is a bundle whose factory asks the host loader for
 * `react`, so every test has to hand it a real (or stubbed) copy. The roots were
 * hard-coded to one developer's home directory, which made the suite unrunnable
 * anywhere else; they are derived here instead, with `DSH_TEST_ROOTS` (a
 * path-separated list) as the escape hatch for unusual installs.
 */
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { delimiter, dirname, join } from "node:path";

/** Candidate roots, most specific first; a missing directory is simply skipped. */
export function candidateRoots(pluginRoot) {
	const home = homedir();
	const appData = process.env.APPDATA ?? join(home, "AppData", "Roaming");
	const nodeDir = dirname(process.execPath);
	const out = [];
	const override = process.env.DSH_TEST_ROOTS;
	if (typeof override === "string" && override.length > 0) {
		for (const part of override.split(delimiter)) if (part.length > 0) out.push(part);
	}
	if (typeof pluginRoot === "string" && pluginRoot.length > 0) out.push(pluginRoot);
	out.push(
		/* the dsh install that serves the web GUI */
		join(appData, "npm", "node_modules", "@deepseek-ai", "dsh-web-frontend"),
		join(appData, "npm", "node_modules", "@deepseek-ai", "dsh"),
		/* the profile the pet is linked into */
		join(home, ".dsh", "profiles", "web"),
		/* unix-style global installs and the node distribution itself */
		join(nodeDir, "lib", "node_modules", "@deepseek-ai", "dsh"),
		"/usr/local/lib/node_modules/@deepseek-ai/dsh",
		"/usr/lib/node_modules/@deepseek-ai/dsh",
		home
	);
	return out;
}

/**
 * Build a resolver that finds one bare specifier from the first root supplying it.
 * @param pluginRoot - the plugin directory, searched first.
 */
export function makeResolver(pluginRoot) {
	const roots = candidateRoots(pluginRoot);
	return function resolveFrom(spec) {
		for (const root of roots) {
			try {
				return createRequire(join(root, "anchor.js")).resolve(spec);
			} catch {
				/* try the next root */
			}
		}
		throw new Error("cannot resolve " + spec + " from any known root; set DSH_TEST_ROOTS"
			+ " to a directory whose node_modules carries it. Tried: " + roots.join(", "));
	};
}
