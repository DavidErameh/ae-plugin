# 📋 PRD - Auto Captions Plugin for Adobe After Effects and Premiere Pro

**Version:** 2.0  
**Status:** Implementation Ready  
**Date:** January 07, 2026  
**Owner:** Product Team  
**Contributors:** AI Architect (Grok 4), Development Leads  
**Approval:** Pending Stakeholder Review

---

## 1. Executive Summary

### Elevator Pitch

Auto Captions is a seamless, AI-powered plugin for Adobe After Effects (AE) and Premiere Pro (PP) that automates the generation, styling, and animation of captions from video audio. Leveraging Groq's ultra-fast Whisper API for transcription, it transforms manual captioning workflows—often taking 15-45 minutes per minute of video—into a 3-click process under 5 minutes. Designed for short-form content creators (e.g., TikTok edits, Reels, YouTube Shorts), it integrates natively into AE/PP panels, feeling like a built-in feature with visual preset grids, animation libraries, and timeline scrubbers for precise word-level timing.

### Key Value Proposition

- **Speed & Efficiency**: Transcribe, style, and animate captions in <5 minutes for 1-minute clips, vs. competitors' 10+ minutes.
- **Native Integration**: Mimics AE/PP's Essential Graphics panel with dark-theme UI, ExtendScript for layer creation, and UXP-ready for future-proofing.
- **Customization**: 20+ style presets (e.g., neon, glitch) and 15+ animation presets (e.g., flip down, blur erase) with live previews, plus community import/export.
- **Monetization**: Freemium model—free basic transcription (10 min/month), $29 one-time pro unlock for unlimited customs and animations.
- **Differentiation**: Word-level karaoke effects, batch processing, and error-free styling (no "colors won't change" bugs, as reported in user feedback).

### Target Market & Personas

- **Market Size**: Video editing software market projected at $1.2B by 2026 (Statista); short-form content creators (100M+ on TikTok/YouTube) face captioning bottlenecks.
- **Personas**:
  - **Freelance Editor (Alex, 28)**: Edits 5-10 shorts/day; needs fast, customizable captions to boost retention (e.g., word-pop animations increase watch time by 45s per post, per user data).
  - **Social Media Agency (Jordan, 35)**: Manages batch videos; requires integration without workflow disruption.
  - **Hobbyist Creator (Sam, 22)**: Budget-conscious; values free tier and easy presets.

### Success Metrics (90 Days Post-Launch)

| Metric                | Target                                      | Measurement                            |
| --------------------- | ------------------------------------------- | -------------------------------------- |
| **Downloads**         | 10,000+                                     | Adobe Exchange/aescripts.com analytics |
| **Active Users**      | 2,000+ MAU                                  | In-plugin telemetry (opt-in)           |
| **Conversion Rate**   | 15% free-to-pro                             | Purchase tracking via Gumroad          |
| **User Satisfaction** | NPS 70+; 4.5+ stars                         | Reviews on aescripts/Reddit            |
| **Performance**       | <5% error rate; 95%+ transcription accuracy | Logs and user reports                  |
| **Revenue**           | $10,000+                                    | Pro unlocks (target 350 sales @ $29)   |

---

## 2. Problem Statement

### Pain Points

- **Manual Workflow Inefficiency**: Creators spend 20-45 minutes editing captions per video (e.g., X user @VCTF\_ reports "tedious process" for minimal words/subtitle). Built-in PP Speech-to-Text is basic but requires manual tweaks for commas, timing, and styles.
- **Lack of Integration**: Existing tools (e.g., CapCut, Descript) force workflow switches; users want in-app plugins (e.g., @binkedx0 on X: "I want a plugin for AE/Premiere... not some website").
- **Customization Gaps**: Auto-generated captions lack engaging animations (e.g., word-by-word pops boost watch time by 45s, per @thiojoe). Delays in caption appearance feel "sluggish" (@Jam2go).
- **Accuracy & Reliability**: Transcription errors in noisy audio; competitors like AutoCut have limits (e.g., 20 hours/mo on Cutback).
- **Market Gaps**: 2026 trends show demand for AI plugins (YouTube: "Best AI Plugins for Premiere Pro 2026"), but few offer AE-specific animations or community presets.

