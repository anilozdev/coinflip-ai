<script lang="ts">
	import Seo from './Seo.svelte';
	import { POSTS } from '#lib/blog/posts';
	import { pathFor, urlFor } from '#lib/site';
	import type { Block } from '#lib/blog/types';

	let { lang }: { lang: 'en' | 'tr' } = $props();

	const TEXT = {
		en: {
			pageTitle: 'Tiny Models blog',
			intro:
				'Notes on the smallest models that still work: one-parameter coins, six-parameter dice, a backgammon brain, a cat that sees in threes — and what each tiny model honestly can and cannot do.',
			back: '← All models',
			otherLang: 'TR',
			otherLangLabel: 'Türkçe blog',
			minRead: 'min read'
		},
		tr: {
			pageTitle: 'Tiny Models blogu',
			intro:
				'Hâlâ çalışan en küçük modeller üzerine notlar: tek parametreli para, altı parametreli zar, bir tavla beyni, üçlü gören bir kedi — ve her küçük modelin dürüstçe neyi yapıp neyi yapamadığı.',
			back: '← Tüm modeller',
			otherLang: 'EN',
			otherLangLabel: 'English blog',
			minRead: 'dk okuma'
		}
	} as const;
	const t = $derived(TEXT[lang]);

	const jsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'Blog',
		name: t.pageTitle,
		url: urlFor(lang, 'blog'),
		inLanguage: lang,
		blogPost: POSTS.map((p) => ({
			'@type': 'BlogPosting',
			headline: (lang === 'tr' ? p.tr : p.en).title,
			datePublished: p.date,
			url: urlFor(lang, `blog/${p.slug}`)
		}))
	});

	const dateFmt = $derived(new Intl.DateTimeFormat(lang, { dateStyle: 'medium' }));
	const formatDate = (iso: string) => dateFmt.format(new Date(`${iso}T12:00:00`));

	function readingMinutes(body: Block[]): number {
		const text = body
			.map((b) => {
				if ('h' in b) return b.h;
				if ('p' in b) return b.p;
				if ('quote' in b) return b.quote;
				return b.list.join(' ');
			})
			.join(' ');
		const words = text.trim().split(/\s+/).filter(Boolean).length;
		return Math.max(1, Math.ceil(words / 200));
	}
</script>

<Seo lang={lang} slug="blog" title={t.pageTitle} desc={t.intro} image="/og.png" langs={['en', 'tr']} {jsonLd} />

<main class="page">
	<header class="top">
		<a class="back" href={pathFor(lang, '')}>{t.back}</a>
		<span class="brand">Tiny Models</span>
		<a class="other" href={pathFor(lang === 'tr' ? 'en' : 'tr', 'blog')} aria-label={t.otherLangLabel}>{t.otherLang}</a>
	</header>

	<h1>{t.pageTitle}</h1>
	<p class="intro">{t.intro}</p>

	<div class="posts">
		{#each POSTS as p (p.slug)}
			{@const v = lang === 'tr' ? p.tr : p.en}
			<article class="card">
				<h2><a href={urlFor(lang, `blog/${p.slug}`)}>{v.title}</a></h2>
				<p class="meta">
					<time datetime={p.date}>{formatDate(p.date)}</time>
					· {readingMinutes(v.body)} {t.minRead}
				</p>
				<p class="desc">{v.desc}</p>
				<p class="tags">
					{#each p.tags as tag (tag)}<span class="tag">{tag}</span>{/each}
				</p>
			</article>
		{/each}
	</div>
</main>

<style>
	:global(html) {
		background: var(--background, #07070c);
	}
	:global(body) {
		margin: 0;
		min-height: 100%;
		background: var(--background, #07070c);
		color: var(--foreground, #eae6da);
		font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
	}
	.page {
		max-width: 760px;
		margin: 0 auto;
		padding: max(20px, env(safe-area-inset-top)) 20px 56px;
		background: var(--background, #07070c);
		color: var(--foreground, #eae6da);
	}
	.top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
		margin-bottom: 36px;
	}
	.top a {
		color: var(--foreground, #eae6da);
		text-decoration: none;
		font-size: 13px;
	}
	.top a:hover {
		text-decoration: underline;
	}
	.brand {
		font-weight: 800;
		letter-spacing: 0.02em;
	}
	.other {
		border: 1px solid var(--border, #ffffff2a);
		border-radius: 99px;
		padding: 5px 10px;
	}
	.other:hover {
		text-decoration: none;
		border-color: var(--muted-foreground, #b3ab9c);
	}
	h1 {
		margin: 0 0 12px;
		font-family: Georgia, serif;
		font-size: clamp(34px, 7vw, 52px);
		line-height: 1.1;
	}
	.intro {
		margin: 0 0 36px;
		line-height: 1.6;
		color: var(--muted-foreground, #b3ab9c);
	}
	.posts {
		display: grid;
		gap: 16px;
	}
	.card {
		background: var(--card, #0c0c16);
		border: 1px solid var(--border, #ffffff1a);
		border-radius: 16px;
		padding: 22px 22px 18px;
	}
	.card h2 {
		margin: 0 0 8px;
		font-family: Georgia, serif;
		font-size: 23px;
		line-height: 1.3;
	}
	.card h2 a {
		color: var(--foreground, #eae6da);
		text-decoration: none;
	}
	.card h2 a:hover {
		text-decoration: underline;
	}
	.meta {
		margin: 0 0 10px;
		font-size: 12px;
		color: var(--muted-foreground, #b3ab9c);
	}
	.desc {
		margin: 0 0 14px;
		line-height: 1.6;
	}
	.tags {
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.tag {
		font-size: 11px;
		line-height: 1;
		padding: 5px 8px;
		border: 1px solid var(--border, #ffffff2a);
		border-radius: 99px;
		color: var(--muted-foreground, #b3ab9c);
	}
	@media (max-width: 560px) {
		.page {
			padding: max(16px, env(safe-area-inset-top)) 16px 44px;
		}
		.card {
			padding: 18px 16px 14px;
		}
		.top {
			margin-bottom: 28px;
		}
	}
</style>
