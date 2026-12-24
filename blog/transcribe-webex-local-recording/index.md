---
slug: "transcribe-webex-local-recording"
title: "How to transcribe a Webex local recording"
description: "Find your local Webex file, convert legacy ARF or WRF recordings, extract browser-ready audio, and transcribe the clips with Dictator.bot."
excerpt: "Webex does not add automatic transcripts to local MP4 recordings. Find the file, check whether it is MP4, ARF, or WRF, extract an audio copy, and transcribe it in clips in your browser."
coverAlt: "A white computer monitor shows two meeting participants and a waveform beside an arrow pointing to a white transcript page with one lime line."
cover: /blog-images/transcribe-webex-local-recording/cover.webp
category: Guides
date: "2026-12-24"
published: true
featured: false
related:
  - transcribe-zoom-recording
  - wav-vs-mp3-for-transcription
---

Check the file extension before you look for a transcript button. Current Webex local recordings are MP4 video files, while older meeting and training recordings can be ARF or WRF. Each format needs a different first step before a browser transcription tool can open the speech.

## Find the local recording and check the audio

Only the meeting or webinar host or cohost can start a recording, and a site administrator must enable local recording for the site. Cisco's recording guide also says everyone in the meeting needs to give consent before recording, summarizing, or transcription begins.

To record the voices, join with **Computer audio** selected. The same guide warns that a recording started with another audio option can still run without sound, so play the beginning and a middle passage before spending time on transcription.

Cisco lists two places to look. For recordings started from within a meeting, the **Find your Webex recordings** page gives `Documents` on Windows and the home folder on Mac as default locations. The **Record a meeting or webinar on your computer** page describes the newer Webex Suite flow, where you can choose a folder or the file goes to your Downloads folder. Check the folder shown when the recording stopped if it is not in either default location. Recordings made in the Webex App also save as MP4 files, and that app does not support WRF local recordings.

Local MP4 recordings do not include transcripts. Cisco's site administration page lists transcriptions among the network recording features that are unavailable with local MP4 recordings, along with chats, participant lists, and shared files. Webex's automatic recording transcripts are configured in User Hub for MP4 recordings, and the feature is available in English only. If the meeting is stored in User Hub, open its recording page first. For a local file, or for an editable copy and a language Webex does not offer, use the browser workflow below.

## Identify the recording format

| File | Where it usually comes from | First step |
| --- | --- | --- |
| `.mp4` | Current local recordings from Webex Meetings and the Webex App | Extract the audio track |
| `.arf` | Older network-based recordings downloaded from a Webex site | Convert to MP4 on Windows |
| `.wrf` | Older local or standalone recordings, including training recordings | Convert to WMV on Windows |

Do not rename an ARF or WRF file to `.mp4`. A renamed file keeps its original contents and still needs its own converter.

## Convert legacy ARF and WRF recordings

Webex's **What Is the Difference Between .MP4, .ARF and .WRF Recording Files?** page describes ARF as the older network-based meeting format and WRF as the older local or standalone format with lower audio and video quality.

For an ARF file, use the **Webex Recording Converter** on Windows. Cisco's conversion guide says macOS cannot convert ARF files to other types. A host account is needed to download the converter from the Webex site under **Support > Downloads > Recorder and Players > Recording and Playback**.

1. Download the ARF file from the Webex site to the computer. If **File > Convert To MP4** is dimmed, the converter expects a downloaded file. Download the recording from the Webex site and select the local copy.
2. Open the converter, choose **File > Convert To MP4**, and select the local ARF file.
3. Choose the save location, enter any requested authentication, and pick the content options. Video quality can be High (8 fps), Medium (5 fps, the default), or Low (3 fps).
4. Choose **Convert now** and wait for the MP4. Keep the ARF original until the new file plays from start to finish.

For a WRF file, Cisco provides the **WRF2WMV Converter** for Windows 7 and later. It converts one or more WRF files to WMV in a batch.

1. Open the installed **Webex Converter** and choose **File > Add**.
2. Browse to the WRF file, select it, and click **OK**.
3. Click **Start Converting** and save the resulting WMV beside the original.

Cisco's WRF2WMV page notes that converting a 4K WRF recording is not supported and that H.264 is affected by a known issue. If the converter fails on your file, ask the host for an MP4 export or check whether a cloud copy exists in User Hub.

## Extract an audio copy for transcription

Dictator.bot accepts files up to 64 MB and 10 minutes long. Its composer lists MP3, WAV, M4A, OGG, WebM, FLAC, and AAC. The attachment check in `src/lib/audio.ts` accepts an audio MIME type or one of those extensions, so an MP4 video from Webex will not attach directly. Extract the audio first.

Dictator.bot decodes the file and converts it to 16 kHz mono before recognition. A 16 kHz, 16-bit mono WAV therefore preserves what the recognizer uses while keeping the file small: about 32 KB per second, or 1.92 MB per minute.

Use FFmpeg to create that WAV from the Webex MP4:

```sh
ffmpeg -n -i webex-local.mp4 -map 0:a:0 -vn -ac 1 -ar 16000 -c:a pcm_s16le webex-local.wav
```

`-map 0:a:0` selects the first audio stream, `-vn` drops the video, `-ac 1` mixes to mono, `-ar 16000` sets the sample rate, and `-c:a pcm_s16le` writes 16-bit PCM WAV. For a converted WRF recording, use the `.wmv` file as the input.

We checked the command on a synthetic 6-second, 640×360 MP4 containing a solid color and a 440 Hz tone, not a Webex recording. FFprobe reported:

