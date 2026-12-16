---
slug: "save-browser-transcripts"
title: "How to save a browser transcript before clearing site data"
description: "Download and verify TXT copies of browser transcripts and keep the source audio before resetting site data or moving to a new device."
excerpt: "Download a TXT copy of each transcript you need, open the saved files to verify them, and keep the audio separately if you will need to replay it later."
coverAlt: "A transcript sheet moving from a browser window into a folder"
cover: /blog-images/save-browser-transcripts/cover.webp
category: Privacy
date: "2026-12-12"
published: true
featured: false
related:
  - fix-garbled-characters-in-transcript
  - redact-a-transcript-before-sharing
---

Open the browser profile where you made the recording. Dictator.bot keeps saved text in local site storage for that browser. Reopening the URL in another profile or on another computer can show a different history. Find the specific chat and verify that the transcript you see is the version you want to keep.

## Do a small inventory first

| Item you need | What to keep |
| --- | --- |
| Readable transcript | TXT export or verified copy in a document |
| Original recording | The original audio file saved from your recording app |
| Model, language, or source details | A short note beside the TXT if you need to repeat the run |
| Multiple versions | Separate filenames with an identifying date or model |

A TXT export contains the displayed transcript text. Keep any audio or context you need separately. The in-app player can replay audio still available in the active tab. For future sessions, make the recording in a recorder that saves a file when you need a lasting copy of the source audio. [Where recordings and transcripts are kept](/blog/on-device-transcription/).

## Download and verify the saved text

1. Open [Studio](/studio/) in the same profile and choose the chat from the sidebar. Look under **Previous transcripts** for older entries if you used an earlier version of the app.
2. Finish editing, use **Save**, and then choose **Download transcript** on the result. If you prefer **Copy transcript**, paste into a new document and save it outside the browser.
3. Find the downloaded file and open it in a text editor. Check the beginning and the last paragraph against the result. If two versions have a similar name, rename the files while you can tell them apart.
4. Save the verified files in a folder you can reach from your next browser or device. Choose its access and syncing settings for the sensitivity of the recording.

Export additional transcripts before clearing any data. Browser storage can be cleared through site settings, and private browsing storage is generally cleared when that private session ends. The fact that a chat survived a previous restart does not guarantee that it will survive a reset.

## After a reset or a move

Open the TXT file wherever you plan to edit it. If you still have the original recording, you can [transcribe it again as an audio file](/blog/audio-file-to-text/). Keep the previous TXT beside the new result to preserve edits that matter. If you did not export the text, first check whether the original browser profile still has the site data. A fresh chat on a different device cannot recover text that was never copied out.

## Sources

- [MDN documentation on browser localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Dictator.bot browser storage code](https://github.com/rusakoff/dictator/blob/main/src/lib/records.ts)
- [Dictator.bot transcript download controls](https://github.com/rusakoff/dictator/blob/main/src/components/chat-turn.tsx)
