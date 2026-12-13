import { error } from '@sveltejs/kit';
import { POSTS, getPost } from '#lib/blog/posts';

export const prerender = true;
export const entries = () => POSTS.map((post) => ({ slug: post.slug }));
export const load = ({ params }: { params: { slug: string } }) => {
	const post = getPost(params.slug);
	if (!post) error(404, 'Not found');
	return { lang: 'en' as const, post };
};
