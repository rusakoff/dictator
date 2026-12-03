import { fileURLToPath, URL } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { blogInputs, blogPages } from "./blog/vite-blog"

export default defineConfig({
  plugins: [react(), tailwindcss(), blogPages()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  optimizeDeps: { include: ["@huggingface/transformers"] },
  worker: { format: "es" },
  build: {
    rollupOptions: {
      input: [
        fileURLToPath(new URL("./index.html", import.meta.url)),
        fileURLToPath(new URL("./studio/index.html", import.meta.url)),
        ...blogInputs,
      ],
    },
  },
})
