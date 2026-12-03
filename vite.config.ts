import { fileURLToPath, URL } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { blogInputs, blogPages } from "./blog/vite-blog"
import { themeColors, themeStorageKey } from "./src/lib/theme"

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    blogPages(),
    {
      name: "dictator-theme",
      transformIndexHtml: () => [{
        tag: "script",
        injectTo: "head",
        children: `(() => {
  const key = ${JSON.stringify(themeStorageKey)};
  const colors = ${JSON.stringify(themeColors)};
  function restoreTheme() {
    let theme;
    try { theme = localStorage.getItem(key) === "light" ? "light" : "dark"; }
    catch { return; }
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = colors[theme];
  }
  restoreTheme();
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) restoreTheme();
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) restoreTheme();
  });
})();`,
      }],
    },
  ],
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
