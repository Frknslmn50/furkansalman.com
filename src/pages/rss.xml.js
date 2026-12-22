import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_TITLE } from '../consts';

// RSS feed for the writing section, at /rss.xml (same address as before).
export async function GET(context) {
	const posts = (await getCollection('writing')).sort(
		(a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
	);
	return rss({
		title: `${SITE_TITLE}: Writing`,
		description: 'Personal writing by Furkan Salman on film, books, history and psychology.',
		site: context.site,
		items: posts.map((post) => ({
			title: post.data.title,
			pubDate: post.data.date,
			description: post.data.summary,
			categories: post.data.tags,
			link: `/writing/${post.id}/`,
		})),
	});
}
