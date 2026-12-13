// Blog: registry integrity (unique slugs, both languages, sane meta) and
// the sitemap route must list every article in both languages.
import assert from 'node:assert/strict';
import { POSTS, getPost } from '../src/lib/blog/posts.ts';

const slugs = new Set<string>();
const GAMES = new Set(['coin', 'dice', 'tavla', 'okey', 'kedi']);
for (const p of POSTS) {
	assert.ok(!slugs.has(p.slug), `duplicate slug ${p.slug}`);
	slugs.add(p.slug);
	assert.equal(getPost(p.slug), p);
	assert.match(p.date, /^\d{4}-\d{2}-\d{2}$/, `${p.slug} date`);
	assert.ok(p.tags.length >= 1, `${p.slug} tags`);
	if (p.game) assert.ok(GAMES.has(p.game), `${p.slug} game ${p.game}`);
	for (const lang of ['en', 'tr'] as const) {
		const v = p[lang];
		assert.ok(v.title.length >= 10, `${p.slug}.${lang} title`);
		assert.ok(v.desc.length >= 80 && v.desc.length <= 200, `${p.slug}.${lang} desc length ${v.desc.length}`);
		assert.ok(v.body.length >= 5, `${p.slug}.${lang} body blocks`);
		let words = 0;
		for (const b of v.body) {
			if ('h' in b) assert.ok(b.h.length > 0);
			else if ('p' in b) { assert.ok(b.p.length > 40, `${p.slug}.${lang} paragraph too thin`); words += b.p.split(/\s+/).length; }
			else if ('list' in b) { assert.ok(b.list.length >= 2); words += b.list.join(' ').split(/\s+/).length; }
			else if ('quote' in b) assert.ok(b.quote.length > 0);
			else assert.fail(`${p.slug}.${lang} unknown block ${JSON.stringify(b)}`);
		}
		assert.ok(words >= 250, `${p.slug}.${lang} only ${words} words`);
	}
}
assert.ok(POSTS.length >= 6, `expected at least 6 posts, got ${POSTS.length}`);

const { GET } = await import('../src/routes/sitemap.xml/+server.ts');
const res = GET();
const xml = await res.text();
assert.ok(xml.includes('<urlset'), 'sitemap is urlset');
assert.ok(!xml.includes('workers.dev'), 'sitemap must not point at the old domain');
assert.ok(xml.includes('https://tiny-models.pages.dev/blog'), 'sitemap has blog index');
assert.ok(xml.includes('https://tiny-models.pages.dev/tr/blog'), 'sitemap has TR blog index');
for (const p of POSTS) {
	assert.ok(xml.includes(`https://tiny-models.pages.dev/blog/${p.slug}`), `sitemap missing ${p.slug}`);
	assert.ok(xml.includes(`https://tiny-models.pages.dev/tr/blog/${p.slug}`), `sitemap missing tr ${p.slug}`);
	assert.ok(xml.includes(p.updated ?? p.date), `sitemap lastmod for ${p.slug}`);
}
for (const path of ['', 'coin', 'dice', 'tavla', 'okey', 'kedi']) {
	assert.ok(xml.includes(`https://tiny-models.pages.dev/${path}`.replace(/\/$/, '')), `sitemap missing game ${path}`);
}
console.log(`blog ok: ${POSTS.length} posts x 2 languages; sitemap lists blog + games`);
