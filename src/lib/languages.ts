import { getLocale, t } from "./i18n"

export const speechLanguages = {
  auto: "Auto-detect",
  en: "English",
  ru: "Russian",
  uk: "Ukrainian",
  es: "Spanish",
  fr: "French",
  de: "German",
  pt: "Portuguese",
  it: "Italian",
  zh: "Chinese",
  ja: "Japanese",
  ar: "Arabic",
  hi: "Hindi",
} as const

export type SpeechLanguage = keyof typeof speechLanguages

export function isSpeechLanguage(value: unknown): value is SpeechLanguage {
  return typeof value === "string" && Object.hasOwn(speechLanguages, value)
}

const languageNames = typeof Intl.DisplayNames === "function" ? new Intl.DisplayNames(getLocale(), { type: "language", fallback: "none" }) : undefined

export function speechLanguageLabel(code: SpeechLanguage) {
  if (code === "auto") return t.languages.auto
  return languageNames?.of(code) ?? speechLanguages[code]
}

export function speechLanguageName(code: string | undefined) {
  if (!code || !/^[a-z]{2,3}$/.test(code)) return undefined
  return isSpeechLanguage(code) ? speechLanguageLabel(code) : languageNames?.of(code)
}
