<img src="assets/icon.svg" width="64" height="64" alt="">

# Dictator Dot Bot

Dictator Dot Bot is a free, independent, open-source project for on-device audio transcription. The home page at `/` opens the transcription chat in place when you record or send an audio file. A Russian-language home page with the same working form is served at `/ru/`. The same chat studio is available directly at `/studio/` and is in English. It keeps a history of transcripts and offers several local models. The English-language interface uses React, Vite, and [HeroUI](https://heroui.com/).

Dark mode is the default, with a light mode toggle in the navigation rail. Saved chats are available from the collapsible sidebar. Transcripts created before the chat update appear in **Previous transcripts**.

## Run locally

```sh
npm ci
npm run dev
```

Use Node 22.12 or newer (CI uses Node 22). `npm run dev` serves Vite and the Eleventy blog together at `http://127.0.0.1:5173`, with live reload for Markdown. Set `PORT=5180 npm run dev` to choose another local port. `npm run preview` serves the complete production build after `npm run build`.

Use localhost for microphone access during development and HTTPS when deploying. Run `npm run build` to check types and build the site into `dist/`. Serve `studio/index.html` at `/studio/` and the blog's directory indexes under `/blog/`.

Choose a model in the composer. Multilingual Whisper supports English, Russian, Ukrainian, Spanish, French, German, Portuguese, Italian, Chinese, Japanese, Arabic, and Hindi. Its Auto-detect option compares those languages using up to the first 30 seconds. The model picker shows the languages of specialized models, each model's download size, and the languages it covers. Transcripts stay in the spoken language. The composer also shows the supported formats and the 10-minute / 64 MB limits before a file is chosen, and offers a short sample recording (`public/sample-note.wav`) to try the flow without uploading a file.

The browser downloads the selected model from Hugging Face on first use or when you choose **Download now** under the composer. It caches the files when browser storage is available. A Web Worker processes audio locally.

| Model | Languages | Approximate weights |
| --- | --- | ---: |
| [Whisper Tiny](https://huggingface.co/onnx-community/whisper-tiny) | Multilingual | 41 MB |
| [Whisper Base](https://huggingface.co/onnx-community/whisper-base) | Multilingual | 77 MB |
| [Whisper Tiny.en](https://huggingface.co/onnx-community/whisper-tiny.en) | English | 41 MB |
| [Moonshine Tiny](https://huggingface.co/onnx-community/moonshine-tiny-ONNX) | English | 28 MB |
| [Moonshine Base](https://huggingface.co/onnx-community/moonshine-base-ONNX) | English | 63 MB |
| [Moonshine Tiny FR](https://huggingface.co/onnx-community/moonshine-tiny-fr-ONNX) | French | 28 MB |
| [Moonshine Tiny UK](https://huggingface.co/onnx-community/moonshine-tiny-uk-ONNX) | Ukrainian | 62 MB |
| [Wav2Vec2 Base](https://huggingface.co/Xenova/wav2vec2-base-960h) | English | 95 MB |
| [GigaAM v4 INT4](https://huggingface.co/ai-babai/gigaam-v4-onnx/tree/main/ctc-e2e) | Russian and English | 152 MB |

The browser also downloads the WebAssembly runtime and other model files. Use **Try another model** under a transcript to run the same audio through a different model and keep both results in the chat. Each new result shows recognition time after the model is loaded. Recent audio is available for playback and comparison while the tab is open. Transcripts and edits are saved in the browser.

## Blog

Posts are written in English in `blog/<slug>/index.md`. The Markdown front matter is the single source of article metadata; no catalog entry or HTML placeholder is needed. See the [publishing contract](docs/BLOG_ELEVENTY.md) for a complete example and ordering rules.

`npm run build` type-checks, builds the home page and Studio with Vite, writes the blog and the single sitemap with Eleventy, then checks the static artifact. Vite clears `dist/` first; Eleventy only replaces `dist/blog/` and `dist/sitemap.xml`, and writes responsive cover variants under `dist/blog-images/generated/`. Original public cover URLs stay available for Open Graph. Run the full build before `npm run build:blog` when Vite assets or public originals change.

Check `docs/SEO_KEYWORD_MAP.md` before assigning a search query to a new page. Write an excerpt that answers the reader's question, then use the opening paragraph for information the excerpt has not already covered. Verify product claims against the implementation and cite primary sources for external claims.

Use the [daily article workflow](docs/DAILY_BLOG_AGENT.md) as the instruction file for a recurring writing agent.

## License

The Dictator Dot Bot source code is licensed under the [MIT License](public/LICENSE.txt). Third-party fonts, models, and dependencies have their own licenses.
