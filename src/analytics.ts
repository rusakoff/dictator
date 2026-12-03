import "./analytics.css"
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
  panel.setAttribute("aria-label", "Analytics settings")
  panel.innerHTML = `
    <h2>Privacy &amp; analytics</h2>
    <p>With your permission, Google Analytics uses cookies to count visits and see which features people use. Audio and transcripts stay on your device.</p>
    <a href="https://policies.google.com/technologies/partner-sites">How Google uses this data</a>
    <div class="analytics-actions">
      <button type="button" value="declined">Decline</button>
      <button type="button" value="allowed">Allow analytics</button>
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
