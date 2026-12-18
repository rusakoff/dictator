---
slug: download-microsoft-teams-transcript
title: "How to download a Microsoft Teams transcript"
description: "Download a Teams meeting transcript as Word or WebVTT from Recap. Check who can download it and what to do when the transcript is missing."
excerpt: "Open the past meeting chat and select Recap, then Transcript. Organizers and co-organizers can download a Word document or a WebVTT file by default."
coverAlt: "A transcript page below a video meeting tile with a downward arrow"
cover: /blog-images/download-microsoft-teams-transcript/cover.webp
category: Guides
date: "2026-12-18"
published: true
featured: false
related:
  - turn-transcript-into-meeting-minutes
  - edit-an-audio-transcript
---

Use Teams on a computer. If the meeting repeats, select the date of the call you need before opening its recap.

## Download the file from Recap

1. In Teams, open **Chat** and select the chat for the meeting that ended.
2. Open **Recap**, then **Transcript**.
3. Open the menu beside **Download** and select `.docx` or `.vtt`.
4. Open the export and search for a phrase you remember from the call. Check where the transcript begins if you need to know whether it covers the opening discussion.

## Choose Word or WebVTT

A `.docx` file is the easiest choice for reviewing the transcript in Word. Edit a copy so you can look up the original wording if a change is questioned.

Choose `.vtt` if you need the timing for each cue or plan to reuse the text with a video. In a plain text editor, look for `WEBVTT` at the top and a line with start and end times, as in this fictional cue.

```text
00:04:12.000 --> 00:04:16.000
I'll send the revised agenda on Thursday.
```

With a matching recording, the sentence should begin at about 4:12. Check a cue near the end as well. If the timing is off, confirm you have the right recording and check whether it was trimmed. If your video editor requires SubRip captions, [convert the WebVTT export to SRT](/blog/convert-vtt-to-srt/).

## When Download is missing

Ask the meeting organizer about export permissions if you can already read the transcript. Teams gives organizers and co-organizers download access by default. An attendee at the same organization can have view access only. The organizer's ability to grant a download depends on the organization's IT policy and the permissions on the file.

## When Transcript is missing

Confirm the meeting date and ask the organizer whether Teams saved a transcript. Live captions shown during a call are temporary. If the recording is available, someone with permission to manage it can open it in the Microsoft 365 video player and look for **Generate** under **Video settings**, then **Transcript and captions**. If your organization permits processing a downloaded recording, you can also [extract its audio for transcription](/blog/extract-audio-from-video-for-transcription/).

## Ask the organizer for a copy

If you joined from another organization, ask the host for the specific meeting and format. Fill in the brackets before sending.

> Could you share the transcript for [meeting title, date and time zone] as a [Word document or VTT file] through our approved folder? If an export is restricted, could you confirm whether I can view the transcript or recording through an approved link?

Before quoting a speaker or circulating minutes, [verify the wording against the recording](/blog/verify-a-quote-against-a-recording/). A downloaded transcript can still miss a name or a condition attached to a decision.

## Sources

- [Microsoft Support on downloading Teams transcripts and who can access them](https://support.microsoft.com/en-us/teams/meetings/start-stop-and-download-live-transcripts-in-microsoft-teams-meetings)
- [Microsoft Support on managing transcript permissions](https://support.microsoft.com/en-us/teams/meetings/edit-or-delete-a-meeting-transcript-in-microsoft-teams)
- [Microsoft Support on Teams recordings and generating captions](https://support.microsoft.com/en-us/teams/meetings/play-share-and-download-meeting-recordings-in-microsoft-teams)
- [W3C WebVTT specification](https://www.w3.org/TR/webvtt1/#introduction)
