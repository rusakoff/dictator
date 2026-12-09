---
slug: "browser-microphone-not-working"
title: "Microphone not working in your browser? Check these three settings"
description: "Fix a browser microphone by checking the website permission, system input, and a short test recording before transcribing."
excerpt: "Test the microphone in your system sound settings first. If it picks up speech there, check the website’s microphone permission and start a fresh test recording."
coverAlt: "A microphone beside a browser window and an open padlock"
cover: /blog-images/browser-microphone-not-working/cover.webp
category: Guides
date: "2026-12-09"
published: true
featured: false
related:
  - audio-file-to-text
  - on-device-transcription
---

A browser can show that a microphone is allowed while still listening to the wrong input. Write down what happens when you tap **Record**. A permission message, a silent recording, and a recording that will not transcribe call for different checks.

## Test the input outside the browser

Open the system sound settings and select the microphone you intend to use. Speak in a normal voice while watching the input indicator. If it stays flat, check the physical mute switch, reconnect the microphone, and compare its response with the built-in mic. For headphones, test the microphone specifically. Being able to hear sound through them only confirms the output works.

If the system picks up your voice, leave those settings alone and look at which input the browser is using. Chrome provides a microphone selector under its site settings. This matters when an external webcam or headset exposes another microphone that works but is far from you.

## Check the permission for this website

1. Open the trusted HTTPS address directly. For Dictator.bot, use [Studio](/studio/).
2. In Chrome on desktop, open the site information control to the left of the address and check the microphone permission. If the site was blocked, allow it or reset the permission so Chrome can ask again. If the site control is missing, find **Microphone** under **Settings → Privacy and security → Site settings**.
3. Refresh the page and press **Record** again. Speak a short sentence so you know what to listen for.

On a Mac, also check whether the system allows the browser itself to use the microphone. A website permission applies inside the browser, and the operating system maintains its own permission for the app. A managed work browser may leave the control unavailable. Use an approved recording app or ask the administrator in that case.

## Separate silence from a transcription error

When the waveform reacts to your voice, press **Stop and transcribe** and listen to the audio if the player is available. If the recording is audible but the text is wrong, microphone access worked. Check which spoken language and model you selected. A first run can also spend time loading the model before recognition starts.

If recording remains unavailable, save a short sample in a recorder you trust, then try **Attach audio**. That is a useful diagnostic because it bypasses microphone access while still testing decoding and transcription. [Convert a saved audio file to text](/blog/audio-file-to-text/).

A test sentence such as “The blue folder arrives on Thursday” gives you three things to check in the saved result: the color, the object, and the day. Confirm playback before recording anything hard to repeat.

## Sources

- [Chrome's microphone and site permission guide](https://support.google.com/chrome/answer/2693767?hl=en)
- [MDN documentation on microphone access and secure contexts](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- [Dictator.bot recording implementation](https://github.com/rusakoff/dictator/blob/main/src/lib/use-recorder.ts)
