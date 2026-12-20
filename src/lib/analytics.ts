const configuredId: string | undefined = import.meta.env.VITE_GA_MEASUREMENT_ID
const measurementId = configuredId?.trim()
export const analyticsAvailable = import.meta.env.PROD && /^G-[A-Z0-9]+$/.test(measurementId ?? "")

export const analyticsPreferenceKey = "dictator-bot-analytics"
export type AnalyticsChoice = "allowed" | "declined"
type AnalyticsEvent =
  | "recording_started"
  | "audio_file_added"
  | "transcription_started"
  | "transcription_completed"
  | "transcription_failed"
  | "model_selected"
  | "preload_clicked"
  | "sample_clicked"
export type AnalyticsParams = Record<string, string | number | boolean>
declare global {
  interface Window {
    dataLayer?: IArguments[]
    [key: `ga-disable-${string}`]: boolean | undefined
  }
}

let tagQueued = false
let choice: AnalyticsChoice | null = null

export function readAnalyticsChoice(): AnalyticsChoice | null {
  try {
    const saved = localStorage.getItem(analyticsPreferenceKey)
    if (saved === "allowed" || saved === "declined") return saved
  } catch { /* Analytics remains optional when storage is blocked. */ }
  return null
}

function gtag(..._command: unknown[]) {
  const dataLayer = (window.dataLayer ??= [])
  dataLayer.push(arguments)
}

export function applyAnalyticsChoice(next: AnalyticsChoice | null) {
  choice = next
  if (!analyticsAvailable || !measurementId) return

  window[`ga-disable-${measurementId}`] = choice !== "allowed"
  if (choice !== "allowed" || tagQueued) return
  tagQueued = true

  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  })
  gtag("consent", "update", { analytics_storage: "granted" })
  gtag("js", new Date())
  // Recognize tagged ChatGPT visits without forwarding free-form URL parameters.
  const fromChatGPT = new URLSearchParams(location.search).get("utm_source") === "chatgpt.com"
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    ...(fromChatGPT ? { campaign_source: "chatgpt.com", campaign_medium: "referral" } : {}),
  })

  const tag = document.createElement("script")
  tag.async = true
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.append(tag)

  if (location.pathname === "/studio/" && document.referrer) {
    const referrer = new URL(document.referrer)
    if (referrer.origin === location.origin && /^\/blog\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/.test(referrer.pathname)) {
      gtag("event", "studio_opened_from_blog", { article_path: referrer.pathname })
    }
  }
}

export function trackAnalytics(event: AnalyticsEvent, params?: AnalyticsParams) {
  if (choice === "allowed" && tagQueued) gtag("event", event, params)
}
