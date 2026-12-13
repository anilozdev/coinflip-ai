import { SITE, PATH_LANGS, type Slug } from '#lib/site';
import { POSTS } from '#lib/blog/posts';

// Dynamic sitemap (replaces the old hand-maintained static file that still
// pointed at the workers.dev domain): every game page in five languages plus
// the blog index and articles in English/Turkish, with hreflang alternates
// only where a version actually exists.
export const prerender = true;

const TODAY = new Date().toISOString().slice(0, 10);
const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

function entry(loc: string, lastmod: string, alternates: { lang: string; href: string }[]): string {
	const links = alternates
		.map((a) => `<xhtml:link rel="alternate" hreflang="${a.lang}" href="${esc(a.href)}"/>`)
		.join('');
	return `<url><loc>${esc(loc)}</loc><lastmod>${lastmod}</lastmod>${links}</url>`;
}

export function GET() {
	const urls: string[] = [];
	const games: Slug[] = ['', 'coin', 'dice', 'tavla', 'okey', 'kedi'];
	for (const slug of games) {
		const alternates = [
			{ lang: 'en', href: `${SITE}/${slug}`.replace(/\/$/, '') || SITE },
			...PATH_LANGS.map((l) => ({ lang: l, href: `${SITE}/${l}${slug ? `/${slug}` : ''}` })),
			{ lang: 'x-default', href: slug ? `${SITE}/${slug}` : SITE }
		];
		for (const a of [...alternates.slice(0, -1)]) {
			urls.push(entry(a.href, TODAY, alternates));
		}
	}
	const blogAlternates = (path: string) => [
		{ lang: 'en', href: `${SITE}${path}` },
		{ lang: 'tr', href: `${SITE}/tr${path}` },
		{ lang: 'x-default', href: `${SITE}${path}` }
	];
	urls.push(entry(`${SITE}/blog`, TODAY, blogAlternates('/blog')));
	urls.push(entry(`${SITE}/tr/blog`, TODAY, blogAlternates('/blog')));
	for (const p of POSTS) {
		const lastmod = p.updated ?? p.date;
		urls.push(entry(`${SITE}/blog/${p.slug}`, lastmod, blogAlternates(`/blog/${p.slug}`)));
		urls.push(entry(`${SITE}/tr/blog/${p.slug}`, lastmod, blogAlternates(`/blog/${p.slug}`)));
	}
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
	return new Response(xml, { headers: { 'content-type': 'application/xml' } });
}
