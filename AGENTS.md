## Purpose

This is a personal website whose main purpose is a professional portfolio: who the owner is, what they have built and how to get in touch. The homepage works as a CV. Project pages are articles. Personal writing has its own section, is clearly secondary, and is not mixed into the professional pages.

## Content rules

- The repository and the site are public.
- Use only facts from the published CV (`public/furkan-salman-cv.pdf`) or facts the site owner has confirmed. Never invent projects, numbers or experience.
- No confidential employer data and no private contact details.
- Credit teammates on team projects.
- Content is plain Markdown with simple frontmatter in `src/content/`, so it can later be synced from another tool. CV data for the homepage lives in `src/data/cv.ts`.
- Unfinished content stays out of published pages: anything marked TODO belongs only in files that are not published.

## Code style

- Static site, plain Astro and CSS. Keep it fast and simple.
- Justify every new dependency. Prefer what Astro already provides.
- Restrained, typographic design: no stock photos, animated heroes or skill bars.
- Keep existing URLs working, or add a redirect in `astro.config.mjs`.
- Accessible by default: semantic HTML, alt text, sufficient contrast, layouts that work on a phone.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