```text
codec_name=pcm_s16le
sample_rate=16000
channels=1
duration=6.000000
size=192078
```

The `size` is in bytes. Play the start and end of your export before attaching it. If it is silent, return to the recording and check whether **Computer audio** was selected.

## Split a long meeting into clips

For a recording longer than 10 minutes, cut audio at pauses into files under both limits. This clip plan is an invented example for a 26-minute 40-second local MP4:

| Clip | Source range | Duration | Approximate WAV size |
| --- | --- | --- | --- |
| `webex-clip-01.wav` | 00:00 to 09:30 | 9:30 | 18.2 MB |
| `webex-clip-02.wav` | 09:30 to 19:00 | 9:30 | 18.2 MB |
| `webex-clip-03.wav` | 19:00 to 26:40 | 7:40 | 14.7 MB |

Export the second clip directly from the MP4:

```sh
ffmpeg -n -i webex-local.mp4 -ss 00:09:30 -t 00:09:30 -map 0:a:0 -vn -ac 1 -ar 16000 -c:a pcm_s16le webex-clip-02.wav
```

Keep `-ss` and `-t` before the audio output options as shown. Adjust the three timestamps for your recording and note the source start for every clip. The [long recording guide](/blog/transcribe-long-audio/) covers choosing cut points and joining the text afterward.

## Transcribe the clips in Dictator Studio

1. Open [Dictator Studio](/studio/) and choose **Attach audio** for the first WAV clip.
2. Set **Spoken language** if you know it. Auto-detect compares languages from up to the first 30 seconds, so a greeting or music at the start can lead it to the wrong language.
3. Pick a model and press **Transcribe**. Whisper Tiny downloads about 41 MB, Whisper Base about 77 MB, and the English-only Whisper Tiny.en is also 41 MB. Moonshine Tiny is about 28 MB for English. The first run downloads the selected model; a Web Worker processes the audio in the browser, and transcripts stay in local site storage.
4. When the text appears, play the clip and correct names, numbers, dates, and negations. Use **Edit transcript** and **Save**, then choose **Download transcript** for a TXT copy.

Repeat for each clip, and name each exported TXT file after its clip. Dictator.bot's timer starts at `00:00` for each attached file. A phrase at `02:10` in `webex-clip-02.wav` is at `09:30 + 02:10`, or `11:40` in the original recording. The [audio file guide](/blog/audio-file-to-text/) explains attachment errors and model controls in more detail.

## Check the transcript and keep a record

A local Webex recording is a mixed audio track, so the transcript does not identify who said which line. Use the [speaker labeling guide](/blog/label-speakers-in-a-transcript/) to add names only where the voice or meeting notes support the attribution. Mark overlapping speech and unclear words instead of assigning them by context.

Check each person's name, the date, any amount or deadline, and every decision against the audio. The [transcript editing guide](/blog/edit-an-audio-transcript/) shows how to flag unclear passages. If the transcript will become meeting notes, the [meeting minutes guide](/blog/turn-transcript-into-meeting-minutes/) separates decisions and action items from discussion. For a recording with personal details, make a separate checked copy with the [redaction guide](/blog/redact-a-transcript-before-sharing/) before sending it.

Keep a short log beside the files so another person can trace each clip:

```text
Meeting and date:
Host or owner:
Local Webex file and format (MP4 / ARF / WRF):
Converted file:
Audio clips and start offsets:
Browser model and spoken language:
Names, dates, and numbers checked against audio:
Unclear passages (clip time and original time):
Exported transcript files:
```

Keep the original Webex file and the extracted clips until the transcript has been checked and shared. Local MP4 recordings omit the chat, participant list, and shared files, so keep the meeting invite or notes beside the transcript if you need attendance or attachments.

## Sources

- [Webex Help Center: Record a meeting or webinar on your computer](https://help.webex.com/en-us/article/jfgavq/Webex-Record-a-meeting-or-webinar-on-your-computer)
- [Webex Help Center: Find your Webex recordings](https://help.webex.com/en-us/article/nuwqxdab/Find-your-Webex-recordings)
- [Webex Help Center: Enable Local Recordings in Cisco Webex Site Administration](https://help.webex.com/en-us/article/5eg60b/Enable-Local-Recordings-in-Cisco-Webex-Site-Administration)
- [Webex Help Center: Enable local recordings in Webex App](https://help.webex.com/article/cwzxrl/Enable-local-recordings-in-Webex-App)
- [Webex Help Center: Create recording transcripts in meetings and webinars](https://help.webex.com/en-us/article/n18892z/Create-recording-transcripts-in-meetings-and-webinars)
- [Webex Help Center: Convert an ARF recording to MP4 format](https://help.webex.com/en-us/article/p62zmq/Convert-an-ARF-recording-to-MP4-format)
- [Webex Help Center: Install the Webex Recording Converter](https://help.webex.com/en-us/article/n4ehi3bb/Install-the-Webex-Recording-Converter)
- [Webex Help Center: WRF2WMV Converter](https://help.webex.com/en-us/article/WBX000026388/WRF2WMV-Converter)
- [Webex Help Center: What Is the Difference Between .MP4, .ARF and .WRF Recording Files?](https://help.webex.com/en-us/article/WBX47730/What-Is-the-Difference-Between-MP4-ARF-and-WRF-Recording-Files)
- [FFmpeg documentation](https://ffmpeg.org/ffmpeg.html)
- [Dictator.bot audio limits and decoding checks](https://github.com/rusakoff/dictator/blob/main/src/lib/audio.ts)
- [Dictator.bot README: models, formats, limits, and browser processing](https://github.com/rusakoff/dictator/blob/main/README.md)
