import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { I18nProvider } from "@heroui/react"
import "./index.css"
import App from "./App"
import { getLocale, t } from "./lib/i18n"
import { currentTheme, setTheme, subscribeToTheme } from "./lib/theme"

const site = document.getElementById("site-home")
const composerSlot = document.getElementById("home-composer")
const home = site && composerSlot ? { site, composerSlot } : undefined
const locale = getLocale()

function setupThemeToggle() {
  const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]")
  if (!button) return
  const sync = () => {
    const label = currentTheme() === "dark" ? t.theme.toLight : t.theme.toDark
    button.setAttribute("aria-label", label)
    button.title = label
  }
  button.addEventListener("click", () => setTheme(currentTheme() === "dark" ? "light" : "dark"))
  subscribeToTheme(sync)
  sync()
}

setupThemeToggle()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nProvider locale={locale === "ru" ? "ru-RU" : "en-US"}><App home={home} /></I18nProvider>
  </StrictMode>,
)
