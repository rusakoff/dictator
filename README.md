<img src="assets/icon.svg" width="64" height="64" alt="">

# Dictator Dot Bot

Dictator Dot Bot is a free, independent, open-source project for on-device audio transcription. The home page at `/` opens the transcription chat in place when you record or send an audio file. The same chat studio is available directly at `/studio/`. It keeps a history of transcripts and offers several local models. The English-language interface uses React, Vite, and [HeroUI](https://heroui.com/).

Dark mode is the default, with a light mode toggle in the navigation rail. Saved chats are available from the collapsible sidebar. Transcripts created before the chat update appear in **Previous transcripts**.

## Run locally

```sh
npm ci
npm run dev
```

Use localhost for microphone access during development and HTTPS when deploying. Run `npm run build` to check types and build the site into `dist/`. Serve `studio/index.html` at `/studio/` and the blog's directory indexes under `/blog/`.

Choose a model in the composer. Whisper supports English, Russian, Spanish, French, German, Portuguese, Italian, Chinese, Japanese, Arabic, and Hindi. Its Auto-detect option compares those languages using up to the first 30 seconds. Moonshine specializes in English. GigaAM recognizes Russian and English without a language setting. Transcripts stay in the spoken language.

The browser downloads the selected model from Hugging Face on first use or when you press **Preload model**. It caches the files when browser storage is available. The quantized weights are about 41 MB for [Whisper Tiny](https://huggingface.co/onnx-community/whisper-tiny), 77 MB for [Whisper Base](https://huggingface.co/onnx-community/whisper-base), 28 MB for [Moonshine Tiny](https://huggingface.co/onnx-community/moonshine-tiny-ONNX), 63 MB for [Moonshine Base](https://huggingface.co/onnx-community/moonshine-base-ONNX), and 152 MB for [GigaAM v4 INT4](https://huggingface.co/ai-babai/gigaam-v4-onnx/tree/main/ctc-e2e). The browser also downloads the WebAssembly runtime and other model files. A Web Worker processes audio locally. Recent audio is available for playback while the tab is open, and transcripts and edits are saved in the browser.

## Blog

Posts are written in English in `blog/<slug>/index.md`. Add the post's title, description, excerpt, publication date, and related articles to `blog/catalog.ts`. Create a matching `blog/<slug>/index.html` using an existing post's placeholder. Vite renders the article, adds it to the blog index and sitemap, and generates its metadata from the catalog.

Check `docs/SEO_KEYWORD_MAP.md` before assigning a search query to a new page. Write an excerpt that answers the reader's question, then use the opening paragraph for information the excerpt has not already covered. Verify product claims against the implementation and cite primary sources for external claims.

Use the [daily article workflow](docs/DAILY_BLOG_AGENT.md) as the instruction file for a recurring writing agent.

## License

The Dictator Dot Bot source code is licensed under the [MIT License](public/LICENSE.txt). Third-party fonts, models, and dependencies have their own licenses.
