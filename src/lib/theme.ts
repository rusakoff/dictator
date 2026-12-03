export type Theme = "dark" | "light"

export const themeStorageKey = "dictator-bot-theme"
export const themeColors = { dark: "#151515", light: "#efefef" }

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark"
}

export function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] })
  return () => observer.disconnect()
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[theme])
  try { localStorage.setItem(themeStorageKey, theme) }
  catch { /* The theme is still applied to the current page. */ }
}
