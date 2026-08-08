// @ts-check
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

/**
 * Astro discovers island JS (component-url / renderer-url) only when the inline
 * bootstrap script runs, and those chunks then import shared chunks — a 2–3 RTT
 * waterfall. This integration injects <link rel="modulepreload"> for every island
 * chunk and its static imports into each built HTML file, flattening it to 1 RTT.
 */
export default function islandModulepreload() {
	return {
		name: 'island-modulepreload',
		hooks: {
			'astro:build:done': async (/** @type {{ dir: URL }} */ { dir }) => {
				const distDir = fileURLToPath(dir);

				/** @type {string[]} */
				const htmlFiles = [];
				async function walk(/** @type {string} */ d) {
					for (const entry of await readdir(d, { withFileTypes: true })) {
						const full = path.join(d, entry.name);
						if (entry.isDirectory()) await walk(full);
						else if (entry.name.endsWith('.html')) htmlFiles.push(full);
					}
				}
				await walk(distDir);

				/** Chunk file → set of absolute paths it statically imports (transitive). */
				const importCache = new Map();
				async function staticImports(/** @type {string} */ chunkPath) {
					if (importCache.has(chunkPath)) return importCache.get(chunkPath);
					const result = new Set();
					importCache.set(chunkPath, result); // guard against cycles
					let code;
					try {
						code = await readFile(chunkPath, 'utf8');
					} catch {
						return result;
					}
					// Static forms only: `from"./x.js"` and side-effect `import"./x.js"`.
					// Dynamic import("...") has a paren and won't match.
					const re = /(?:from|import)\s*["'](\.{1,2}\/[^"']+\.m?js)["']/g;
					for (const m of code.matchAll(re)) {
						const resolved = path.resolve(path.dirname(chunkPath), m[1]);
						if (!result.has(resolved)) {
							result.add(resolved);
							for (const sub of await staticImports(resolved)) result.add(sub);
						}
					}
					return result;
				}

				for (const file of htmlFiles) {
					let html = await readFile(file, 'utf8');
					const urls = new Set();
					for (const m of html.matchAll(/(?:component-url|renderer-url)="([^"]+)"/g)) {
						urls.add(m[1]);
					}
					if (urls.size === 0) continue;

					const all = new Set();
					for (const u of urls) {
						all.add(u);
						const abs = path.join(distDir, u.replace(/^\//, ''));
						for (const dep of await staticImports(abs)) {
							all.add('/' + path.relative(distDir, dep).split(path.sep).join('/'));
						}
					}
					const links = [...all]
						.map((u) => `<link rel="modulepreload" href="${u}">`)
						.join('');
					html = html.replace('</head>', `${links}</head>`);
					await writeFile(file, html);
				}
			},
		},
	};
}
