# Daily article workflow for Dictator Bot

In Orca, Dictator handles the site owner's requests for new Dictator.bot blog articles. Dictator uses its `daily-blog` skill alongside this guide.

For each scheduled release, publish exactly one English-language article for Dictator.bot. Check the local publication queue first. When no ready article remains, write one using the editorial workflow below. For direct writing requests, follow the requested scope. Each article needs one original cover, metadata, internal links, a search intent entry, and a successful build.

Work in the Dictator Bot checkout. Preserve existing work and follow the repository and environment instructions. An article run authorizes local editorial changes. Commit, push, deploy, or submit URLs for indexing only when the task expressly includes that action.

## Scheduled publication queue

1. Fetch `origin/main` and check for the exact `Dictator-Blog-Slot: YYYY-MM-DD HH:MM Europe/Moscow` Git trailer. A slot is complete when its matching commit on `origin/main` introduced an article and the article is live. If the commit exists but the deployment is pending, verify or resume that release. A date in article metadata or a release from another slot cannot fill this slot.
2. Read `.blog-queue/QUEUE.md` in the primary project checkout. The queue is local to the scheduler’s machine and excluded from Git. Read it from the primary checkout even if the build uses a worktree. In table order, choose the first entry that has both `<slug>/index.md` and `<slug>/cover.webp` and has no published article for that slug on `origin/main`. Treat a previously published slug as consumed. Report incomplete entries. If no ready entry is available, follow the editorial workflow below.
3. Copy the queued files to `blog/<slug>/index.md` and `public/blog-images/<slug>/cover.webp`. If the entry has a `data/` folder, copy its files to `public/blog-data/<slug>/` and verify every sample link. Set `date` to the Moscow publication date and `published: true` in the public copy. Keep the queue originals. Add that entry’s intent to the public SEO map and check that all linked articles are available. Follow the build and verification steps below.
4. Fetch again before pushing. If this slot was already committed, verify that release. If another slot published the same slug, discard the unpushed release copy and choose the next ready entry from the updated branch. Do the same on a non-fast-forward push after refreshing the remote state. Use an ordinary push with the matching slot trailer and verify the live article and sitemap. Include the slug and whether it came from the queue in the release report.

## Search checks for both queued and newly written posts

- Check the current published intent map and the nearest live articles even for a queued draft. Flag any overlap under another slug and make the distinct task clear in the public copy. Keep the queue order and originals intact.
- Identify one fact, example or result a reader could cite and verify. Keep the answer, conditions and limits together in visible HTML. For a test, name the model, runtime, device when relevant, sample and metric. Distinguish Dictator.bot browser runs from tests in other software. Never generalize from one synthetic clip.
- Find an existing page whose readers would benefit from this new guide. Link the relevant phrase or update a redundant `related` choice there. Check the older article still points to a useful next step. Avoid repeating both body links in the two related cards. The index card alone is easy to miss as the blog grows.
- Review the build's “Articles requiring the blog index” warning. Check the actual referring page in the built HTML and include its path in the release report. If no useful link fits, record the gap and skip the forced link.

## 1. Pick a question worth answering

- Read [the search intent map](SEO_KEYWORD_MAP.md), [the publishing contract](BLOG_ELEVENTY.md), and the closest existing articles with their Markdown front matter. Use the local [SEO](../.agents/skills/seo/SKILL.md) and [content quality](../.agents/skills/seo-content/SKILL.md) skills. Follow Dictator Bot's file structure.
- Consider a few questions from people who record, transcribe, or review audio. Look for an identifiable reader, a specific task, and a result the reader can check. Favor topics where an example, a set of steps, or a decision rule adds something readers can use.
- Check recent Google Search Console queries and landing pages when access is available. Look for an unanswered task that the site can help with. Review current Google results for the proposed query and a close variant, then compare the task with the nearest URL in the SEO map. A different wording, device, or file extension earns its own article only when the steps or decision genuinely differ. Choose another topic if the existing page already answers the question.
- Choose one primary query and a few natural variants. Use public search results to understand intent when measured data is unavailable. Report search volumes, rankings, or performance only when you have measured data and can identify its source.
- When available, also check Yandex Webmaster queries, the Alice AI visibility report and consented landing-page conversions. Separate search impressions, AI citations, referrals and completed transcriptions. See the [search review checklist](SEARCH_VISIBILITY.md). When the best fix is an update to an existing page, record it separately from the scheduled new article.

## 2. Research and write

