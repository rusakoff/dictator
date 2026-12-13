# Dictator.bot search intent map

Research snapshot from December 7, 2026. Each indexable route has one main reader task. The queries below describe intent. They do not represent measured search volumes or rankings.

| URL | Primary query | Related wording | Reader task |
| --- | --- | --- | --- |
| `/` | speech to text online | browser dictation tool, AI voice dictation | Start recording or attach audio right away. |
| `/blog/` | Dictator.bot blog | Dictator guides | Browse the project's transcription guides. |
| `/blog/audio-file-to-text/` | how to convert an audio file to text | how to transcribe MP3, WAV or M4A to TXT | Prepare an existing file, run transcription, and save the result. |
| `/blog/transcribe-long-audio/` | how to transcribe a long audio recording | transcribe long audio in sections, split audio for transcription, combine transcript parts | Cut a long recording into clips within the file limits, transcribe each one, and join the text while preserving original playback times. |
| `/blog/transcribe-iphone-voice-memos/` | how to transcribe iPhone Voice Memos | Voice Memos transcript, export a Voice Memo to Files | Find Apple's transcript or export a memo in a form a browser can open. |
| `/blog/on-device-transcription/` | how on-device transcription works | local audio transcription, browser transcription privacy | Trace what is downloaded, where audio is processed, and what is stored. |
| `/blog/local-vs-cloud-transcription/` | local vs cloud transcription | offline vs online transcription, on-device vs cloud speech to text, when to use local transcription | Choose a processing route for a specific recording by audio path, device and network requirements, time to usable text, and required features. |
| `/blog/whisper-tiny-vs-base/` | Whisper Tiny vs Base | Whisper Tiny and Base model size, compare Whisper models | Choose which model to try and compare the results on the same recording. |
| `/blog/whisper-tiny-vs-tiny-en/` | Whisper Tiny vs Whisper Tiny.en | Whisper Tiny vs Tiny.en English dictation, English-only Whisper Tiny, Tiny.en names and omissions | Compare same-size multilingual and English-only Tiny on three shared English clips, inspect exact name and omission errors, and separate measured recognition from load-to-ready time. |
| `/blog/whisper-tiny-en-vs-moonshine-tiny/` | Whisper Tiny.en vs Moonshine Tiny | Moonshine Tiny vs Whisper Tiny.en, English voice note transcription latency, missed words in short voice notes | Choose which English model to try for a quick note using time to text after preload, first and cached load times, and transcripts checked for missed instructions. |
| `/blog/moonshine-tiny-vs-base/` | Moonshine Tiny vs Moonshine Base | Moonshine Tiny vs Base for English transcription, Moonshine Base proofreading, Moonshine Tiny and Base load time | Decide whether Base is worth the extra wait by comparing the edits each model leaves on four shared English recordings. |
| `/blog/browser-microphone-not-working/` | browser microphone not working | Chrome microphone permission, browser microphone blocked | Find whether the failure is at the device, browser permission, or recording stage. |
| `/blog/edit-an-audio-transcript/` | how to proofread and edit an audio transcript | check an AI transcript, mark unclear speech in a transcript | Check and edit existing transcript text against the recording. |
| `/blog/transcribe-zoom-recording/` | how to transcribe a local Zoom recording | transcribe Zoom M4A, Zoom audio-only recording to text | Select the correct Zoom audio track and preserve a usable record of the meeting. |
| `/blog/transcribe-bilingual-audio/` | how to transcribe bilingual audio | transcribe two languages in one recording, code-switching transcript | Preserve the spoken language of each passage and track places a model may mistranscribe. |
| `/blog/clean-noisy-audio-for-transcription/` | how to clean noisy audio before transcription | reduce background noise for transcription, Audacity voice cleanup | Test whether cleanup helps a spoken passage and select the clearest copy to transcribe. |
| `/blog/label-speakers-in-a-transcript/` | how to label speakers in a transcript | speaker tags in interview transcript, unidentified speaker label | Distinguish voices in a transcript and preserve uncertainty about attribution. |
| `/blog/wav-vs-mp3-for-transcription/` | WAV vs MP3 for transcription | best audio format for transcription, PCM WAV browser decoding | Choose whether to use the original file or change its format for compatibility and size. |
| `/blog/turn-transcript-into-meeting-minutes/` | how to turn a transcript into meeting minutes | extract action items from transcript, meeting minutes from transcript | Turn a verified transcript into a concise record of decisions, owners, dates, and unresolved items. |
| `/blog/turn-transcript-into-captions/` | how to turn a transcript into SRT captions | convert TXT transcript to SRT, make WebVTT captions from transcript | Add accurate start and end times to transcript text and create a valid caption file. |
| `/blog/redact-a-transcript-before-sharing/` | how to redact a transcript before sharing | remove personal information from transcript, redact interview transcript | Produce and verify a separate transcript copy for a specific audience. |
| `/blog/save-browser-transcripts/` | how to save browser transcripts before clearing site data | export browser transcript to TXT, back up Dictator.bot chats | Move transcript text out of browser storage and verify a usable copy before losing access to site data. |
| `/blog/extract-audio-from-video-for-transcription/` | how to extract audio from video for transcription | export audio from MP4 to transcribe, convert video speech to WAV | Produce and verify an audio-only file from the correct track of a video. |
| `/blog/fix-transcript-in-wrong-language/` | transcript in wrong language | speech to text wrong language, Whisper auto-detect wrong language | Diagnose and correct a language mismatch on a mostly single-language recording. |
| `/blog/verify-a-quote-against-a-recording/` | how to verify a quote from a transcript | check interview quote against audio, verify transcript quote timestamp | Confirm one quotation for publication, preserving attribution and source context. |
| `/blog/troubleshoot-transcription-model-loading/` | transcription model stuck loading in browser | speech to text model won't download, Dictator.bot preload model failure | Isolate model startup from audio decoding and recognizer problems using an observable test. |

The site home serves people who want to run the tool. The general file guide answers how to work with an existing recording. The long-recording guide covers selecting export ranges, checking joins, and converting clip times back to the original recording. Keep the Voice Memos article focused on Apple's transcript and the transfer from Voice Memos to Files. Keep the model comparison focused on choosing a model, and use the privacy guide for network and storage details. The local-versus-cloud guide helps choose a route for one recording; its provider-specific conditions support that choice rather than repeat the Dictator.bot storage guide. The editing guide begins with a completed draft.

`/studio/` is the app route. It carries `noindex,follow` and is omitted from the sitemap. Blog posts can link directly to it when the reader is ready to act.

The Tiny vs Tiny.en article is prepared for December 4, 2026, with a December 3 test. Its query covers English specialization at the Tiny size, with original transcripts, timing data and downloadable test inputs. Tiny vs Base remains the guide to choosing between two multilingual model sizes. The three-clip synthetic sample does not establish a general accuracy or speed ranking.

The December 7 Tiny.en vs Moonshine Tiny comparison asks how quickly a short English note turns into usable text and whether the last instruction survives. The December 4 test pairs four new clips and exact transcripts with browser click-to-text timings and cache records.

The December 8 Moonshine Tiny vs Moonshine Base comparison asks whether moving up a size in the same model family reduces the corrections needed for ready-to-use English text. The December 7 test provides four new WAVs, matching reference scripts, unedited transcripts, and separate preload and recognition timings. It leaves proofreading time unquantified.

The research used public search results to distinguish tutorials, product pages, Apple support queries, model comparisons, and editorial guidance. No Search Console, Wordstat, or account-level keyword data was used. The article sources document technical and product claims.
