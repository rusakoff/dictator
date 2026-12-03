---
name: humanizer-check
description: "Humanize one Linguarius RU or EN blog article without weakening its mapped SEO intent, keywords, factual coverage, or internal links. Use when asked to process, rewrite, clean, or verify a post through Humanizer, especially when its front matter contains `humanizerChecked: false`, or when asked to mark an article as Humanizer-checked with SEO safeguards."
---

# Humanizer Check

Edit exactly one requested article through `$humanizer:humanizer`, then prove that its SEO mapping and meaning survived. Treat `humanizerChecked: true` as a completed workflow marker, not as a readability score.

## Required inputs

Identify:

- article path;
- target URL;
- primary query;
- secondary formulations;
- search intent.

If the user supplies no query, resolve it from `docs/SEO_KEYWORD_MAP.md`. Do not infer a new cluster from the title alone. If the requested query conflicts with the map or belongs to another URL, stop and report the conflict without changing the article or its flag.

## Preparation

1. Read the repository `AGENTS.md` and obey its article, bilingual, image, validation, and Orca rules.
2. Run `git status --short`. Preserve unrelated work and never edit `_site/` directly.
3. Read the complete target `index.md`, including front matter.
4. Confirm `humanizerChecked: false`. If it is already `true`, ask whether the user wants a new pass unless they explicitly requested one.
5. Read the target row and relevant cluster notes in `docs/SEO_KEYWORD_MAP.md`.
6. Inspect the paired locale article when one exists to understand synchronized intent and structure. Edit only the requested locale unless the user asks for both.
7. Record an SEO lock before rewriting:

   - primary query and variants;
   - page intent and reader task;
   - facts, dates, numbers, qualifications, entities, and official document names;
   - headings and topical coverage;
   - internal and external URLs with their anchor purposes.

If `$humanizer:humanizer` is unavailable, stop. A regex audit or `--strict-humanizer` is not a substitute.

## SEO guardrails

Never change these fields during a normal Humanizer pass:

- `slug`, `permalink`, `alternateUrl`, `defaultLocaleUrl`;
- `imageAlt`, `coverStyle`, `coverPrompt`, `contentImages`;
- author identity or publication date;
- source URLs and internal-link destinations.

Keep the primary query natural and prominent:

- preserve it in `title` or the rendered H1;
- preserve it in `seoTitle` when that field intentionally targets it;
- retain it or a grammatically natural close form in the opening when useful;
- keep a query-bearing H2 only when it accurately describes that section.

Do not optimize toward a keyword-density percentage. Preserve semantic variants, entities, professional terminology, and the full answer to the mapped intent. Do not add repetitive exact matches.

Edit `title`, `seoTitle`, `description`, or `excerpt` only when an actual Humanizer problem exists. Preserve the primary query and intent if editing them. Keep `excerpt` concise and ensure the first two body paragraphs add new information rather than repeat it.

For legal, financial, and reference content, prioritize exact meaning and a calm professional register. Do not add first-person claims, opinions, humor, experience, credentials, or examples that the source does not support.

## Humanizer workflow

Use `$humanizer:humanizer` and complete its full loop:

1. Identify clustered AI-writing patterns in the article prose.
2. Write a draft rewrite that covers every original point.
3. Ask: "What makes the below so obviously AI generated?"
4. Record the remaining tells briefly.
5. Produce a final rewrite that fixes them.

Rewrite rather than delete. Preserve the purpose of every paragraph and section. Keep facts, qualifications, citations, lists, tables, examples, and calls to action unless a change improves clarity without reducing coverage.

Remove where present:

- assistant artifacts and signposting;
- inflated, promotional, or vague language;
- empty transitions and generic conclusions;
- unsupported attribution;
- negative parallelisms and manufactured punchlines;
- forced groups of three and synonym cycling;
- passive or subjectless phrasing when the actor is known;
- a warm-up sentence that merely repeats its heading;
- em dashes, en dashes, or double hyphens used as dashes.

Keep the draft transient. The repository file must contain only the final rewrite.

## Post-edit SEO audit

Compare the final article with the SEO lock and original diff. Confirm all of the following before setting the flag:

- the primary query still appears in a prominent, natural location;
- secondary formulations and topic entities remain covered;
- the page still satisfies the same search intent and reader task;
- no fact, caveat, number, date, source, or legal distinction was lost;
- title, H1, description, excerpt, and opening remain mutually consistent;
- `excerpt` does not semantically repeat the first two paragraphs;
- H2/H3 hierarchy and topical sections remain coherent;
- internal links retain descriptive anchors and the same destinations;
- the rewrite did not shrink coverage merely to sound less artificial;
- the prose has no keyword stuffing or awkward exact-match insertion;
- the final rewritten prose contains no `—` or `–`.

Correct any failure and repeat the final audit. Do not use `humanizerChecked: true` to hide an unresolved SEO or factual problem.

## Metadata

After the Humanizer and SEO audits pass:

1. Set `updated` to the current Moscow date in `YYYY-MM-DD` format when the prose changed materially.
2. Set `humanizerChecked: true`.

Leave the flag `false` when the actual Humanizer skill was not used, keyword ownership is unclear, facts may have changed, coverage was lost, or required checks fail.

## Validation

Run at minimum:

```bash
npm run validate:cms
npm run validate:i18n
npm run build
npm run check
git diff --check
```

Inspect the diff for unintended front-matter, link, image-prompt, or paired-locale changes.

For a content change, use the repository Orca workflow to inspect the affected route on desktop and iPhone 12. Check the heading, opening, TOC, lists or tables, CTA, related content, footer, and horizontal overflow. Close tabs created for testing.

After serve mode, run a production build again. Confirm that Humanizer metadata and development-only article editor cards are absent from published HTML.

Do not commit, push, deploy, submit forms, mutate SEO services, or start another article unless the user explicitly asks.

## Report

Report concisely:

- article path and route;
- primary query, variants, and intent used as the SEO lock;
- AI patterns found in the first pass;
- remaining tells found after the draft;
- material final edits;
- evidence that facts, coverage, keywords, and links were preserved;
- `updated` and `humanizerChecked` values;
- command and Orca results;
- every changed file.

If blocked, leave the flag `false` and name the exact unresolved condition.
