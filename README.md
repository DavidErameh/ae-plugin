# Auto Captions

**AI-powered captioning plugin for Adobe After Effects & Premiere Pro.** Auto Captions turns raw video audio into fully styled, animated captions — without leaving your timeline. Built for short-form editors who need broadcast-quality captions in minutes, not hours.

> 🚧 **Status:** MVP — core captioning pipeline is working, styling/animation library and polish in active progress.

---

## The Problem

Manual captioning is one of the most tedious parts of short-form video editing — creators regularly lose 20–45 minutes per video hand-timing subtitles, fixing punctuation, and rebuilding the same animated caption style over and over. Existing tools force a choice: fast built-in transcription with weak styling (Premiere's native Speech-to-Text), or feature-rich standalone apps (CapCut, Descript) that pull you out of your NLE entirely. Editors have been vocal about wanting this natively inside AE/Premiere — not another external website.

## What It Does

Auto Captions runs as a native panel inside AE and Premiere Pro:

1. **Select** a video layer or sequence
2. **Extract** audio locally via FFmpeg
3. **Transcribe** with Groq's Whisper API — word-level timestamps, fast enough to feel instant
4. **Style** captions from a visual preset library (neon, glitch, bold, and more), with live canvas previews
5. **Animate** with a preset library (word-pop, flip down, blur erase, karaoke-style reveals) and a dual-handle scrubber for precise in/out timing
6. **Apply** — timed text layers are generated directly on your timeline, fully editable like any other layer

No scripting knowledge needed, no leaving the app.

---

## Key Features

- 🎙️ **Fast, accurate transcription** — Groq-powered Whisper with word-level timestamps
- 🎨 **Style preset library** — browsable, categorized presets with live previews
- ✨ **Animation library** — word-level timed effects, including karaoke-style pop-in
- 🎬 **Native layer generation** — creates real, editable text layers via ExtendScript, not burned-in video
- 📦 **Batch processing** — caption multiple clips in one pass
- 🔄 **Community presets** — export/import custom styles as shareable preset files
- 🌍 **Multi-language support** *(in progress)*
- 📝 **In-panel transcript editor** *(in progress)*

---

## Why It's Different

Most competitors force a tradeoff between speed, native integration, and animation quality:

| | Auto Captions | Typical competitors |
|---|---|---|
| Native AE/Premiere panel | ✅ | Rarely (most are standalone apps) |
| Word-level animated captions | ✅ | Limited or none |
| Transcription speed (1-min clip) | Under 2 min | 3–10 min |
| Editable native text layers | ✅ | Often burned-in/flattened |
| Community preset sharing | ✅ | Rare |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Panel UI | HTML / CSS / JS (CEP panel, UXP migration planned) |
| Transcription | Groq Whisper API, with local Whisper fallback |
| Audio processing | FFmpeg (local) |
| AE/Premiere bridge | ExtendScript |
| Backend | Local Node.js server |

---

## Roadmap

- [x] Core transcription pipeline (FFmpeg + Groq)
- [x] Layer generation via ExtendScript
- [ ] Full style + animation preset libraries (20+ / 15+)
- [ ] In-panel transcript editor
- [ ] Multi-language support
- [ ] SRT import/export
- [ ] Public release on Adobe Exchange / aescripts

---

## License

MIT
