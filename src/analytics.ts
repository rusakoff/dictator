import "./analytics.css"
import { t } from "./lib/i18n"
import {
  analyticsAvailable,
  analyticsPreferenceKey,
  applyAnalyticsChoice,
  readAnalyticsChoice,
  type AnalyticsChoice,
} from "./lib/analytics"

if (analyticsAvailable) {
  const panel = document.createElement("section")
  panel.className = "analytics-panel"
  panel.setAttribute("aria-label", t.analytics.label)
  panel.innerHTML = `
    <h2>${t.analytics.title}</h2>
    <p>${t.analytics.body}</p>
    <a href="https://policies.google.com/technologies/partner-sites">${t.analytics.more}</a>
    <div class="analytics-actions">
      <button type="button" value="declined">${t.analytics.decline}</button>
      <button type="button" value="allowed">${t.analytics.allow}</button>
    </div>
  `

  let choice = readAnalyticsChoice()
  let openedFrom: HTMLButtonElement | null = null
  panel.hidden = choice !== null
  document.body.append(panel)
  document.documentElement.dataset.analytics = ""
  applyAnalyticsChoice(choice)

  document.addEventListener("click", (event) => {
    const trigger = (event.target as Element | null)?.closest<HTMLButtonElement>("button[data-analytics-settings]")
    if (!trigger) return
    openedFrom = trigger
    panel.hidden = false
    panel.querySelector("button")?.focus()
  }, { capture: true })

  panel.addEventListener("click", (event) => {
    const button = (event.target as Element | null)?.closest<HTMLButtonElement>("button")
    if (button?.value !== "allowed" && button?.value !== "declined") return
    choice = button.value as AnalyticsChoice
    try { localStorage.setItem(analyticsPreferenceKey, choice) }
    catch { /* The choice still applies on this page. */ }
    applyAnalyticsChoice(choice)
    panel.hidden = true
    openedFrom?.focus()
    openedFrom = null
  })

  panel.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !openedFrom) return
    panel.hidden = true
    openedFrom.focus()
    openedFrom = null
  })

  window.addEventListener("storage", (event) => {
    if (event.key !== analyticsPreferenceKey && event.key !== null) return
    choice = readAnalyticsChoice()
    applyAnalyticsChoice(choice)
    panel.hidden = choice !== null
  })
}
