---
slug: transcribe-cassette-tape-to-text
title: "How to transcribe a cassette tape to text"
description: "Capture each side of a cassette as a WAV, split clips to fit Dictator.bot's 64 MB and 10-minute limits, and check the transcript against the tape."
excerpt: "Record each cassette side into the computer, export mono 16-bit WAV clips under 10 minutes, then transcribe them in the browser and log the side and clip start for every passage."
coverAlt: "A white cassette tape with two reels sends a waveform toward three white lines of text and one lime line"
cover: /blog-images/transcribe-cassette-tape-to-text/cover.webp
category: Guides
date: "2026-12-23"
published: true
featured: false
related:
  - transcribe-long-audio
  - wav-vs-mp3-for-transcription
---

Play the first ten seconds of the tape before capturing the whole side. Listen for muffled speech, a wobbly pitch, or a channel that drops out. Those symptoms are easier to handle before you have recorded 45 minutes.

## Connect the deck and record one side at a time

Connect the tape deck's line output to the computer's line input. Audacity's manual notes that tape decks use line level and that many laptops no longer have a line input. A USB audio interface or USB cassette deck gives you an input you can select in the recording software. Connect a USB device before opening Audacity, or use **Transport > Rescan Audio Devices** if you plug it in while the app is running.

In Audacity, choose the tape deck or interface as the recording device and press **Record**. Start the tape. Watch the level meter during the loudest passage on the side. If the waveform reaches the edges of the track, lower the recording level and record that passage again. Stop when the side ends, then record Side B in a new track or project. Name both exports with the tape number and side.

If two speakers were recorded on separate stereo channels, keep a stereo copy as well. You can [split the channels into mono tracks](/blog/split-stereo-interview-audio/) and transcribe each speaker separately. For ordinary spoken recordings, a mono export is usually enough and keeps the file small.

## Export WAV clips that fit the browser limits

Dictator.bot accepts audio files up to 64 MB and 10 minutes per file. WAV stores uncompressed audio, so a stereo export can hit the size limit before it reaches the duration limit. At 44.1 kHz and 16-bit PCM, the default WAV settings in Audacity's export dialog:

| Export setting | Size per minute | Size for 10 minutes | Result in Dictator.bot |
| --- | --- | --- | --- |
| Mono, 16-bit PCM | 5.29 MB | 52.9 MB (50.5 MiB) | Fits under the 64 MB limit |
| Stereo, 16-bit PCM | 10.58 MB | 105.8 MB (100.9 MiB) | Too large; the file is rejected before decoding |

Use **File > Export Audio** and choose WAV. Set **Channels** to Mono, **Sample Rate** to 44100 Hz, and **Encoding** to Signed 16-bit PCM. Keep the full side export as your archive copy. Then select a range at pauses in speech and export it as a separate clip. Export Audio uses the current selection when one is present, so you can make several clips from one side without editing the archived file. A 9-minute 16-bit mono WAV at 44.1 kHz is about 47.6 MB (45.4 MiB), which leaves room under the 64 MB limit.

## Split a long side and keep the timing

Here is an invented example for a 90-minute cassette with two 45-minute sides. Save the digitized sides as `tape01-sideA.wav` and `tape01-sideB.wav`. Cut Side A at pauses into clips no longer than 9 minutes 30 seconds:

| Clip file | Range on Side A | Duration |
| --- | --- | --- |
| `tape01-sideA-part01.wav` | 00:00 to 09:30 | 9:30 |
| `tape01-sideA-part02.wav` | 09:30 to 19:00 | 9:30 |
| `tape01-sideA-part03.wav` | 19:00 to 28:30 | 9:30 |
| `tape01-sideA-part04.wav` | 28:30 to 38:00 | 9:30 |
| `tape01-sideA-part05.wav` | 38:00 to 45:00 | 7:00 |

Repeat that plan for Side B, keeping its timings separate. Cassette sides are often labeled with different content or an unlabeled continuation, and a single time from the start of the tape can hide which side a passage came from.

Dictator.bot's transcript timer starts at 00:00 for each attached file. A phrase at 02:10 in `tape01-sideA-part02.wav` is at 09:30 + 02:10, or 11:40 on Side A. Keep a log that connects every transcript back to its cassette and side:

| Transcript file | Cassette | Side | Clip starts | Notes |
| --- | --- | --- | --- | --- |
| `tape01-sideA-part01.txt` | tape01 | A | 00:00 | Handwritten label says "Family, summer 1998" |
| `tape01-sideA-part02.txt` | tape01 | A | 09:30 | Name at 11:40 needs checking against the label |

## Transcribe each clip in the browser

Open [Dictator Studio](/studio/) and select **Attach audio** for the first clip. Choose the spoken language if you know it. A music intro or a greeting in another language can confuse automatic detection. Choose **Whisper Tiny** for the smaller first download, or **Base** if you want to compare a short passage before running a whole side. The first use of a model downloads its weights; the [audio file guide](/blog/audio-file-to-text/) covers the format and language controls in more detail.

Press **Transcribe**. When the draft appears, use **Edit transcript** and **Save** for corrections you can already make, then choose **Download transcript** to keep a TXT copy. Repeat for each clip. If a clip is rejected, check its duration and file size before trying a smaller export. If you want to change the format instead of using mono WAV, the [WAV vs MP3 guide](/blog/wav-vs-mp3-for-transcription/) explains the tradeoff.

## Check the transcript before you file it

Old tapes often carry hiss, dropouts, and overlapping voices. Replay each passage that changes a name, date, place, or amount against the audio. Compare handwritten labels with the transcript instead of treating the label as a confirmed date. If the label only says "Summer 1998", put that wording in your log and mark the uncertain parts in the text.

Do not fill an unclear word from context. Mark it and listen again, or leave the gap visible for the person who knows the recording. The [transcript editing guide](/blog/edit-an-audio-transcript/) shows how to flag unclear speech, and the [quote verification guide](/blog/verify-a-quote-against-a-recording/) covers passages you plan to publish. For an interview with several voices, the next step is [labeling the speakers](/blog/label-speakers-in-a-transcript/) before sharing the transcript.

## Sources

- [Audacity Manual: Tips for recording from cassette tape](https://manual.audacityteam.org/man/tips_for_recording_from_cassette_tape.html)
- [Audacity Manual: Tutorial - Connecting Up](https://manual.audacityteam.org/man/tutorial_connecting_up.html)
- [Audacity Manual: Troubleshooting recording with USB turntables or cassette decks](https://manual.audacityteam.org/man/troubleshooting_recording_with_usb_turntables_or_cassette_decks.html)
- [Audacity Manual: WAV Export Options](https://manual.audacityteam.org/man/wav_export_options.html)
- [Audacity Manual: Export Audio dialog](https://manual.audacityteam.org/man/file_export_dialog.html)
- [Dictator.bot audio file checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
