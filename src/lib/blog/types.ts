// Blog post shape. Each post lives in its own file under posts/ and exports
// one BlogPost with an English and a Turkish version (the two blog languages;
// the game pages still ship in five). Body blocks render server-side as real
// headings/paragraphs/lists, so every article is plain indexable HTML.
export type Block =
	| { h: string }
	| { p: string }
	| { list: string[] }
	| { quote: string };

export interface PostLang {
	title: string;
	desc: string; // meta description, ~150 chars
	body: Block[];
}

export interface BlogPost {
	slug: string;
	date: string; // ISO date, also the sitemap lastmod
	updated?: string;
	tags: string[];
	game?: string; // related game slug ('coin' | 'dice' | 'tavla' | 'okey' | 'kedi') for the play CTA
	en: PostLang;
	tr: PostLang;
}
