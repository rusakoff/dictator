<img src="assets/icon.svg" width="64" height="64" alt="">

# Dictator Dot Bot

Dictator Dot Bot is an independent, open-source project for on-device audio transcription. The home page at `/` opens the transcription chat in place when you record or send an audio file. The same chat studio is available directly at `/studio/`. It keeps a history of transcripts and offers two models. The English-language interface uses React, Vite, and [HeroUI](https://heroui.com/).

Dark mode is the default, with a light mode toggle in the navigation rail. Saved chats are available from the collapsible sidebar. Transcripts created before the chat update appear in **Previous transcripts**.

## Run locally

```sh
npm ci
npm run dev
```

Use localhost for microphone access during development and HTTPS when deploying. Run `npm run build` to check types and build both pages into `dist/`. Serve `studio/index.html` at `/studio/`.

Choose Whisper Tiny or Base in the composer, then select the spoken language or use Auto-detect. Available languages include English, Russian, Spanish, French, German, Portuguese, Italian, Chinese, Japanese, Arabic, and Hindi. Auto-detect compares those languages using up to the first 30 seconds. Transcripts stay in the spoken language.

Each multilingual model is downloaded from Hugging Face on first use. The quantized weights are about 41 MB for Tiny and 77 MB for Base. The browser also downloads the WebAssembly runtime and tokenizer. A Web Worker processes audio locally. Recent audio is available for playback while the tab is open, and transcripts and edits are saved in the browser.
