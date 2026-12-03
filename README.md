<img src="assets/icon.svg" width="64" height="64" alt="">

# Dictator Dot Bot

Dictator Dot Bot is an on-device transcription chat. Record or attach audio, then read, edit, copy, or download each transcript in the conversation. The English-language interface is built with React, Vite, and [HeroUI](https://heroui.com/).

The layout follows the Pinterest Desk chat. Dark mode is the default, with a light mode toggle in the navigation rail. Saved chats are available from the collapsible sidebar. Transcripts created before the chat update appear in **Previous transcripts**.

## Run locally

```sh
npm ci
npm run dev
```

Use localhost for microphone access during development and HTTPS when deploying. Run `npm run build` to check types and build the app into `dist/`.

Choose Whisper Tiny or Base in the composer, then select the spoken language or use Auto-detect. Available languages include English, Russian, Spanish, French, German, Portuguese, Italian, Chinese, Japanese, Arabic, and Hindi. Auto-detect compares those languages using up to the first 30 seconds. Transcripts stay in the spoken language.

Each multilingual model is downloaded from Hugging Face on first use. The quantized weights are about 41 MB for Tiny and 77 MB for Base. The browser also downloads the WebAssembly runtime and tokenizer. A Web Worker processes audio locally. Recent audio is available for playback while the tab is open, and transcripts and edits are saved in the browser.