### User Stories

1. As a freelance editor, I want one-click transcription and styling so I can focus on creative edits.
2. As an agency manager, I want batch processing for multiple clips to scale production.
3. As a hobbyist, I want free basic features with pro upgrades for advanced animations.
4. As a power user, I want editable presets and word-level timing to match video pacing.
5. As a beginner, I want visual previews to avoid trial-and-error.

### Jobs-to-be-Done

- Transcribe audio accurately and quickly.
- Apply professional styles/animations without scripting knowledge.
- Edit and refine captions in-app for retention-optimized shorts.

---

## 3. Solution Overview

### How It Works

Auto Captions runs as a CEP panel (with UXP migration path) in AE/PP:

1. Select video layer/sequence.
2. Auto-extract audio via local FFmpeg.
3. Transcribe with Groq Whisper (word-level timestamps).
4. Generate timed text layers with selected style/animation presets.
5. Preview and adjust via scrubber; apply to timeline.

### Unique Differentiators

- **Vs. Competitors**: Faster than AutoCut (2-5 min vs. 10+); more presets than AEJuice (20+ vs. 10); native AE animations unlike CapCut.
- **Tech Edge**: Groq's speed (real-time for shorts); ExtendScript for error-free layer creation.
- **Community Focus**: .accpreset export for sharing (e.g., on Reddit/Aescripts).

### High-Level Architecture

- **UI**: HTML/CSS/JS panel with grids (style: 7x4 cards; animation: 5x3 cards) and scrubber.
- **Backend**: Node.js local server for FFmpeg/Groq.
- **Bridge**: ExtendScript for AE/PP DOM interactions.

---

## 4. Feature Requirements

### Must-Have (P0)

1. **Audio Extraction & Transcription**

   - Priority: Must-Have
   - User Story: As an editor, I want automatic transcription so I don't manually type subtitles.
   - Acceptance: 95%+ accuracy; <2 min for 1-min clip; word-level timestamps.
   - Constraints: Local processing; Groq API fallback to local Whisper if offline.

2. **Visual Style Preset Library**

   - Priority: Must-Have
   - User Story: As a creator, I want browsable presets with previews to quickly style captions.
   - Acceptance: 20+ presets (e.g., neon, bold); grid with "Abc" canvases; categories (Trending/Default/All); download/import .accpreset.
   - Constraints: Live renders via Canvas; responsive to panel width.

3. **Animation Preset Library**

   - Priority: Must-Have
   - User Story: As an animator, I want timed effects to engage viewers.
   - Acceptance: 15+ presets (e.g., Flip Down, Blur Erase); grid with "ABC123" previews; dual-handle scrubber for in/out points (cyan-pink gradient).
   - Constraints: Keyframe generation via ExtendScript; snap to words.

4. **Layer Generation & Application**

   - Priority: Must-Have
   - User Story: As a user, I want auto-created text layers synced to audio.
   - Acceptance: Batch for multi-clips; editable in timeline; karaoke (word-pop) support.
   - Constraints: Compatible with AE 2024-2026, PP sequences.

5. **Progress & Error Handling**
   - Priority: Must-Have
   - User Story: As a user, I want feedback during processing.
   - Acceptance: Real-time bar; actionable errors (e.g., "No audio detected—retry?").

### Should-Have (P1)

6. **Transcript Editor**

   - User Story: As an editor, I want in-panel edits for accuracy.
   - Acceptance: Inline corrections; auto-reapply to layers.

7. **Multi-Language Support**

   - User Story: As a global creator, I want non-English transcription.
   - Acceptance: Detect/auto-translate; 50+ languages via Groq.

8. **SRT Export/Import**
   - User Story: As an agency, I want file compatibility.
   - Acceptance: Export timed SRT; import for styling.

### Nice-to-Have (P2)

9. **Speaker Diarization**: Auto-label speakers.
10. **Advanced Analytics**: Retention insights from caption styles.

---

## 5. Competitive Analysis

