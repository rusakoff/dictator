export const themeStorageKey = "dictator-bot-theme"
export const themeColors = { dark: "#151515", light: "#efefef" }

export const themeBootstrapScript = `(() => {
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
})();`
