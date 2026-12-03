import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { I18nProvider } from "@heroui/react"
import "./index.css"
import App from "./App"

const site = document.getElementById("site-home")
const composerSlot = document.getElementById("home-composer")
const home = site && composerSlot ? { site, composerSlot } : undefined

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nProvider locale="en-US"><App home={home} /></I18nProvider>
  </StrictMode>,
)
