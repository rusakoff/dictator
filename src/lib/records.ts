import type { ModelId } from "./models"
import { t } from "./i18n"

export type VoiceRecord = {
  id: string
  chatId?: string
  title: string
  date: number
  text: string
  language?: string
  model?: ModelId
  seconds?: number
  processingMs?: number
  edits?: Partial<Record<"note" | "tasks" | "post", string>>
}

type ChatItem = Pick<VoiceRecord, "chatId" | "title" | "date"> & { text?: string }
export type ChatSummary = { id: string; title: string; updated: number }

const STORAGE_KEY = "dictator-bot-records"
const LEGACY_CHAT = "previous-transcripts"

export function chatFor(record: Pick<VoiceRecord, "chatId">) {
  return record.chatId ?? LEGACY_CHAT
}

export function summarizeChats(items: ChatItem[]): ChatSummary[] {
  const chats = new Map<string, ChatSummary>()
  for (const item of [...items].sort((a, b) => a.date - b.date)) {
    const id = chatFor(item)
    const chat = chats.get(id)
    if (chat) {
      chat.updated = item.date
    } else {
      const label = id === LEGACY_CHAT ? t.records.previousTranscripts : item.text?.trim().replace(/\s+/g, " ") || item.title
      const title = Array.from(label).length > 46 ? Array.from(label).slice(0, 45).join("").trimEnd() + "…" : label
      chats.set(id, { id, title, updated: item.date })
    }
  }
  return [...chats.values()].sort((a, b) => b.updated - a.updated)
}

export function readRecords(): VoiceRecord[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")
    if (!Array.isArray(value)) return []
    return value.filter((row): row is VoiceRecord => row && typeof row.id === "string" &&
      typeof row.text === "string" && typeof row.title === "string" && typeof row.date === "number")
  } catch {
    return []
  }
}

export function persistRecords(records: VoiceRecord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
}
