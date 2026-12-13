<script lang="ts">
	import Seo from './Seo.svelte';
	import { POSTS } from '#lib/blog/posts';
	import { pathFor, urlFor, type Slug } from '#lib/site';
	import type { BlogPost, Block } from '#lib/blog/types';

	let { post, lang }: { post: BlogPost; lang: 'en' | 'tr' } = $props();

	const TEXT = {
		en: {
			backToBlog: '← All posts',
			otherLang: 'TR',
			otherLangLabel: 'Türkçe sürüm',
			minRead: 'min read',
			play: 'Play it',
			more: 'More from the blog'
		},
		tr: {
			backToBlog: '← Tüm yazılar',
			otherLang: 'EN',
			otherLangLabel: 'English version',
			minRead: 'dk okuma',
			play: 'Oyna',
			more: 'Blogdan daha fazlası'
		}
	} as const;
	const t = $derived(TEXT[lang]);

	const v = $derived(lang === 'tr' ? post.tr : post.en);

	const GAME_NAMES: Record<string, string> = {
		coin: 'CoinFlip-1P',
		dice: 'DiceRoll-6P',
		tavla: 'Tavla-1.6K',
		okey: 'Okey-257',
		kedi: 'Kedi-27K'
	};
	const gameName = $derived(post.game ? (GAME_NAMES[post.game] ?? post.game) : undefined);

	const jsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: v.title,
		description: v.desc,
		datePublished: post.date,
		dateModified: post.updated ?? post.date,
		inLanguage: lang,
		author: { '@type': 'Person', name: 'Anıl ÖZ' },
		publisher: { '@type': 'Organization', name: 'Tiny Models' },
		mainEntityOfPage: urlFor(lang, `blog/${post.slug}`)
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

	const more = $derived(POSTS.filter((p) => p.slug !== post.slug).slice(0, 3));
</script>

<Seo
	{lang}
	slug={`blog/${post.slug}`}
	title={v.title}
	desc={v.desc}
	image={post.game ? `/og-${post.game}.png` : '/og.png'}
	langs={['en', 'tr']}
	{jsonLd}
/>

<main class="page">
	<header class="top">
		<a class="back" href={urlFor(lang, 'blog')}>{t.backToBlog}</a>
		<a
			class="other"
			href={lang === 'tr' ? pathFor('en', `blog/${post.slug}`) : pathFor('tr', `blog/${post.slug}`)}
			aria-label={t.otherLangLabel}>{t.otherLang}</a
		>
	</header>

	<article class="article">
		<h1>{v.title}</h1>
		<p class="meta">
			<time datetime={post.date}>{formatDate(post.date)}</time>
			· {readingMinutes(v.body)} {t.minRead}
			{#each post.tags as tag (tag)}<span class="tag">{tag}</span>{/each}
		</p>

		{#each v.body as block, i (i)}
			{#if 'h' in block}
				<h2>{block.h}</h2>
			{:else if 'p' in block}
				<p>{block.p}</p>
			{:else if 'list' in block}
				<ul>
					{#each block.list as item (item)}<li>{item}</li>{/each}
				</ul>
			{:else if 'quote' in block}
				<blockquote>{block.quote}</blockquote>
			{/if}
		{/each}

		{#if post.game && gameName}
			<footer class="cta">
				<p class="cta-name">{gameName}</p>
				<a class="cta-link" href={urlFor(lang, post.game as Slug)}>{t.play} →</a>
			</footer>
		{/if}
	</article>

	<section class="more">
		<h2 class="more-title">{t.more}</h2>
		<ul class="more-list">
			{#each more as p (p.slug)}
				{@const mv = lang === 'tr' ? p.tr : p.en}
				<li><a href={pathFor(lang, `blog/${p.slug}`)}>{mv.title}</a></li>
			{/each}
		</ul>
	</section>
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
		max-width: 720px;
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
	.other {
		border: 1px solid var(--border, #ffffff2a);
		border-radius: 99px;
		padding: 5px 10px;
	}
	.other:hover {
		text-decoration: none;
		border-color: var(--muted-foreground, #b3ab9c);
	}
	.article {
		max-width: 720px;
	}
	h1 {
		margin: 0 0 14px;
		font-family: Georgia, serif;
		font-size: clamp(32px, 6vw, 48px);
		line-height: 1.15;
	}
	.meta {
		margin: 0 0 32px;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		font-size: 12px;
		color: var(--muted-foreground, #b3ab9c);
	}
	.tag {
		font-size: 11px;
		line-height: 1;
		padding: 5px 8px;
		border: 1px solid var(--border, #ffffff2a);
		border-radius: 99px;
		color: var(--muted-foreground, #b3ab9c);
	}
	.article p {
		line-height: 1.75;
		margin: 0 0 18px;
		color: var(--foreground, #eae6da);
	}
	.article h2 {
		margin: 36px 0 12px;
		font-family: Georgia, serif;
		font-size: 27px;
		line-height: 1.3;
	}
	.article ul {
		margin: 0 0 18px;
		padding-left: 22px;
		line-height: 1.7;
	}
	.article li {
		margin-bottom: 8px;
	}
	.article blockquote {
		margin: 24px 0;
		padding: 4px 0 4px 18px;
		border-left: 3px solid var(--border, #ffffff2a);
		color: var(--muted-foreground, #b3ab9c);
		font-family: Georgia, serif;
		font-size: 19px;
		line-height: 1.6;
	}
	.cta {
		margin-top: 40px;
		background: var(--card, #0c0c16);
		border: 1px solid var(--border, #ffffff1a);
		border-radius: 16px;
		padding: 22px;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 14px;
	}
	.cta-name {
		margin: 0;
		font-family: Georgia, serif;
		font-size: 22px;
		font-weight: 700;
	}
	.cta-link {
		color: var(--foreground, #eae6da);
		text-decoration: none;
		font-weight: 700;
		font-size: 14px;
		border: 1px solid var(--border, #ffffff2a);
		border-radius: 99px;
		padding: 8px 14px;
	}
	.cta-link:hover {
		border-color: var(--muted-foreground, #b3ab9c);
	}
	.more {
		margin-top: 48px;
		padding-top: 28px;
		border-top: 1px solid var(--border, #ffffff1a);
	}
	.more-title {
		margin: 0 0 16px;
		font-family: Georgia, serif;
		font-size: 22px;
	}
	.more-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 10px;
	}
	.more-list a {
		color: var(--foreground, #eae6da);
		text-decoration: none;
		line-height: 1.5;
	}
	.more-list a:hover {
		text-decoration: underline;
	}
	@media (max-width: 560px) {
		.page {
			padding: max(16px, env(safe-area-inset-top)) 16px 44px;
		}
		.top {
			margin-bottom: 28px;
		}
		.article h2 {
			margin-top: 30px;
			font-size: 24px;
		}
	}
</style>
