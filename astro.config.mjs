// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://furkansalman.com',
	integrations: [mdx(), sitemap()],
	// Old URLs that no longer have a page. Each one sends visitors to the closest
	// page that still exists, so shared links never end in a 404.
	redirects: {
		'/projects/turkish-ner': '/projects/',
		'/blog/on-taking-notes': '/writing/',
		// The writing section used to live at /blog. Old links keep working.
		'/blog': '/writing/',
		'/blog/[...slug]': '/writing/[...slug]',
	},
	// Inter, self-hosted: one file for basic Latin and a tiny extra file with the
	// Turkish letters İ, Ş, ş, Ğ, ğ (cut down from Inter's Latin Extended set).
	// Browsers download the extra file only on pages that use those letters.
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Inter',
			cssVariable: '--font-inter',
			fallbacks: ['system-ui', 'sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/inter-latin-wght-normal.woff2'],
						weight: '100 900',
						style: 'normal',
						display: 'swap',
						unicodeRange: [
							'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
						],
					},
					{
						src: ['./src/assets/fonts/inter-turkish-wght-normal.woff2'],
						weight: '100 900',
						style: 'normal',
						display: 'swap',
						unicodeRange: ['U+011E-011F,U+0130,U+015E-015F'],
					},
				],
			},
		},
	],
});
