---
slug: "transcribe-podcast-episode"
title: "How to transcribe a podcast episode"
description: "Turn a podcast episode's final audio into a checked transcript in your browser, with a clip plan, verification list, and reusable transcript header."
excerpt: "Export the final episode audio, split it into clips of ten minutes or less, and transcribe each part locally. Check names, links, and sponsor reads against the audio before saving the transcript."
coverAlt: "White headphones surround a lime waveform beside a white transcript page with black text lines and halftone dots."
cover: "/blog-images/transcribe-podcast-episode/cover.webp"
category: "Guides"
date: "2026-12-21"
published: true
featured: false
related:
  - turn-transcript-into-captions
  - edit-an-audio-transcript
---

Start with the final audio file that listeners hear. A multitrack session can contain alternate takes, and an episode with an intro, ad insert, or music bed has a different timeline from the raw interview. Those edits matter when a timestamp needs to point to the right moment in the published episode.

If you only need a listening transcript and your podcast app already has one, check that first. For an editable copy, a language the app does not cover, or a transcript you can check against the audio, export the episode and transcribe it yourself.

## Check for an existing podcast transcript

Apple automatically generates transcripts after a new episode is published. Apple's support page says listeners can touch and hold an episode and tap **View Transcript** on iOS 17.4 or later, for shows in the supported languages. The same page notes that transcripts are not displayed for private RSS feeds, that dynamically inserted audio changes are not shown, and that music lyrics are not displayed.

If you publish a show, you can also supply your own transcript through the RSS transcript tag, or upload a VTT or SRT file in Apple Podcasts Connect for subscriber episodes. Check your host's current export options before you prepare a file for that route.

The rest of this guide produces a plain-text copy you can edit and check. It works for a show that is not in Apple's catalog, a language outside Apple's supported list, or an episode where you want to review the words before publishing them.

## Export the final episode audio

Export one audio file from the final edit. Keep the original export unchanged so you can replay any sentence later. Dictator.bot accepts MP3, WAV, M4A, OGG, WebM, FLAC, and AAC files up to 64 MB and 10 minutes per file. A full episode usually needs several clips.

Look for pauses near the end of each ten-minute window. Record the start time of every clip in the final episode before you begin. The [long recording guide](/blog/transcribe-long-audio/) covers export ranges and how to handle speech that crosses a cut.

The following clip plan is an invented example for a 34-minute episode. Adjust the cuts to pauses in your recording:

| Clip | Range in the final episode | Section |
| --- | --- | --- |
| `episode-142-part-01` | `00:00-08:15` | Cold open, intro, first question |
| `episode-142-part-02` | `08:15-16:30` | Main interview, first half |
| `episode-142-part-03` | `16:30-25:10` | Main interview, second half |
| `episode-142-part-04` | `25:10-34:00` | Sponsor read, closing questions, outro |

Give the audio and its transcript the same stem and part number. That small convention makes it easier to match a text file to the clip it came from.

## Transcribe each clip in Dictator Studio

1. Open [Dictator Studio](/studio/) and choose **Attach audio**. Select the first clip and confirm the filename before continuing.
2. Choose **Spoken language** if you know the language of the episode. **Auto-detect** compares languages using up to the first 30 seconds, so a bilingual intro or a greeting can affect the choice. The [bilingual recording guide](/blog/transcribe-bilingual-audio/) covers that case.
3. Pick a model. Whisper Tiny is a multilingual option that downloads about 41 MB on first use. If recurring names, accents, or technical terms cause trouble, use **Try another model** on a short excerpt before rerunning the whole clip. The [Tiny and Base comparison](/blog/whisper-tiny-vs-base/) explains a short comparison test.
4. Press **Transcribe**. The first run downloads the model into the browser, and later runs reuse it when browser storage is available. The audio stays on your device and a Web Worker processes the clip locally; the [on-device guide](/blog/on-device-transcription/) explains what is downloaded and stored.
5. Read the transcript while the audio player is available. Use **Edit transcript** and **Save** for corrections, then use **Download transcript** to keep a TXT copy named after the clip.

Dictator.bot keeps transcripts in the browser's local site storage for your chat history. Export a TXT copy before clearing site data or switching browsers. The [browser transcript guide](/blog/save-browser-transcripts/) shows how to check the saved file.

Repeat the steps for each part. Check the first result before running the rest. If the language is wrong or whole phrases are missing, resolve that on the first clip so you do not repeat the same mistake across the episode.

## Check names, links, and sponsor reads

Read each draft while replaying its clip. Stop at details that would change the transcript or the notes you build from it:

- Host and guest names, job titles, and the names of their shows or companies.
- Sponsor names, URLs, offer codes, prices, and the wording of a required disclosure.
- Dates, numbers, book titles, study names, and product versions.
- Negations and qualifiers such as "not", "only", or "until".
- Direct quotations and the lead-in that explains who said them.

The following passage is invented and is not a Dictator.bot test result. Suppose `episode-142-part-02` starts at `08:15` in the final episode. At `01:10` in that clip, a guest says: "Registration closes on 7 March, and the workshop is on 14 March." If the draft reads "17 March" or "4 March", replay the clip and correct the transcript from the audio.

The passage begins at `09:25` in the final episode because `08:15 + 01:10 = 09:25`. Use that offset when you add a timestamp to a joined transcript or a quotation. If a word remains unclear after two listens, mark the gap with the clip time, for example `[unclear, 01:10]`, and convert it to the episode time before sharing. For a quotation you plan to publish, [verify the words against the recording](/blog/verify-a-quote-against-a-recording/) before sending them to an editor.

## Keep a transcript header with the episode

Put a short header at the top of the working transcript. It tells the next editor which audio file, clip ranges, and checks the text belongs to. Replace each field with your own information:

```text
Episode title:
Episode number:
Publish date:
Final audio file:
Host(s):
Guest(s):
Clip ranges:
  part-01:
  part-02:
Transcription language:
Model:
Transcript checked against audio by:
Check date:
Notes:
```

Keep separate part files until you have checked every cut. When you join the text, keep each part heading long enough to verify the joins, then convert local timestamps to the final episode timeline. The header can stay in the working copy; remove it only from a reading copy where it would confuse the reader.

Once the transcript is checked, use it to [make podcast show notes](/blog/make-podcast-show-notes-from-transcript/) or to time captions. If you share the transcript outside the production team, [redact personal information](/blog/redact-a-transcript-before-sharing/) first. If an exported TXT file shows broken accents or garbled characters, [check its encoding](/blog/fix-garbled-characters-in-transcript/) and keep the original export.

## Sources

- [Apple Podcasts for Creators: Transcripts on Apple Podcasts](https://podcasters.apple.com/support/5316-transcripts-on-apple-podcasts)
- [Dictator.bot README: models, formats, local processing, and browser storage](https://github.com/rusakoff/dictator/blob/main/README.md)
- [Dictator.bot audio limits and decoding checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
- [Dictator.bot English interface labels](https://github.com/rusakoff/dictator/blob/main/src/lib/i18n.ts)
- [Dictator.bot transcript editing and download controls](https://github.com/rusakoff/dictator/blob/main/src/components/chat-turn.tsx)
- [Dictator.bot transcript storage](https://github.com/rusakoff/dictator/blob/main/src/lib/records.ts)
- [OpenAI Whisper model card and recognition limitations](https://github.com/openai/whisper/blob/main/model-card.md)
