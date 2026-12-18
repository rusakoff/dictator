---
slug: "turn-transcript-into-captions"
title: "How to turn a transcript into SRT or WebVTT captions"
description: "Time a plain-text transcript against a video and write an SRT or WebVTT file that can be loaded as captions."
excerpt: "Break the transcript into short cues, give each cue a start and end time from the video, then save in the format your player or publishing platform accepts."
coverAlt: "A film strip with two caption blocks aligned to a timeline"
cover: /blog-images/turn-transcript-into-captions/cover.webp
category: Guides
date: "2026-12-11"
published: true
featured: false
related:
  - edit-an-audio-transcript
  - transcribe-long-audio
---

Open the final cut of the video before timing anything. If you work from the raw recording and then trim five seconds from the opening, every cue after the cut will arrive late. Use the same timeline that your audience will see.

## Prepare text that works on screen

Start with a corrected TXT draft from [Dictator Studio](/studio/) or another transcriber. [Check the wording against the audio](/blog/edit-an-audio-transcript/) before giving each cue its start and end times.

Break lines where a phrase naturally pauses. Keep a person’s name or a number and its unit together when you can. A cue should be short enough to read while it is visible. Include a speaker label or meaningful sound cue when someone relying on captions would otherwise miss it. Use the style requirements of your platform if it supplies them.

## Build and time the cues

Play from the start of the final video. Note when each phrase begins and ends. In SRT, number the cues, use a comma before milliseconds, and leave a blank line between cues.

~~~srt
1
00:00:02,100 --> 00:00:04,250
The package arrived on Tuesday.

2
00:00:04,700 --> 00:00:06,900
[Doorbell rings]
I’ll bring it in.
~~~

For WebVTT, add the `WEBVTT` header and use a period before milliseconds. The cue numbers are optional.

~~~vtt
WEBVTT

00:00:02.100 --> 00:00:04.250
The package arrived on Tuesday.

00:00:04.700 --> 00:00:06.900
[Doorbell rings]
I’ll bring it in.
~~~

Download the two cues as a [ready-to-open SRT file](/blog-data/turn-transcript-into-captions/example.srt) or a [WebVTT file](/blog-data/turn-transcript-into-captions/example.vtt). Both contain the same cue text and times shown above. Use them as templates and replace the text and timings to match your own video.

Save as plain UTF-8 text with the extension your target player expects. Check that the editor kept the intended extension and saved plain text.

## Test the file with the final video

Load it as a caption track and watch the opening, a quick exchange, and the last cue. Check that the first and last captions line up. If the delay is constant, compare the video’s opening with the file you timed. You can [shift the SRT timestamps with FFmpeg](/blog/shift-srt-timestamps-with-ffmpeg/) once you have measured the delay. If only later cues drift, check whether you timed a different edit or copied timestamps from separate sections with no offset. [Keep original times when working across clips](/blog/transcribe-long-audio/).

Read the captions once with the sound off. You should still know who is speaking when it matters and have enough time to read each cue. Fix the cue breaks and times before sharing the file.

If you need to deliver one MP4 with a selectable track, [embed the checked SRT with FFmpeg](/blog/add-srt-subtitles-to-mp4/).

Keep a readable copy beside the timed captions. If all you have is the final subtitle file, [convert the SRT to TXT](/blog/convert-srt-to-txt/). When viewers need information shown on screen, [add those details to a descriptive transcript](/blog/descriptive-transcript-for-video/).

## Sources

- [Library of Congress description of SubRip](https://www.loc.gov/preservation/digital/formats/fdd/fdd000569.shtml)
- [MDN reference for the WebVTT format](https://developer.mozilla.org/en-US/docs/Web/API/WebVTT_API/Web_Video_Text_Tracks_Format)
