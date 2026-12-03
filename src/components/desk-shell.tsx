import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { Button } from "@heroui/react"
import { CircleHelp, MessageSquare, Moon, PanelLeft, Plus, Shield, Sun } from "lucide-react"
import type { ChatSummary } from "@/lib/records"

type Theme = "dark" | "light"

const THEME_KEY = "dictator-bot-theme"

function readTheme(): Theme {
  try { return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark" }
  catch { return "dark" }
}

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
  const [theme, setTheme] = useState(readTheme)
  const [sidebarOpen, setSidebarOpen] = useState(() => window.matchMedia("(min-width: 761px)").matches)
  const sidebar = useRef<HTMLElement>(null)
  const themeAction = theme === "dark" ? "Switch to light theme" : "Switch to dark theme"

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#151515" : "#efefef")
    try { localStorage.setItem(THEME_KEY, theme) }
    catch { /* The theme remains available for this tab. */ }
  }, [theme])

  function openChat(id: string) {
    onOpenChat(id)
    if (window.matchMedia("(max-width: 760px)").matches) setSidebarOpen(false)
  }

  return (
    <div className="app-shell" data-sidebar={sidebarOpen ? "open" : "collapsed"}>
      <header className="window-bar">
        <div className="window-brand">
          <a className="brand" href="/" aria-label="Dictator home">
            <span className="brand-mark" aria-hidden="true" />
            <span>dictator</span>
          </a>
          <Button isIconOnly variant="ghost" className="rail-button sidebar-toggle"
            aria-label={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
            aria-expanded={sidebarOpen} aria-controls="workspace-sidebar" onPress={() => setSidebarOpen((open) => !open)}>
            <PanelLeft />
          </Button>
        </div>
      </header>

      <aside className="desk-sidebar" aria-label="Sidebar">
        <div className="nav-rail">
          <Button isIconOnly variant="ghost" className="rail-button" aria-label="New chat" isDisabled={navigationDisabled}
            onPress={() => {
              onNewChat()
              if (window.matchMedia("(max-width: 760px)").matches) setSidebarOpen(false)
              else sidebar.current?.scrollTo(0, 0)
            }}><Plus /></Button>
          <div className="rail-group rail-footer">
            <Button isIconOnly variant="ghost" className="rail-button" aria-label="Analytics settings" data-analytics-settings=""><Shield /></Button>
            <Button isIconOnly variant="ghost" className="rail-button" aria-label={themeAction}
              onPress={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun /> : <Moon />}</Button>
            <Button isIconOnly variant="ghost" className="rail-button" aria-label="How it works" onPress={onHelp}><CircleHelp /></Button>
          </div>
        </div>
        <section ref={sidebar} className="sidebar-pane" id="workspace-sidebar" aria-labelledby="recent-title" hidden={!sidebarOpen}>
          <header className="sidebar-heading"><h2 id="recent-title">Chats</h2></header>
          {chats.length ? (
            <nav className="pane-list" aria-label="Saved chats">
              {chats.map((chat) => (
                <Button key={chat.id} variant="ghost" className="pane-item"
                  aria-current={activeId === chat.id ? "page" : undefined} isDisabled={navigationDisabled}
                  onPress={() => openChat(chat.id)}>
                  <MessageSquare /><span dir="auto">{chat.title}</span>
                </Button>
              ))}
            </nav>
          ) : <p className="sidebar-empty">No chats yet.</p>}
        </section>
      </aside>

      <main className="surface chat-surface">{children}</main>
    </div>
  )
}
