# Blog publishing with Eleventy

The home page and Studio still use Vite. Eleventy owns `/blog/`, published article directory indexes, responsive blog covers, and the single root `sitemap.xml`. The deploy remains a static archive; there is no server-side JavaScript process.

## One article, one content file

Create only `blog/<slug>/index.md` and the original cover at `public/blog-images/<slug>/cover.webp`. Do not add a catalog entry or HTML placeholder. Example:

```yaml
---
slug: example-article
title: A descriptive English title
description: A search description of what this article covers.
excerpt: A short answer to the reader’s question.
coverAlt: An English description of the illustration.
cover: /blog-images/example-article/cover.webp
category: Guides
date: "2026-12-03"
published: true
featured: false
related:
  - audio-file-to-text
  - on-device-transcription
---

Body text, followed by distinct H2 headings.
```

`slug` must match the directory name and use lowercase kebab case. All listed metadata fields are required for published posts. A published related slug must exist; self-links are rejected. `published: false` (or absent) omits the article from output and the published collection. Dates describe publication; they do not schedule it. Publishing occurs only when an authorized release reaches production.

At most one post may have `featured: true`. It stays first. Regular posts sort by descending `date`, then ascending optional numeric `order` (default 0), then slug. Existing `order` values preserve the old catalog’s same-day order. New posts normally omit `order`, placing them before older same-day posts after the featured article. To change ties deliberately, set explicit order values. Never edit generated output.

The shared templates generate H1, breadcrumbs, H2 anchors/TOC, related links, canonical, title/description, Open Graph and schema. Existing H2 IDs keep the previous ASCII slug algorithm; repeated headings gain `-2`, `-3` suffixes. Markdown is not interpreted as Nunjucks, so braces in article text stay literal.

Use a 1280 × 720 WebP original. `@11ty/eleventy-img` produces 320, 640, 960 and 1280 px WebP widths from it, with width/height, `sizes`, and `srcset`. The article uses `coverAlt`; catalog images remain decorative. Original `/blog-images/<slug>/cover.webp` URLs remain available and are used for Open Graph and BlogPosting images. Generated filenames are content-addressed and may change with the image library.

## Build and preview

Use Node >=22.12; GitHub Actions uses Node 22. Eleventy 3.1.8 requires Node >=18, eleventy-img 7.1.1 requires Node >=22, and Vite 7 requires >=22.12 on Node 22.

- `npm ci`: install the pinned lockfile.
- `npm run dev`: serve Vite and the Eleventy blog together on loopback port 5173. Markdown, templates and original covers trigger blog regeneration/reload; Vite handles app HMR. Use `PORT=5180 npm run dev` to select a free local port.
- `npm run build`: type-check → Vite → Eleventy → static artifact checks.
- `npm run preview`: serve the complete `dist/` build with directory-index routes.
- `npm run build:blog`: rebuild the blog using the existing Vite manifest; first run a full build whenever Vite sources or public originals change.
- `npm run check:site`: verify emitted HTML, internal links/assets/fragments, responsive image references, metadata/schema and sitemap membership.

Vite clears `dist/` once and copies `public/`. Eleventy replaces only `dist/blog/` and `dist/sitemap.xml`, and writes variants in `dist/blog-images/generated/`. This removes stale unpublished pages without deleting Vite output. It does not create another sitemap or change `public/robots.txt`. `.vite/manifest.json` is a build-time input for blog asset references; the deploy tar intentionally omits hidden files and needs no manifest at runtime.

## Bot skill changes after switching

The external Dictator `daily-blog` skill and its scheduled job are outside this migration and were not edited. After adopting this branch, update that skill to read front matter/existing Markdown instead of `blog/catalog.ts`, write the fields above with the body in one Markdown file, keep `featured` stable, use the ordering rules, omit the HTML placeholder step, and run the complete build plus preview checks. Keep cover generation and the SEO keyword-map step. Update the skill before its first run on the new contract, and review the already prepared December 4 release separately so its old catalog/HTML integration is migrated deliberately without changing its article or schedule here.
