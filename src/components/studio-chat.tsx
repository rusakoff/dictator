import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { Button, Modal } from "@heroui/react"
import { AudioLines, Cpu, Mic } from "lucide-react"
import { ChatTurn, type Attempt, type Turn } from "@/components/chat-turn"
import type { AudioClip } from "@/components/chat-composer"
import { DeskShell } from "@/components/desk-shell"
import { t } from "@/lib/i18n"
import type { ModelId } from "@/lib/models"
import type { ChatSummary, VoiceRecord } from "@/lib/records"

export type StudioLaunch = { bounds?: DOMRect; restoreFocus: boolean } | null

type Props = {
  chats: ChatSummary[]
  chatId: string
  turns: Turn[]
  replay: Record<string, Blob>
  busy: boolean
  navigationDisabled: boolean
  composer: ReactNode
  launch: { current: StudioLaunch }
  onNewChat: () => void
  onOpenChat: (id: string) => void
  onCompare: (clip: AudioClip, model: ModelId) => void
  onRetry: (attempt: Attempt) => void
  onDismiss: (id: string) => void
  onEdit: (id: string, text: string) => void
  onDelete: (id: string) => void
  onNotice: (message: string) => void
}

export default function StudioChat({
  chats, chatId, turns, replay, busy, navigationDisabled, composer, launch,
  onNewChat, onOpenChat, onCompare, onRetry, onDismiss, onEdit, onDelete, onNotice,
}: Props) {
  const stream = useRef<HTMLDivElement>(null)
  const previousView = useRef<{ id: string; last?: string } | null>(null)
  const [helpOpen, setHelpOpen] = useState(false)
  const [toDelete, setToDelete] = useState<VoiceRecord | null>(null)
  const lastTurn = turns.at(-1)
  const lastStatus = lastTurn && "status" in lastTurn ? lastTurn.status : "done"

  useLayoutEffect(() => {
    const pane = stream.current
    if (!pane) return
    const changed = previousView.current?.id !== chatId || previousView.current?.last !== lastTurn?.id
    const nearEnd = pane.scrollHeight - pane.scrollTop - pane.clientHeight < 120
    if (changed || nearEnd) pane.scrollTop = pane.scrollHeight
    previousView.current = { id: chatId, last: lastTurn?.id }
  }, [chatId, lastTurn?.id, lastStatus])

  useLayoutEffect(() => {
    const transition = launch.current
    launch.current = null
    const composerEl = document.querySelector<HTMLElement>(".chat-surface .chat-composer")
    let animation: Animation | undefined
    if (transition?.bounds && composerEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const target = composerEl.getBoundingClientRect()
      const dx = transition.bounds.left - target.left
      const dy = transition.bounds.top - target.top
      animation = composerEl.animate?.(
        [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }],
        { duration: 230, easing: "cubic-bezier(.2,.8,.2,1)" },
      )
    }
    if (transition?.restoreFocus) {
      const action = composerEl?.querySelector<HTMLButtonElement>(".send-button")
      const target = action && !action.disabled ? action : stream.current
      target?.focus({ preventScroll: true })
    }
    return () => { animation?.cancel() }
  }, [launch])

  function removeRecord() {
    if (toDelete) onDelete(toDelete.id)
    setToDelete(null)
  }

  return (
    <>
      <DeskShell chats={chats} activeId={chatId} navigationDisabled={navigationDisabled}
        onNewChat={onNewChat} onOpenChat={onOpenChat} onHelp={() => setHelpOpen(true)}>
        <header className="conversation-bar">
          <h1 className="conversation-title" dir="auto">{chats.find((chat) => chat.id === chatId)?.title ?? t.app.defaultChatTitle}</h1>
        </header>
        <div className="chat-stream" ref={stream} tabIndex={0} aria-label={t.studio.conversation}>
          {turns.length ? (
            <section className="chat-history" aria-label={t.studio.messages}>
              {turns.map((turn) => <ChatTurn key={turn.id} turn={turn} replay={replay[turn.id]} busy={busy || navigationDisabled}
                onCompare={onCompare} onRetry={onRetry} onDismiss={onDismiss} onEdit={onEdit}
                onDelete={setToDelete} onNotice={onNotice} />)}
            </section>
          ) : (
            <div className="chat-welcome">
              <span className="welcome-icon" aria-hidden="true"><span className="brand-mark" /></span>
              <h2>{t.studio.welcomeTitle}</h2>
              <p>{t.studio.welcomeLine1}<br />{t.studio.welcomeLine2}</p>
            </div>
          )}
        </div>
        {composer}
      </DeskShell>

      <Modal>
        <Modal.Backdrop isOpen={helpOpen} onOpenChange={setHelpOpen}>
          <Modal.Container size="sm" placement="center">
            <Modal.Dialog>
              <Modal.CloseTrigger aria-label={t.turn.close} />
              <Modal.Header><Modal.Heading>{t.studio.helpTitle}</Modal.Heading></Modal.Header>
              <Modal.Body>
                <ol className="help-steps">
                  <li><Cpu />{t.studio.help1}</li>
                  <li><Mic />{t.studio.help2}</li>
                  <li><AudioLines />{t.studio.help3}</li>
                </ol>
              </Modal.Body>
              <Modal.Footer><Button slot="close">{t.studio.gotIt}</Button></Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
      <Modal>
        <Modal.Backdrop isOpen={toDelete !== null} onOpenChange={(open) => { if (!open) setToDelete(null) }}>
          <Modal.Container size="sm" placement="center">
            <Modal.Dialog>
              <Modal.Header><Modal.Heading>{t.studio.deleteTitle}</Modal.Heading></Modal.Header>
              <Modal.Body><p>{t.studio.deleteBody}</p></Modal.Body>
              <Modal.Footer><Button variant="outline" slot="close">{t.turn.cancel}</Button><Button variant="danger" onPress={removeRecord}>{t.studio.deleteConfirm}</Button></Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  )
}
