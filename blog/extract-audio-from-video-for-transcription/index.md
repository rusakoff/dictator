---
slug: "extract-audio-from-video-for-transcription"
title: "How to extract audio from video for transcription"
description: "Choose the right audio track in an MP4 or MOV and export a browser-ready WAV without changing the source video."
excerpt: "Open the video in a local editor, select the track with the speech, and export an audio-only copy. Check the first and last lines before transcribing it."
coverAlt: "A film strip entering a hand-cranked extractor that outputs a waveform"
cover: /blog-images/extract-audio-from-video-for-transcription/cover.webp
category: Guides
date: "2026-12-12"
published: true
featured: false
related:
  - transcribe-zoom-recording
  - turn-transcript-into-captions
---

Start by playing the video in a player that can switch audio tracks. A screen recording might contain the presenter on one track and computer audio on another. An interview file might have a camera microphone alongside a cleaner external recording. Find where the speech you need is audible before you export.

## Export the track with the speech

Import the video into a local editor and choose an audio-only export such as WAV. Listen to the same sentence on each track before selecting one. If the speakers are on separate tracks, mix them for the first pass and keep the originals for review.

If you use FFmpeg, this example creates a 16 kHz mono PCM WAV from the first audio stream. Run it in the folder containing the video, using a distinct output name.

~~~sh
ffmpeg -n -i "interview.mp4" -map 0:a:0 -vn -ac 1 -ar 16000 -c:a pcm_s16le "interview-speech.wav"
~~~

The first zero identifies the first input file. The last zero in the mapping selects its first audio stream. List the streams with the command below if you need to choose a different one. For example, 0:a:1 selects the second audio stream.

~~~sh
ffprobe -v error -select_streams a -show_streams "interview.mp4"
~~~

Check the stream labels and listen after export. A stream can contain two channels. If they hold different material, check both first, then decide whether combining them will preserve the speech you need.

### Try the second audio track on a sample MP4

The [sample MP4](/blog-data/extract-audio-from-video-for-transcription/interview.mp4) contains a tone as its first audio stream and a synthetic voice as its second. To get the speech, use `-map 0:a:1` in the export command above. Compare your result with the [exported speech WAV](/blog-data/extract-audio-from-video-for-transcription/interview-speech.wav).

~~~sh
ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels -of default=nw=1 "interview-speech.wav"
~~~

The sample export returned `codec_name=pcm_s16le`, `sample_rate=16000`, and `channels=1`. These values confirm the output format. Play it to check the selected content as well. In this example you should hear “The shipment leaves on Friday if it passes inspection.”

## Check the audio against the video

Open the exported file and play the first sentence, an exchange in the middle, and the final words. Make sure the file starts where you expect. A video editor may export only a selected time range. If you exported a range beginning at 06:20, a line 00:31 into the audio belongs around 06:51 in the source timeline, assuming nothing was retimed.

For recordings longer than ten minutes, [split the audio at useful pauses](/blog/transcribe-long-audio/) and record each part’s starting point. Keep notes on the source video and selected audio track so another person can repeat your export.

## Turn the checked file into text

In [Dictator Studio](/studio/), choose **Attach audio**, pick the WAV, then select **Transcribe**. You can also use an MP3 or M4A your browser can decode. The app allows files up to 64 MB and ten minutes per file. Check a short excerpt first if you are unsure of the language or the source track. [See the audio-file transcription workflow](/blog/audio-file-to-text/).

## Sources

- [FFmpeg documentation on stream selection and audio options](https://ffmpeg.org/ffmpeg.html)
- [FFprobe documentation on inspecting streams](https://ffmpeg.org/ffprobe.html)
- [Dictator.bot audio decoding and limits](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
