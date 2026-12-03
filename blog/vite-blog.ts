import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"
import MarkdownIt from "markdown-it"
import { normalizePath, type Plugin } from "vite"
import { posts } from "./catalog"

const origin = "https://dictator.bot"
const blogDirectory = fileURLToPath(new URL("./", import.meta.url))
const indexFile = resolve(blogDirectory, "index.html")
const blogDescription = "Practical guides to transcribing recordings, choosing a Whisper model, and checking what goes into your final transcript."
const siteName = "Dictator.bot"
const author = { "@type": "Organization", name: siteName, url: `${origin}/` }
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" })
const markdown = new MarkdownIt()
const postUrl = (slug: string) => `/blog/${slug}/`
const postFile = (slug: string) => resolve(blogDirectory, slug, "index.html")
const coverUrl = (slug: string) => `/blog-images/${slug}/cover.webp`
const escape = markdown.utils.escapeHtml

type Post = (typeof posts)[number]

export const blogInputs = [indexFile, ...posts.map((post) => postFile(post.slug))]

const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>'

function cover(post: Post, className: string, alt: string, prioritize: boolean) {
  const loading = prioritize ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'
  return `<img class="${className}" src="${coverUrl(post.slug)}" width="1280" height="720" alt="${escape(alt)}" ${loading} />`
}

function documentHtml({ path, title, description, body, data, post }: {
  path: string
  title: string
  description: string
  body: string
  data: object
  post?: Post
}) {
  const url = origin + path
  return `<!doctype html>
<html lang="en" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escape(title)} | ${siteName}</title>
    <meta name="description" content="${escape(description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="${post ? "article" : "website"}" />
    <meta property="og:site_name" content="${siteName}" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:url" content="${url}" />
    ${post ? `<meta property="article:published_time" content="${post.date}" />
    <meta property="og:image" content="${origin + coverUrl(post.slug)}" />
    <meta property="og:image:alt" content="${escape(post.coverAlt)}" />` : ""}
    <meta name="theme-color" content="#141414" />
    <link rel="icon" type="image/svg+xml" href="/assets/icon.svg" />
    <link rel="stylesheet" href="/src/theme.css" />
    <link rel="stylesheet" href="/src/brand.css" />
    <link rel="stylesheet" href="/src/landing.css" />
    <link rel="stylesheet" href="/src/blog.css" />
    <script type="application/ld+json">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script>
  </head>
  <body class="blog-page">
    <div class="site-home">
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header">
        <div class="site-container header-inner">
          <a class="brand site-brand" href="/" aria-label="Dictator home">
            <span class="brand-mark" aria-hidden="true"></span><span>dictator</span>
          </a>
          <nav class="site-nav" aria-label="Main navigation">
            <a href="/blog/"${post ? "" : ' aria-current="page"'}>Blog</a>
            <a class="studio-link" href="/studio/">Open Studio ${arrow}</a>
          </nav>
        </div>
      </header>
      ${body}
      <footer class="site-footer">
        <div class="site-container blog-footer">
          <small>© 2026 Dictator.bot</small>
          <nav aria-label="Footer"><a href="https://github.com/rusakoff/dictator">GitHub</a><a href="/LICENSE.txt" rel="license">MIT License</a><button type="button" data-analytics-settings>Analytics settings</button></nav>
        </div>
      </footer>
    </div>
    <script type="module" src="/src/analytics.ts"></script>
  </body>
</html>`
}

function card(post: Post, featured = false) {
  return `<article class="blog-card${featured ? " blog-card--featured" : ""}">
    ${cover(post, "blog-card-cover", "", featured)}
    <div class="blog-card-content">
      <p class="blog-category">${post.category}</p>
      <h2><a href="${postUrl(post.slug)}">${escape(post.title)}</a></h2>
      <p class="blog-card-summary">${escape(post.excerpt)}</p>
      <div class="blog-card-foot"><time datetime="${post.date}">${dateFormat.format(new Date(post.date))}</time>${arrow}</div>
    </div>
  </article>`
}