- Write the article, metadata, headings, link labels, and example text in English. Use the existing articles as editorial examples. The [audio file guide](../blog/audio-file-to-text/index.md) explains a procedure, and the [Whisper comparison](../blog/whisper-tiny-vs-base/index.md) shows how to help a reader make a decision.
- Verify Dictator.bot behavior against the current implementation in `src/`. Check the actual control labels, format and duration limits, storage behavior, model settings, and export options when relevant. Use current official documentation or project repositories for third-party claims. Open each source to verify what it supports, then put the relevant links in the article. Never invent tests, measurements, quotes, or product capabilities.
- Write an excerpt that answers the reader's question in one or two sentences. Start the body with a different detail that helps the reader act, such as a prerequisite or a common point of confusion. A description for search results should indicate what the article covers.
- Use specific H2 headings, steps for procedures, and a table only when it helps compare options. Give readers something they can verify or reuse, such as a worked example with the expected result, tested output, or a template. Label synthetic and hypothetical material. Use the length the topic needs. End with the reader's next relevant action and a `## Sources` section for external references.
- Add relevant contextual links to existing articles and to `/studio/` when the reader can carry out the step there. Add a link from an existing article when it helps that article's reader take the next step.
- After checking the facts, apply [Humanizer's original skill instructions](https://raw.githubusercontent.com/blader/humanizer/a32f24407364c74c812b43c15926d638bee1e072/SKILL.md) to each newly written article. Read the draft in full, identify repeated or padded phrasing, revise it, then read the result again. Compare it with the original search intent and draft. Keep the primary query in a natural place and verify that sources, links, numbers, product labels, and test results survived the rewrite. If the skill file is unavailable, perform the same editorial review and report that fallback honestly.

## 3. Generate one cover in the halftone poster style

- Use the approved Dictator.bot style, a mid-century screen-printed stencil poster. Build the image from bold black and white silhouettes, crisp cut edges, and large, evenly spaced halftone dots. Use a mostly black field with strong white shapes. The only optional accent is the blog's lime `#D6EC85`, used on one shape or detail.
- Choose a concrete subject from the article and show it doing something the reader can recognize. For an article about proofreading, show a hand circling one line that connects to a sound wave. For an article about splitting a recording, show a waveform cut into two separate strips. Keep the style consistent across posts and give each topic its own composition.
- Generate one wide 16:9 raster cover using the available image tool. Keep the focal point readable at thumbnail size and clear of the edges. Keep the image free of lettering, logos, watermarks, and UI mockups. Review the output for the topic, the visible dot pattern, and the palette before selecting it.

Use this prompt as a starting point and replace the bracketed text with the article's subject and action.

> Create a wide 16:9 editorial blog cover. Show [one recognizable object or action related to the reader's task]. Use a mid-century screen-printed stencil poster style with a black background, bold white silhouettes, hard cut edges, and coarse, orderly halftone dots. If an accent helps the composition, use pale lime #D6EC85 on exactly one shape. Keep the silhouette simple, leave space around the focal point, and make the scene readable at thumbnail size. Use purely graphic forms and omit lettering, logos, watermarks, and gradients.

Save the selected image as a 1280 × 720 WebP at `public/blog-images/<slug>/cover.webp`. Write a short English description of what the image shows in the Markdown front matter’s `coverAlt` field. Set `cover: /blog-images/<slug>/cover.webp` in the front matter. Eleventy generates responsive widths from that original for the index and article; social metadata keeps the original public URL. If you cannot generate a cover, keep the article as a local draft and report the blocker.

## 4. Add the post to the site

1. Pick a short, unique lowercase kebab-case slug. Its public URL will be `/blog/<slug>/`.
2. Save the Markdown and YAML front matter in `blog/<slug>/index.md`, using the [publishing contract](BLOG_ELEVENTY.md). Include `slug`, `title`, `description`, `excerpt`, `coverAlt`, `cover`, `category`, quoted `date`, `published`, and `related`. Start the body with text or a relevant H2; the shared layout generates the H1. Keep H2 text distinct for predictable table-of-contents anchors.
3. Set `published: true` only when the article and cover are ready. Drafts use `published: false` and generate no article, card, related entry, or sitemap URL. There is no automatic timed publication: the date is metadata, and the authorized release of the branch controls when the article goes live.
4. Use an existing category and the run’s calendar date in quoted `"YYYY-MM-DD"` format unless the task supplies a date. Choose two relevant published slugs for `related`. Keep the existing featured article; new posts normally use `featured: false` and omit `order`. Regular posts sort by newest date, then ascending `order` (default 0), then slug. Use `order` only to break ties deliberately. Do not edit a catalog or create an HTML placeholder.
5. Add the URL, primary query, related wording, and reader task to [`docs/SEO_KEYWORD_MAP.md`](SEO_KEYWORD_MAP.md). Eleventy’s published collection generates the index, metadata, structured data, and sitemap.

## 5. Verify and report

- Run `rtk npm run build` and `rtk git diff --check`. Review the newly created files as well as the diff.
- Verify that the new article opens at its direct URL, appears once on the blog index, and has the expected title, description, canonical URL, `BlogPosting` data, and sitemap entry. Check that the cover loads on both the index and article, that the article image has its English alt text, and that both layouts fit at a narrow width. Check heading anchors, internal links, and sources. If a browser check is unavailable, inspect the generated HTML and report the gap.
- Fix in-scope problems and rerun the affected checks. At the end, give the article title and URL path, link to the Markdown file, state the primary query and verification results, and mention any blocker or missing check. Call a locally built article ready for review. Report it as live only after a public deployment has been verified.
