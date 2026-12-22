# furkansalman.com

Personal website of Furkan Salman. Built with [Astro](https://astro.build), deployed on Vercel.

## Development

```sh
npm install       # install dependencies
npm run dev       # dev server at localhost:4321
npm run build     # production build to ./dist/
npm run preview   # preview the production build locally
```

## Content

Content lives in `src/content/`:

- `writing/` — personal writing (film, books, history, psychology), shown at `/writing/`. Frontmatter: `title`, `date`, `tags`, `summary`, and optional `slug`, `updatedDate`, `heroImage`.
- `projects/` — DS/ML/NLP project write-ups. Frontmatter: `title`, `date`, `tags`, `summary`, `repoUrl`, `order`.

Each Markdown file in these folders becomes one page. The `order` field on projects controls listing order (lower = first).

## Licensing

**Code** — the site source code (everything outside `src/content/`) is released under the [MIT License](LICENSE).

**Content** — all writing and project write-ups in `src/content/` are © Furkan Salman, all rights reserved. You may not reproduce, republish, or adapt this content without explicit written permission.
