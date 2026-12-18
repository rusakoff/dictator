---
slug: convert-vtt-to-srt
title: "How to convert VTT to SRT with FFmpeg"
description: "Convert WebVTT subtitles to SRT locally with FFmpeg. Try a two-cue example and check which timestamps, speaker names, and placement settings survive."
excerpt: "Run one FFmpeg command to convert an existing VTT file to SRT. Compare the output with the original for cue timing, and restore any speaker names stored only in WebVTT tags."
coverAlt: "A halftone hand slides a lime-edged caption card away from another card"
cover: /blog-images/convert-vtt-to-srt/cover.webp
category: Guides
date: "2026-12-18"
published: true
featured: false
related:
  - turn-transcript-into-captions
  - shift-srt-timestamps-with-ffmpeg
---

Open your `.vtt` export in a plain text editor and look for `WEBVTT` at the start of the first line. To convert VTT to SRT, you need to rewrite the cue headers. A new filename alone leaves them in WebVTT format. If the file is still in Teams, [download the WebVTT transcript from Recap](/blog/download-microsoft-teams-transcript/).

## Convert the file locally

Open a terminal in the folder containing `captions.vtt`. Run this command after installing FFmpeg.

~~~bash
ffmpeg -n -i "captions.vtt" -c:s srt "captions.srt"
~~~

Use your own filenames in the command. `-c:s srt` selects SubRip for the subtitle output, and `-n` stops FFmpeg if the output file already exists. You only need the caption file to run the conversion.

## Try it on two cues

Save this fictional exchange as `captions.vtt` in a new folder. The first cue has a voice tag with Ada’s name and a `line` setting that positions the caption on screen.

~~~vtt
WEBVTT

desk-a
00:04.125 --> 00:06.750 line:10%
<v Ada>Leave the blue folder at reception.</v>

00:08.500 --> 00:10.000
[Door buzzer]
I’ll pick it up at noon.
~~~

Running the command with FFmpeg 8.0 on macOS produced this SRT.

~~~srt
1
00:00:04,125 --> 00:00:06,750
Leave the blue folder at reception.

2
00:00:08,500 --> 00:00:10,000
[Door buzzer]
I’ll pick it up at noon.
~~~

Both timestamp ranges survived, including the first cue’s start at 4.125 seconds. FFmpeg numbered the cue `1`. It dropped the source identifier `desk-a`, the `line:10%` setting and the voice tag with Ada’s name. It kept `[Door buzzer]` because it was part of the caption text.

## Restore names from voice tags

Search the source VTT for `<v ` (including the space). If the viewer needs to know who speaks, put the name in the SRT as plain text. In the sample, edit the first line of dialogue to read `Ada: Leave the blue folder at reception.` When two people speak in one cue, listen to the exchange before marking where each person starts.

Keep the original VTT for its placement instructions. If a cue sat above a name banner in the source, preview that moment in the destination app. Move the cue in the editor if the delivery format and app support it.

## Check the SRT with the video

Load `captions.srt` with the same cut of the video used for the VTT. Compare the first and last cues with the source, then play through a speaker change to check the names. If a caption appears at the wrong moment, compare its SRT time with the VTT before adjusting it. Identical times in the two files point you back to the video cut or the original caption timing.

If a reviewer needs a reading copy, use the checked captions to [convert the SRT to TXT](/blog/convert-srt-to-txt/).

## Sources

- [FFmpeg command documentation](https://ffmpeg.org/ffmpeg.html)
- [W3C WebVTT specification](https://www.w3.org/TR/webvtt1/)
- [Library of Congress description of SubRip](https://loc.gov/preservation/digital/formats/fdd/fdd000569.shtml)
