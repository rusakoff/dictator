import { useRef, useState, useSyncExternalStore, type ReactNode } from "react"
import { Button } from "@heroui/react"
import { CircleHelp, MessageSquare, Moon, PanelLeft, Plus, Shield, Sun } from "lucide-react"
import { getLocale, t } from "@/lib/i18n"
import type { ChatSummary } from "@/lib/records"
import { currentTheme, setTheme, subscribeToTheme } from "@/lib/theme"

type DeskShellProps = {
  chats: ChatSummary[]
  activeId: string
  navigationDisabled: boolean
  onNewChat: () => void
  onOpenChat: (id: string) => void
  onHelp: () => void
  children: ReactNode
}

export function DeskShell({ chats, activeId, navigationDisabled, onNewChat, onOpenChat, onHelp, children }: DeskShellProps) {
  const theme = useSyncExternalStore(subscribeToTheme, currentTheme)
  const [sidebarOpen, setSidebarOpen] = useState(() => window.matchMedia("(min-width: 761px)").matches)
  const sidebar = useRef<HTMLElement>(null)
  const themeAction = theme === "dark" ? t.theme.toLight : t.theme.toDark

  function openChat(id: string) {
    onOpenChat(id)
    if (window.matchMedia("(max-width: 760px)").matches) setSidebarOpen(false)
  }

  return (
    <div className="app-shell" data-sidebar={sidebarOpen ? "open" : "collapsed"}>
      <header className="window-bar">
        <div className="window-brand">
          <a className="brand" href={getLocale() === "ru" ? "/ru/" : "/"} aria-label={t.app.homeLabel}>
            <span className="brand-mark" aria-hidden="true" />
            <span>dictator</span>
          </a>
          <Button isIconOnly variant="ghost" className="rail-button sidebar-toggle"
            aria-label={sidebarOpen ? t.desk.hideSidebar : t.desk.showSidebar}
            aria-expanded={sidebarOpen} aria-controls="workspace-sidebar" onPress={() => setSidebarOpen((open) => !open)}>
            <PanelLeft />
          </Button>
        </div>
      </header>

      <aside className="desk-sidebar" aria-label={t.desk.sidebar}>
        <div className="nav-rail">
          <Button isIconOnly variant="ghost" className="rail-button" aria-label={t.desk.newChat} isDisabled={navigationDisabled}
            onPress={() => {
              onNewChat()
              if (window.matchMedia("(max-width: 760px)").matches) setSidebarOpen(false)
              else sidebar.current?.scrollTo(0, 0)
            }}><Plus /></Button>
          <div className="rail-group rail-footer">
            <Button isIconOnly variant="ghost" className="rail-button" aria-label={t.desk.analyticsSettings} data-analytics-settings=""><Shield /></Button>
            <Button isIconOnly variant="ghost" className="rail-button" aria-label={themeAction}
              onPress={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun /> : <Moon />}</Button>
            <Button isIconOnly variant="ghost" className="rail-button" aria-label={t.desk.howItWorks} onPress={onHelp}><CircleHelp /></Button>
          </div>
        </div>
        <section ref={sidebar} className="sidebar-pane" id="workspace-sidebar" aria-labelledby="recent-title" hidden={!sidebarOpen}>
          <header className="sidebar-heading"><h2 id="recent-title">{t.desk.chats}</h2></header>
          {chats.length ? (
            <nav className="pane-list" aria-label={t.desk.savedChats}>
              {chats.map((chat) => (
                <Button key={chat.id} variant="ghost" className="pane-item"
                  aria-current={activeId === chat.id ? "page" : undefined} isDisabled={navigationDisabled}
                  onPress={() => openChat(chat.id)}>
                  <MessageSquare /><span dir="auto">{chat.title}</span>
                </Button>
              ))}
            </nav>
          ) : <p className="sidebar-empty">{t.desk.noChats}</p>}
        </section>
      </aside>

      <main className="surface chat-surface">{children}</main>
    </div>
  )
}
