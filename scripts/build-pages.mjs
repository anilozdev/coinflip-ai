// Assemble the Pages upload directory (pages-dist/).
// adapter-cloudflare emits an unbundled _worker.js that imports
// ../cloudflare-tmp/server.js from outside the output directory: `wrangler deploy`
// bundles it for Workers, but a Pages build only uploads the destination directory.
// Bundle the worker into a single file with esbuild, then copy the static and
// prerendered assets next to it. Used by the Pages Git build (npm run build:pages).
import { cpSync, rmSync, existsSync } from 'node:fs';
import { build } from 'esbuild';

const src = '.svelte-kit/cloudflare';
const out = 'pages-dist';
const entry = `${src}/_worker.js`;
if (!existsSync(entry)) throw new Error(`missing ${entry} - run the normal build first`);
rmSync(out, { recursive: true, force: true });
cpSync(src, out, {
	recursive: true,
	filter: (p) => !p.replaceAll('\\', '/').endsWith('/_worker.js')
});
// The adapter does not clean its output dir and does not copy every prerendered
// page (blog routes were missing above), so lay the canonical prerender output
// on top: .svelte-kit/output/prerendered/{pages,dependencies}/ mirrors the URLs.
for (const dir of ['.svelte-kit/output/client', '.svelte-kit/output/prerendered/pages', '.svelte-kit/output/prerendered/dependencies']) {
	if (existsSync(dir)) cpSync(dir, out, { recursive: true });
}
await build({
	entryPoints: [entry],
	bundle: true,
	platform: 'neutral',
	format: 'esm',
	external: ['cloudflare:workers'],
	outfile: `${out}/_worker.js`
});
console.log(`pages-dist ready (${out}/_worker.js bundled with esbuild)`);