| Feature                   | Auto Captions       | AutoCut      | AEJuice Subtitles | Submachine | Caption Burner | Premiere Built-in |
| ------------------------- | ------------------- | ------------ | ----------------- | ---------- | -------------- | ----------------- |
| **Price**                 | Free + $29 one-time | $20/mo       | Free (10 min/mo)  | $8/mo      | $49 one-time   | Included          |
| **Auto-Transcription**    | ✅ (Groq)           | ✅           | ✅                | ✅         | ❌             | ✅ (Adobe Sensei) |
| **AE Native Integration** | ✅                  | ❌           | ✅                | ✅         | ✅             | ✅ (PP only)      |
| **Visual Presets**        | ✅ (20+)            | ✅ (Limited) | ✅ (10)           | ❌         | ❌             | ✅ (Basic)        |
| **Animation Library**     | ✅ (15+)            | ✅           | ❌                | ❌         | ✅             | ❌                |
| **Word-Level Timing**     | ✅                  | ✅           | ✅                | ✅         | ❌             | ✅                |
| **Batch Processing**      | ✅                  | ✅           | ❌                | ✅         | ❌             | ✅                |
| **Speed (1-min clip)**    | <2 min              | 5-10 min     | 3-5 min           | 5 min      | Manual         | 2-5 min           |
| **Community Presets**     | ✅ (Import/Export)  | ❌           | ❌                | ❌         | ❌             | ❌                |

**Insights**: We excel in AE-specific animations and speed; address user complaints (e.g., "tedious edits" in competitors) with visual tools.

---

## 6. User Experience Requirements

- **Onboarding**: 3-step wizard (install, API key, first caption).
- **UI Guidelines**: Dark theme (#1e1e1e bg, #00a4ff accents); 3-click max (select > preset > apply).
- **Accessibility**: WCAG 2.1 AA (keyboard nav, ARIA); color contrast AAA.
- **Error Messages**: Friendly (e.g., "Audio too noisy? Try enhancing first.").

---

## 7. Non-Functional Requirements

- **Performance**: <5 min for 45-min video; handle 1GB+ files.
- **Reliability**: 99% uptime; graceful offline fallback.
- **Security**: Encrypt API keys; no data logging.
- **Compatibility**: AE/PP 2024-2026; macOS 14+/Windows 11+.
- **Scalability**: Support 100+ layers without lag.

---

## 8. Out of Scope (V1)

- Cloud processing (local-only for privacy).
- Mobile app.
- Integration with other Adobe apps (e.g., Photoshop).
- Advanced NLP (e.g., sentiment-based styles).

---

## 9. Roadmap to Finished Product

### Phase 1: Foundation (Weeks 1-2, Now - Jan 21, 2026)

- Setup dev environment (CEP boilerplate).
- Build core transcription pipeline (FFmpeg + Groq).
- Milestone: Basic audio-to-text demo.

### Phase 2: Core Features (Weeks 3-6, Jan 22 - Feb 18)

- Implement UI grids and scrubber.
- Add preset libraries and layer generation.
- Internal testing; fix bugs (e.g., styling failures).
- Milestone: MVP with 10 presets; end-to-end captioning.

### Phase 3: Polish & Enhancements (Weeks 7-9, Feb 19 - Mar 11)

- Add editor, batch, multi-lang.
- User beta (20 testers via Reddit/X).
- Optimize performance; accessibility audit.
- Milestone: Pro features complete; 95% test coverage.

### Phase 4: Launch & Iteration (Weeks 10-12, Mar 12 - Apr 1)

- Build ZXP; sign/submit to Adobe Exchange/aescripts.
- Marketing: Tutorials on YouTube/Reddit; X campaigns.
- Post-launch: Monitor metrics; V1.1 (diarization).
- Milestone: Public release; achieve 5,000 downloads.

**Total Timeline**: 12 weeks to finished V1.  
**Budget Estimate**: $5,000 (dev tools, API credits, marketing).  
**Risks**: API rate limits (mitigate with caching); UXP shift (prepare migration docs).

---

This PRD serves as the blueprint from ideation to launch. Next steps: Review with team, initiate development. Let's build the ultimate captioning tool! 🚀
