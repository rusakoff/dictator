import Eleventy from "@11ty/eleventy"
import { createServer } from "vite"
import { readFile } from "node:fs/promises"
import { resolve, extname } from "node:path"

process.env.BLOG_DEV = "1"
let server
const eleventy = new Eleventy("blog", ".blog-dev", {
  configPath: "eleventy.config.mjs",
  config: (config) => config.on("eleventy.after", () => server?.ws.send({ type: "full-reload" })),
})
server = await createServer({
  server: {
    host: "127.0.0.1", port: Number(process.env.PORT || 5173), strictPort: true,
    watch: { ignored: ["**/.blog-dev/**"] },
  },
  plugins: [{
    name: "eleventy-blog-dev",
    configureServer(vite) {
      vite.middlewares.use(async (req, res, next) => {
        const path = new URL(req.url, "http://localhost").pathname
        if (!path.startsWith("/blog/") && !path.startsWith("/blog-images/generated/") && path !== "/sitemap.xml") return next()
        try {
          const file = resolve(".blog-dev", `.${decodeURIComponent(path)}${path.endsWith("/") ? "index.html" : ""}`)
          if (!file.startsWith(resolve(".blog-dev") + "/")) return next()
          const body = await readFile(file)
          res.setHeader("Content-Type", extname(file) === ".webp" ? "image/webp" : extname(file) === ".xml" ? "application/xml" : "text/html")
          res.end(extname(file) === ".html" ? await vite.transformIndexHtml(path, body.toString()) : body)
        } catch (error) {
          if (error.code === "ENOENT") { res.statusCode = 404; res.end("Not found"); return }
          next(error)
        }
      })
    },
  }],
})
await eleventy.init()
await eleventy.watch()
await server.listen()
server.printUrls()
async function stop() {
  await eleventy.stopWatch()
  await server.close()
  process.exit()
}
process.on("SIGINT", stop)
process.on("SIGTERM", stop)
