import { readFileSync, existsSync } from "node:fs"
import { rm } from "node:fs/promises"
import { resolve } from "node:path"
import Image from "@11ty/eleventy-img"
import MarkdownIt from "markdown-it"
import { themeBootstrapScript } from "./src/lib/theme-bootstrap.mjs"

const origin = "https://dictator.bot"
const name = "Dictator.bot"
const author = { "@type": "Organization", name, url: `${origin}/` }
const isoDate = (date) => new Date(date).toISOString().slice(0, 10)
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>'
const dev = process.env.BLOG_DEV === "1"
const output = dev ? ".blog-dev" : "dist"

export default function (config) {
  // Vite empties dist once, then Eleventy owns only blog/, generated covers, sitemap.xml.
  config.on("eleventy.before", async () => {
    await rm(resolve(output, "blog"), { recursive: true, force: true })
    await rm(resolve(output, "sitemap.xml"), { force: true })
  })
  config.setNunjucksEnvironmentOptions({ autoescape: true })
  config.addGlobalData("site", { origin, name, arrow })
  config.addGlobalData("themeScript", dev ? "" : `<script>${themeBootstrapScript}</script>`)
  config.addGlobalData("blogAssets", () => {
    if (dev) return '<link rel="icon" type="image/svg+xml" href="/assets/icon.svg" /><script type="module" src="/src/blog-entry.ts"></script>'
    const manifest = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"))
    const entry = manifest["src/blog-entry.ts"]
    if (!entry) throw new Error("Build Vite assets before Eleventy: npm run build")
    const visited = new Set()
    const css = new Set()
    function collect(key) {
      if (visited.has(key)) return
      visited.add(key)
      for (const dependency of manifest[key].imports || []) collect(dependency)
      for (const path of manifest[key].css || []) css.add(path)
    }
    collect("src/blog-entry.ts")
    return `<link rel="icon" type="image/svg+xml" href="/${manifest["assets/icon.svg"].file}" />\n` + [...css].map((path) => `<link rel="stylesheet" href="/${path}" />`).join("\n")
      + `\n<script type="module" src="/${entry.file}"></script>`
  })

  const markdown = new MarkdownIt()
  markdown.core.ruler.push("blog-heading-anchors", (state) => {
    const used = new Map()
    for (let i = 0; i < state.tokens.length; i++) {
      const token = state.tokens[i]
      if (token.type !== "heading_open" || token.tag !== "h2") continue
      const text = state.tokens[i + 1].content
      const base = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section"
      const count = (used.get(base) || 0) + 1
      used.set(base, count)
      token.attrSet("id", count === 1 ? base : `${base}-${count}`)
    }
  })
  config.setLibrary("md", markdown)
  config.addFilter("toc", (html) => [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)]
    .map(([, id, text]) => `<li><a href="#${id}">${text.replace(/<[^>]*>/g, "")}</a></li>`).join(""))
  config.addFilter("isoDate", isoDate)
  config.addFilter("longDate", (date) => new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date)))
  config.addFilter("json", (value) => JSON.stringify(value).replaceAll("<", "\\u003c"))
  config.addFilter("relatedPosts", (posts, slugs) => slugs.map((slug) => posts.find((post) => post.data.slug === slug)))
  config.addFilter("schema", (posts, path, title, description, slug) => {
    const url = origin + path
    if (!slug) return {
      "@context": "https://schema.org", "@type": "CollectionPage", name: "Dictator Blog", url, description,
      mainEntity: { "@type": "ItemList", itemListElement: posts.map((post, index) => ({
        "@type": "ListItem", position: index + 1, name: post.data.title, url: origin + post.url,
      })) },
    }
    const post = posts.find((post) => post.data.slug === slug).data
    return { "@context": "https://schema.org", "@graph": [
      { "@type": "BlogPosting", headline: title, description, url, mainEntityOfPage: url,
        datePublished: isoDate(post.date), inLanguage: "en", image: origin + post.cover, author },
      { "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ["Blog", "/blog/"], [title, path]].map(([name, item], index) => ({
        "@type": "ListItem", position: index + 1, name, item: origin + item,
      })) },
    ] }
  })

  config.addCollection("posts", (api) => {
    const posts = api.getFilteredByGlob("./blog/*/index.md").filter((post) => post.data.published === true)
    const slugs = new Set()
    for (const { data, inputPath } of posts) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug) || !inputPath.endsWith(`/${data.slug}/index.md`)) {
        throw new Error(`Slug must match the article directory: ${inputPath}`)
      }
      if (slugs.has(data.slug)) throw new Error(`Duplicate slug: ${data.slug}`)
      slugs.add(data.slug)
      for (const key of ["title", "description", "excerpt", "coverAlt", "category", "date", "cover"]) {
        if (typeof data[key] !== "string" || !data[key].trim()) throw new Error(`Missing ${key}: ${inputPath}`)
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date) || isoDate(data.date) !== data.date) throw new Error(`Invalid date: ${inputPath}`)
      if (data.cover !== `/blog-images/${data.slug}/cover.webp` || !existsSync(`public${data.cover}`)) throw new Error(`Missing original cover: ${inputPath}`)
      if (!Array.isArray(data.related) || data.related.some((slug) => slug === data.slug)) throw new Error(`Invalid related articles: ${inputPath}`)
    }
    if (posts.filter((post) => post.data.featured === true).length > 1) throw new Error("Only one article may be featured")
    for (const post of posts) for (const slug of post.data.related) {
      if (!slugs.has(slug)) throw new Error(`Unknown or unpublished related article: ${slug}`)
    }
    return posts.sort((a, b) => Number(b.data.featured === true) - Number(a.data.featured === true)
      || b.data.date.localeCompare(a.data.date)
      || (a.data.order || 0) - (b.data.order || 0)
      || a.data.slug.localeCompare(b.data.slug))
  })

  config.addNunjucksAsyncShortcode("coverImage", async (post, className, alt, priority) => {
    const metadata = await Image(`public${post.cover}`, {
      widths: [320, 640, 960, 1280], formats: ["webp"],
      outputDir: resolve(output, "blog-images/generated"), urlPath: "/blog-images/generated/",
    })
    const sizes = className === "blog-article-cover"
      ? "(max-width: 700px) calc(100vw - 36px), (max-width: 960px) 72vw, 720px"
      : "(max-width: 520px) calc(100vw - 36px), (max-width: 735px) calc(48vw - 18px), (max-width: 960px) calc(48vw - 28px), (max-width: 1208px) calc(48vw - 44px), 534px"
    // Featured cards become full width below 700px, regular cards below 520px.
    const featuredSizes = "(max-width: 500px) calc(100vw - 72px), (max-width: 700px) calc(92.8vw - 36px), (max-width: 1208px) 45vw, 540px"
    return Image.generateHTML(metadata, {
      class: className, alt, sizes: className === "blog-card-cover" && priority ? featuredSizes : sizes,
      loading: priority ? "eager" : "lazy", decoding: "async", ...(priority ? { fetchpriority: "high" } : {}),
    })
  })
  config.addWatchTarget("public/blog-images/")
  config.addWatchTarget("src/lib/theme-bootstrap.mjs")
  return { dir: { input: "blog", includes: "_includes", output }, templateFormats: ["md", "njk"], markdownTemplateEngine: false }
}
