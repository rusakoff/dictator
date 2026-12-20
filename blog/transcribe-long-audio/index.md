---
slug: "transcribe-long-audio"
title: "How to Transcribe a Long Audio Recording in Sections"
description: "Split a long recording at pauses, transcribe each part, and join the text while keeping timestamps you can use in the original audio."
excerpt: "Export shorter clips at natural pauses and record where each one starts in the original. After transcribing the clips, listen across each cut before you join the text."
coverAlt: "A waveform is split into three strips with a lime marker at one cut."
category: "Guides"
date: "2026-12-03"
related: ["transcribe-zoom-recording", "transcribe-bilingual-audio"]
published: true
featured: false
order: 30
cover: "/blog-images/transcribe-long-audio/cover.webp"
---

Before opening a transcriber, make a copy of the recording and keep the original somewhere you can replay it. As you work, write down the start time of every clip. That one detail lets you find a quote in the original even after you have copied the transcript into a document.

## Set the cuts by listening

Check your transcription tool’s duration and file-size limits before choosing where to cut. Dictator.bot accepts audio files up to 64 MB and recordings up to 10 minutes per file. For that limit, look for a pause around eight or nine minutes so you have room to finish the current sentence. If a speaker is still talking, move the cut to an earlier pause or put the entire sentence in the next clip. [Dictator.bot’s audio file guide](/blog/audio-file-to-text/)

Record the actual export range of each clip. In this hypothetical example, a 23-minute interview has two clear breaks. The last clip runs to the end of the recording.

| Clip | Range in the original |
| --- | --- |
| `interview-01` | `00:00–08:42` |
| `interview-02` | `08:42–17:31` |
| `interview-03` | `17:31–23:00` |

If speech runs through a cut, export a few seconds of overlap so at least one clip contains the whole sentence. Record the earlier start time of the overlapping clip and use it when you convert timestamps later.

## Export the sections as separate files

1. Open a copy of the recording in an audio editor. In Audacity, select the first time range on the waveform.
2. Choose **File → Export Audio** and set the export range to **Current Selection**. The Audacity 4 manual calls this option **Export selected audio**. Use an audio format your transcriber accepts, such as [MP3 or PCM WAV](/blog/wav-vs-mp3-for-transcription/) for Dictator.bot.
3. Give the file a part number and repeat for each range. Check that every export is within both the duration and file-size limits, then listen to the first and last few seconds of each one. In your list of ranges, check that each clip starts at or before the previous clip ends and that the last clip reaches the end of the recording.

Keep the original timing within each export. If you remove a stretch of silence midway through a clip, adding the clip start time to a later timestamp will point to the wrong place. [Audacity’s audio export manual](https://manual.audacityteam.org/man/file_export_dialog.html)

## Transcribe each clip and save its text

Open Dictator Studio, choose **Attach audio**, and select `interview-01`. Choose the spoken language if you know it and select **Transcribe**. Save the result with **Download transcript** or use **Copy transcript** to paste it into your working document. Keep the matching part number on each text file or heading as you repeat the process. [Open Dictator Studio](/studio/)

Check the first result before running the rest. If the [language is wrong](/blog/fix-transcript-in-wrong-language/) or whole phrases are missing, resolve that on the first clip. Review unfamiliar names and technical terms with the recording or any notes you have. For a class lecture, the [lecture transcription and study notes workflow](/blog/transcribe-lecture-recording/) covers technical terms, slide references, and a note template to use after the clips are checked.

## Join the drafts and check the cuts

Place the text in order and add a heading with each clip’s original start time, such as `Part 2 — 08:42`. For a passage heard 36 seconds into that clip, add `00:36` to `08:42`. The passage begins at `09:18` in the original. Use the original time in any marker you give to another reviewer.

Listen across each cut in the original recording with the combined draft open. If the clips overlap, keep one copy of the repeated words. If the draft jumps from half a sentence to a new topic, replay that section and restore any missing speech you can hear. Keep the section headings until you have checked all the cuts, even if you plan to remove them from the final copy. [How to proofread and edit an audio transcript](/blog/edit-an-audio-transcript/)

## Sources

- [Audacity manual for the export range and current selection](https://manual.audacityteam.org/man/file_export_dialog.html)
- [Audacity 4 manual for exporting selected audio](https://www.audacityteam.org/manual/getting-started/export-your-audio/)