function renderIndex() {
  const [featured, ...rest] = posts
  const body = `<main id="main" class="site-container blog-index">
    <div class="blog-index-heading">
      <h1>Dictator Blog</h1>
      <p>${blogDescription}</p>
    </div>
    ${card(featured, true)}
    <div class="blog-grid">${rest.map((post) => card(post)).join("")}</div>
  </main>`

  return documentHtml({
    path: "/blog/",
    title: "Blog",
    description: blogDescription,
    body,
    data: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Dictator Blog",
      url: `${origin}/blog/`,
      description: blogDescription,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: posts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: post.title,
          url: origin + postUrl(post.slug),
        })),
      },
    },
  })
}

function renderArticle(post: Post) {
  const path = postUrl(post.slug)
  const url = origin + path
  const tokens = markdown.parse(readFileSync(resolve(blogDirectory, post.slug, "index.md"), "utf8"), {})
  const headings = tokens.flatMap((token, index) => {
    if (token.type !== "heading_open" || token.tag !== "h2") return []
    const text = tokens[index + 1].content
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    token.attrSet("id", id)
    return [{ id, text }]
  })
  const prose = markdown.renderer.render(tokens, markdown.options, {})
  const related = post.related.map((slug) => {
    const target = posts.find((entry) => entry.slug === slug)
    if (!target) throw new Error(`Unknown related article: ${slug}`)
    return `<li><a href="${postUrl(slug)}">${escape(target.title)} ${arrow}</a></li>`
  }).join("")

  const body = `<main id="main" class="site-container blog-article">
    <nav class="blog-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/blog/">Blog</a></nav>
    <article>
      <header class="blog-article-heading">
        <p class="blog-category">${post.category}</p>
        <h1>${escape(post.title)}</h1>
        <p class="blog-article-intro">${escape(post.excerpt)}</p>
        <p class="blog-byline">${siteName} · <time datetime="${post.date}">${dateFormat.format(new Date(post.date))}</time></p>
      </header>
      <div class="blog-article-layout">
        ${cover(post, "blog-article-cover", post.coverAlt, true)}
        <aside>
          <nav class="blog-toc" aria-label="In this article">
            <p>In this article</p>
            <ul>${headings.map(({ id, text }) => `<li><a href="#${id}">${escape(text)}</a></li>`).join("")}</ul>
          </nav>
        </aside>
        <div class="blog-prose">${prose}</div>
      </div>
    </article>
    <section class="blog-related" aria-labelledby="related-title">
      <h2 id="related-title">Keep reading</h2>
      <ul>${related}</ul>
    </section>
  </main>`

  return documentHtml({
    path,
    title: post.title,
    description: post.description,
    body,
    post,
    data: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          url,
          mainEntityOfPage: url,
          datePublished: post.date,
          inLanguage: "en",
          image: origin + coverUrl(post.slug),
          author,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [["Home", "/"], ["Blog", "/blog/"], [post.title, path]].map(([name, item], index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item: origin + item,
          })),
        },
      ],
    },
  })
}

export function blogPages(): Plugin {
  return {
    name: "dictator-blog",
    transformIndexHtml: {
      order: "pre",
      handler(html, { filename }) {
        const path = normalizePath(filename)
        if (path === normalizePath(indexFile)) return renderIndex()
        const post = posts.find((entry) => normalizePath(postFile(entry.slug)) === path)
        return post ? renderArticle(post) : html
      },
    },
    handleHotUpdate({ file, server }) {
      if (normalizePath(file).startsWith(normalizePath(blogDirectory)) && file.endsWith(".md")) {
        server.ws.send({ type: "full-reload" })
        return []
      }
    },
    generateBundle() {
      const routes = ["/", "/blog/", ...posts.map(({ slug }) => postUrl(slug))]
      const urls = routes.map((path) => `  <url><loc>${origin + path}</loc></url>`).join("\n")
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}
