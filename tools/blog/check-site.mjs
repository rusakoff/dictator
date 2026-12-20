import assert from "node:assert/strict"
import { readFile, readdir, stat } from "node:fs/promises"
import { resolve } from "node:path"
import { parser } from "posthtml-parser"

const root = resolve("dist")
const origin = "https://dictator.bot"
async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  return (await Promise.all(entries.map((entry) => entry.isDirectory() ? files(`${dir}/${entry.name}`) : `${dir}/${entry.name}`))).flat()
}
function flatten(tree) {
  return tree.flatMap((node) => typeof node === "string" ? [] : [node, ...flatten(node.content || [])])
}
const text = (node) => (node?.content || []).map((part) => typeof part === "string" ? part : text(part)).join("")
async function pngSize(file) {
  const buffer = await readFile(file)
  assert.equal(buffer.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `PNG signature in ${file}`)
  return [buffer.readUInt32BE(16), buffer.readUInt32BE(20)]
}
const all = await files(root)
const pages = new Map()
const homeAlternates = new Map()
for (const file of all.filter((file) => file.endsWith(".html"))) {
  const path = file.slice(root.length).replace(/index\.html$/, "")
  const nodes = flatten(parser(await readFile(file, "utf8")))
  pages.set(path, { nodes, ids: new Set(nodes.map((node) => node.attrs?.id).filter(Boolean)) })
}
const routes = [...pages.keys()].filter((path) => path.startsWith("/blog/"))
assert(routes.length > 1, "Blog index and articles must be built")
assert(pages.has("/") && pages.has("/ru/") && pages.has("/studio/"), "Vite pages must survive the blog build")
const indexRoutes = routes.filter((path) => path === "/blog/" || /^\/blog\/page\/\d+\/$/.test(path))
const articleRoutes = routes.filter((path) => !indexRoutes.includes(path))
const sitemaps = all.filter((file) => file.endsWith("sitemap.xml"))
assert.deepEqual(sitemaps, [`${root}/sitemap.xml`], "Exactly one sitemap")
const sitemap = await readFile(sitemaps[0], "utf8")
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
assert.deepEqual([...locations].sort(), ["/", "/ru/", ...routes].map((path) => origin + path).sort(), "Sitemap must contain every published route once and omit Studio")
assert.equal(await readFile(`${root}/robots.txt`, "utf8"), "User-agent: *\nAllow: /\nSitemap: https://dictator.bot/sitemap.xml\n")

