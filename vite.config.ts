import { fileURLToPath, URL } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { themeBootstrapScript } from "./src/lib/theme-bootstrap.mjs"

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "dictator-theme",
      transformIndexHtml: () => [{
        tag: "script",
        injectTo: "head",
        children: themeBootstrapScript,
      }],
    },
  ],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  optimizeDeps: { include: ["@huggingface/transformers"] },
  worker: { format: "es" },
  build: {
    manifest: true,
    rollupOptions: {
      input: [
        fileURLToPath(new URL("./index.html", import.meta.url)),
        fileURLToPath(new URL("./ru/index.html", import.meta.url)),
        fileURLToPath(new URL("./studio/index.html", import.meta.url)),
        fileURLToPath(new URL("./src/blog-entry.ts", import.meta.url)),
      ],
    },
  },
})
