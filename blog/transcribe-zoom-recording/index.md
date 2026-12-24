---
slug: "transcribe-zoom-recording"
title: "How to transcribe a local Zoom recording"
description: "Find the M4A in a Zoom computer recording, choose the right track, and turn it into a transcript in your browser."
excerpt: "Open the Zoom recording folder and start with the mixed M4A for the full conversation. If Zoom saved individual tracks, use them to verify a specific speaker or a line obscured by other voices."
coverAlt: "A video call on a laptop with an audio waveform leading to a file"
cover: /blog-images/transcribe-zoom-recording/cover.webp
category: Guides
date: "2026-12-09"
published: true
featured: false
related:
  - audio-file-to-text
  - turn-transcript-into-meeting-minutes
---

Start on the computer that recorded the meeting. Keep the original Zoom folder intact until you have checked the transcript. Work on a copy if you need to trim or split the audio.

## Find the audio file for the meeting

Open `Documents/Zoom` on the computer that recorded the meeting and find the folder for its date. If you saved recordings elsewhere, open **Settings** in the Zoom desktop app and select **Recording**. Under **Local recording storage**, click **Open** next to the storage location.

Play the first few seconds of the M4A to confirm the meeting before attaching or editing it. The example names below use Zoom's default naming pattern. If the host recorded to the cloud, open the recording in the Zoom web portal and download the audio if your account has access and an audio-only file is available. For a local Webex recording, the [Webex local recording guide](/blog/transcribe-webex-local-recording/) covers the MP4, ARF, and WRF formats and the audio extraction step before transcription.

| File in the recording folder | When to use it |
| --- | --- |
| Mixed audio, such as `audio98796876.m4a` | Transcribe the full conversation in order |
| Individual audio, such as `audioJohnSmith98796876.m4a` | If Zoom saved separate tracks, check a line that is hard to hear in the mix |
| Video, such as `video98796876.mp4` | Review visual context or [export its audio](/blog/extract-audio-from-video-for-transcription/) if there is no separate M4A |

A participant track can have a recognizable name. Play it before attributing speech to that person. Two people may have shared a room or a microphone, and the label identifies the track.

## Transcribe the mixed audio and mark uncertain lines

1. In [Dictator Studio](/studio/), select **Attach audio** and choose the M4A.
2. Select the spoken language if you know it and press **Transcribe**. Dictator.bot accepts up to 64 MB and 10 minutes per file. For a longer call, use [the guide to splitting long audio](/blog/transcribe-long-audio/) and keep a note of each clip’s starting point.
3. Check the draft against the recording. Mark names, dates, and overlapping lines you need to verify. Use **Download transcript** to keep a TXT copy.

For a 23-minute example recording, copies starting at 00:00, 08:15, and 16:40 are easy to trace if those starts fall at pauses. A quote 45 seconds into the second clip is at 09:00 in the source. Keep that reference with the wording you plan to use.

## Use a participant track to resolve a specific question

If someone is hard to hear in the mix, find the exchange in their separate track. Listen for a phrase you can hear in both copies to line them up. Edits or exports can shift the timing, so the timestamp from the mix is a starting point. Keep the time from the mixed recording in your transcript.

Before sharing a transcript, check that its audience is allowed to see the meeting material. A text copy is easier to forward than an audio recording. For a checkable deliverable, save the transcript beside its source filename and keep a timestamp for anything important enough to quote.

## Sources

- [Zoom's guide to computer recordings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0076922)
- [Zoom's guide to finding the computer recording folder](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0063423)
- [Zoom's documentation on recording formats](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064394)
- [Dictator.bot file size and duration checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