let links = 0
const images = new Set()
const titles = new Set()
const descriptions = new Set()
const articleLinks = new Map()
async function checkUrl(value, path, checkFragment = true) {
  if (!value || /^(mailto:|tel:|data:|blob:)/.test(value)) return
  const url = new URL(value, origin + path)
  if (url.origin !== origin) return
  const target = resolve(root, `.${decodeURIComponent(url.pathname)}`)
  assert(target.startsWith(root + "/") || target === root, `Invalid asset path ${value}`)
  const file = (await stat(target).catch(() => null))?.isDirectory() ? `${target}/index.html` : target
  assert((await stat(file).catch(() => null))?.isFile(), `Missing target ${value} on ${path}`)
  if (checkFragment && url.hash && pages.has(url.pathname)) {
    assert(pages.get(url.pathname).ids.has(decodeURIComponent(url.hash.slice(1))), `Missing anchor ${value} on ${path}`)
  }
  links++
}
for (const [path, { nodes }] of pages) {
  const select = (tag, key, value) => nodes.filter((node) => node.tag === tag && (!key || node.attrs?.[key] === value))
  const meta = (key) => select("meta", "property", key)[0]?.attrs?.content
  const canonical = select("link", "rel", "canonical")
  if (path === "/studio/") {
    assert.equal(select("meta", "name", "robots")[0]?.attrs.content, "noindex,follow")
  } else {
    assert.equal(canonical.length, 1, `One canonical on ${path}`)
    assert.equal(canonical[0].attrs.href, origin + path, `Self canonical on ${path}`)
  }
  assert(text(select("title")[0]), `Title on ${path}`)
  assert(select("meta", "name", "description")[0]?.attrs.content, `Description on ${path}`)
  for (const node of nodes) {
    for (const key of ["href", "src"]) await checkUrl(node.attrs?.[key], path)
    if (node.attrs?.srcset) for (const candidate of node.attrs.srcset.split(",")) {
      const [url] = candidate.trim().split(/\s+/)
      await checkUrl(url, path)
      images.add(url)
    }
  }
  if (path === "/studio/") continue
  const title = text(select("title")[0]).trim()
  const description = select("meta", "name", "description")[0].attrs.content.trim()
  assert(title && !titles.has(title), `Missing or duplicate title on ${path}`)
  assert(description && !descriptions.has(description), `Missing or duplicate description on ${path}`)
  titles.add(title)
  descriptions.add(description)
  assert.equal(select("h1").length, 1, `One static H1 on ${path}`)
  for (const tag of select("meta")) {
    if (/^(robots|googlebot|yandex)$/i.test(tag.attrs?.name)) {
      assert.doesNotMatch(tag.attrs.content, /\b(noindex|none|nosnippet)\b/i, `Restricted search visibility on ${path}`)
    }
  }
  const targets = new Set()
  for (const link of select("a")) {
    if (!link.attrs?.href) continue
    const target = new URL(link.attrs.href, origin + path)
    if (target.origin === origin && target.pathname.startsWith("/blog/") && target.pathname !== "/blog/" && target.pathname !== path) {
      targets.add(target.pathname)
    }
  }
  articleLinks.set(path, targets)
  assert.equal(meta("og:url"), origin + path)
  assert(meta("og:title") && meta("og:description"), `Open Graph on ${path}`)
  const schemaNodes = select("script", "type", "application/ld+json")
  assert.equal(schemaNodes.length, 1)
  const schema = JSON.parse(text(schemaNodes[0]))
  if (path === "/" || path === "/ru/") {
    const website = schema["@graph"].find((item) => item["@type"] === "WebSite")
    const app = schema["@graph"].find((item) => item["@type"] === "WebApplication")
    const faq = schema["@graph"].find((item) => item["@type"] === "FAQPage")
    assert(website && app && faq, `WebSite, WebApplication and FAQPage schema on ${path}`)
    assert.equal(website["@id"], origin + "/#website")
    assert.equal(website.url, origin + "/")
    assert.equal(website.name, meta("og:site_name"))
    assert.equal(app.url, origin + path)
    assert.equal(app.isPartOf["@id"], website["@id"])
    assert.equal(meta("og:image"), origin + (path === "/" ? "/og-home.png" : "/og-home-ru.png"))
    assert.equal(meta("og:image:width"), "1200")
    assert.equal(meta("og:image:height"), "630")
    const twitterImage = select("meta", "name", "twitter:image")[0]?.attrs?.content
    assert(twitterImage, `twitter:image on ${path}`)
    await checkUrl(meta("og:image"), path)
    await checkUrl(twitterImage, path)
    assert.deepEqual(await pngSize(resolve(root, `.${new URL(meta("og:image")).pathname}`)), [1200, 630], `OG image dimensions on ${path}`)
    await checkUrl(app.license, path)
    const visibleFaq = nodes.filter((node) => node.tag === "details").map((item) => {
      const children = flatten(item.content || [])
      const summary = children.find((child) => child.tag === "summary")
      const answer = children.find((child) => child.tag === "p")
      return { name: text(summary).trim(), text: text(answer).trim() }
    })
    const schemaFaq = faq.mainEntity.map((item) => ({ name: item.name, text: item.acceptedAnswer?.text }))
    assert(visibleFaq.length > 0, `Visible FAQ on ${path}`)
    assert.deepEqual(visibleFaq, schemaFaq, `FAQ schema must match visible questions and answers on ${path}`)
    const alternate = Object.fromEntries(select("link", "rel", "alternate").map((node) => [node.attrs.hreflang, node.attrs.href]))
    assert.deepEqual(Object.keys(alternate).sort(), ["en", "ru", "x-default"], `hreflang set on ${path}`)
    assert.equal(alternate[path === "/" ? "en" : "ru"], origin + path, `Self hreflang on ${path}`)
    assert.equal(alternate["x-default"], origin + "/")
    homeAlternates.set(path, alternate)
    continue
  }
  if (indexRoutes.includes(path)) {
    assert.equal(schema["@type"], "CollectionPage")
    const cards = nodes.filter((node) => node.tag === "article" && node.attrs?.class?.split(" ").includes("blog-card"))
    assert(cards.length > 0 && cards.length <= 9, "Each index page must contain up to nine cards")
    assert.equal(cards.filter((node) => node.attrs.class.includes("blog-card--featured")).length, 1)
    assert.equal(select("img").length, cards.length, "Every card has a cover")
    const listed = schema.mainEntity.itemListElement.map((item) => item.url)
    assert.equal(listed.length, cards.length)
    continue
  }
  const posting = schema["@graph"].find((item) => item["@type"] === "BlogPosting")
  const breadcrumb = schema["@graph"].find((item) => item["@type"] === "BreadcrumbList")
  assert.equal(posting.url, origin + path)
  assert.equal(posting.mainEntityOfPage, origin + path)
  assert.equal(meta("og:type"), "article")
  assert.equal(meta("article:published_time"), posting.datePublished)
  assert.equal(posting.image, meta("og:image"))
  assert.equal(breadcrumb.itemListElement.at(-1).item, origin + path)
  await checkUrl(posting.image, path)
  const cover = select("img", "class", "blog-article-cover")[0]
  assert.equal(cover?.attrs.alt, meta("og:image:alt"))
  assert(cover?.attrs.alt && cover.attrs.srcset && cover.attrs.sizes, `Responsive accessible cover on ${path}`)
  assert(cover.attrs.srcset.split(",").length >= 3, `Cover widths on ${path}`)
}
assert.equal(homeAlternates.get("/").ru, origin + "/ru/", "Home page must reference the Russian hreflang")
assert.equal(homeAlternates.get("/ru/").en, origin + "/", "Russian page must reference the English hreflang")
await checkUrl("/sample-note.wav", "/")

// A pair of articles can point to each other but still rely on the index for discovery.
const depth = new Map([["/", 0]])
for (const [path, distance] of depth) {
  for (const target of articleLinks.get(path) || []) {
    if (!depth.has(target)) depth.set(target, distance + 1)
  }
}
const viaIndex = articleRoutes.filter((route) => !depth.has(route))
if (viaIndex.length) console.warn("Articles requiring the blog index:", viaIndex.join(", "))
console.log(`Checked ${pages.size} HTML routes (${articleRoutes.length} published articles), ${locations.length} sitemap URLs, ${images.size} image variants and ${links} local links/assets/anchors.`)
console.log(`Article paths from home excluding the blog index: ${viaIndex.length} unreachable, maximum reachable depth ${Math.max(...depth.values())}.`)
