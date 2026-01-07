# 📄 02_TECH_STACK.md - Technology Stack for Auto Captions Plugin

**Version:** 2.0  
**Date:** January 07, 2026  
**Owner:** Technical Architect  
**Status:** Approved for Development  
**Dependencies:** References 01_PRD.md for feature requirements; informs 04_ARCHITECTURE.md and 06_CORE_FEATURES.md.

---

## 1. Architecture Overview

The Auto Captions plugin employs a hybrid architecture optimized for Adobe's extensibility ecosystem, ensuring seamless integration with After Effects (AE) and Premiere Pro (PP). It combines a user-facing CEP panel for UI, a local Node.js backend for heavy processing (e.g., audio extraction and AI transcription), and ExtendScript for direct manipulation of AE/PP's document object model (DOM). This setup minimizes latency, enhances security (local-only processing), and leverages Adobe's native APIs for a "built-in" feel.

### High-Level Diagram

```
┌─────────────────────────────────────────────┐
│       ADOBE AFTER EFFECTS / PREMIERE PRO    │
│  ┌────────────────────────────────────────┐ │
│  │   CEP PANEL (HTML5/CSS3/Vanilla JS)    │ │
│  │  - Preset Grids, Scrubber, Controls    │ │
│  │  - CSInterface Bridge                  │ │
│  └───────────┬────────────────────────────┘ │
│              │                               │
│              ├── CSInterface.evalScript()   │
│              ↓                               │
│  ┌────────────────────────────────────────┐ │
│  │   EXTENDSCRIPT (ES3)                   │ │
│  │  - Layer Creation & Styling            │ │
│  │  - Animation Keyframing                │ │
│  │  - Timeline Integration               │ │
│  └────────────────────────────────────────┘ │
└──────────────┬──────────────────────────────┘
               │ HTTP (localhost:3000)
               ↓
     ┌──────────────────────────┐
     │   NODE.JS BACKEND        │
     │  - Express Server        │
     │  - FFmpeg Audio Extract  │
     │  - Groq API Client       │
     │  - Preset Management     │
     └─────┬──────────────┬─────┘
           │              │
      FFmpeg           Groq API
      (Local Bin)      (Cloud)
```

- **Data Flow**: User selects layer in AE/PP → CEP UI sends request to Node backend → Backend processes audio and transcribes → Returns JSON transcript → ExtendScript generates/styled layers via CSInterface.
- **Key Interfaces**: HTTP for backend comms; evalScript for DOM access.
- **Scalability Notes**: Local-only; handles up to 1GB videos without cloud dependency.

---

## 2. Core Technologies

For each technology, we detail: Component (usage), Technology & Version, Justification (reasons), Alternatives Considered (rejections), Trade-offs (pros/cons), Dependencies (requirements), and Learning Curve (for devs).

### 2.1 Frontend Framework

- **Component**: CEP Panel UI (preset grids, scrubber, previews).
- **Technology**: Vanilla JavaScript (ES6+), HTML5, CSS3.
- **Version**: ES6+ (transpiled to ES5 for CEF compatibility via Babel if needed).
- **Justification**:
  1. Zero overhead: No heavy frameworks reduce bundle size (<100KB), critical for CEP's CEF browser.
  2. Native compatibility: Works seamlessly with Adobe's Chromium Embedded Framework (CEF v118+ in CEP 12).
  3. Performance: Fast rendering for live previews (Canvas for "Abc" thumbnails).
- **Alternatives Considered**: React/Vue (rejected: Adds 100KB+ bloat, compilation steps; not needed for simple UI). Svelte (rejected: Overkill for non-reactive needs).
- **Trade-offs**: Pros: Lightweight, easy debugging. Cons: Manual DOM management; no built-in state handling (use custom stores).
- **Dependencies**: CSInterface.js v9.4+ for Adobe bridging.
- **Learning Curve**: Low (standard web dev skills).

### 2.2 UI Component Library

- **Component**: Buttons, sliders, grids, cards in CEP panel.
- **Technology**: Adobe Spectrum CSS.
- **Version**: v4.0+ (2026 release, with dark mode enhancements).
- **Justification**:
  1. Native AE/PP look: Matches Adobe's design system (#1e1e1e bg, #00a4ff accents) for seamless integration.
  2. Accessibility: Built-in WCAG AA compliance (ARIA labels, keyboard nav).
  3. Efficiency: Lightweight CSS-only; no JS overhead.
- **Alternatives Considered**: Bootstrap/Tailwind (rejected: Doesn't match Adobe's palette; adds unnecessary classes). Custom CSS (rejected: Time-consuming; risks inconsistency).
- **Trade-offs**: Pros: Consistent with AE/PP UI. Cons: Limited customization (override with vars like --spectrum-global-color-blue-400).
- **Dependencies**: None (pure CSS import).
- **Learning Curve**: Low-Medium (familiar to Adobe devs).

### 2.3 Backend Runtime

- **Component**: Local server for audio processing and API calls.
- **Technology**: Node.js.
- **Version**: v20.11 LTS (stable as of 2026; security patches through 2027).
- **Justification**:
  1. CEP integration: Adobe recommends Node for CEP extensions (runs in background via manifest).
  2. Async efficiency: Handles I/O-bound tasks (FFmpeg, HTTP) without blocking UI.
  3. Ecosystem: Rich libs for media (fluent-ffmpeg) and APIs (axios).
- **Alternatives Considered**: Python/Flask (rejected: Heavier install; no native Adobe support). Deno (rejected: Less mature ecosystem for FFmpeg).
- **Trade-offs**: Pros: Fast startup (<1s). Cons: Memory usage for large videos (mitigate with streams).
- **Dependencies**: npm ecosystem; runs on localhost:3000.
- **Learning Curve**: Medium (JS devs adapt quickly).

### 2.4 Web Framework (Backend)

- **Component**: API endpoints for UI-backend comms (e.g., /transcribe, /presets).
- **Technology**: Express.js.
- **Version**: v4.19+ (minimalist, stable).
- **Justification**:
  1. Simplicity: Quick routing for 5-10 endpoints.
  2. Performance: Low overhead for local traffic.
  3. Community: Vast middleware (e.g., body-parser for JSON).
- **Alternatives Considered**: Fastify (rejected: Overkill for small API). Koa (rejected: Less plugins).
- **Trade-offs**: Pros: Easy setup. Cons: Not async-native (use async/await wrappers).
- **Dependencies**: Node.js.
- **Learning Curve**: Low.

### 2.5 Audio Processing Library

- **Component**: Extract audio from AE/PP layers (e.g., MP3 export).
- **Technology**: FFmpeg.
- **Version**: v7.0+ (via fluent-ffmpeg wrapper v2.1).
- **Justification**:
  1. Reliability: Handles all video formats (MP4, MOV) without AE export lags.
  2. Local: No cloud dependency; fast for shorts (<10s extraction).
  3. Integration: Node wrapper simplifies commands (e.g., ffmpeg().input(layer).output('temp.mp3')).
- **Alternatives Considered**: Adobe Media Encoder API (rejected: Slower; requires full export). avconv (rejected: Deprecated).
- **Trade-offs**: Pros: Versatile. Cons: Binary install (bundle in plugin).
- **Dependencies**: Node.js; include FFmpeg bin in extension folder.
- **Learning Curve**: Medium (command-line knowledge).

### 2.6 Transcription API

- **Component**: AI transcription with word-level timestamps.
- **Technology**: Groq Cloud API (Whisper model).
- **Version**: Latest SDK (groq-js v0.3+ as of 2026).
- **Justification**:
  1. Speed: <2s for 1-min audio (vs. OpenAI's 10s+).
  2. Accuracy: 95%+ for noisy shorts; supports 50+ languages.
  3. Cost: $0.02/min (freemium viable).
- **Alternatives Considered**: OpenAI Whisper (rejected: Slower; higher cost). Google Speech-to-Text (rejected: Cloud-only; privacy concerns).
- **Trade-offs**: Pros: Real-time feel. Cons: API key required (encrypt via keytar).
- **Dependencies**: Axios for HTTP; Node.js.
- **Learning Curve**: Low (simple POST requests).

### 2.7 Scripting Language

- **Component**: AE/PP DOM interactions (layer creation, keyframing).
- **Technology**: ExtendScript.
- **Version**: ES3 (Adobe's standard; no updates needed).
- **Justification**:
  1. Native access: Direct API calls (e.g., app.project.activeItem.layers.addText()).
  2. Compatibility: Works across AE/PP 2024-2026.
  3. Efficiency: No overhead for animations (e.g., expressions for karaoke).
- **Alternatives Considered**: UXP Scripts (rejected: Beta in 2026; not stable for AE/PP). AppleScript (rejected: Mac-only).
- **Trade-offs**: Pros: Powerful DOM. Cons: ES3 limits (no async; use callbacks).
- **Dependencies**: CSInterface.js for bridging.
- **Learning Curve**: Medium-High (Adobe-specific syntax).

### 2.8 Build & Bundling Tool

- **Component**: Compile JS/CSS; package ZXP.
- **Technology**: esbuild.
- **Version**: v0.19+ (fast, zero-config).
- **Justification**:
  1. Speed: Builds in <1s vs. Webpack's 5s+.
  2. Simplicity: Handles transpilation, minification.
  3. CEP Fit: Outputs ES5 for older CEF.
- **Alternatives Considered**: Parcel (rejected: Slower for small projects). Rollup (rejected: More config).
- **Trade-offs**: Pros: Minimalist. Cons: Less plugins (sufficient here).
- **Dependencies**: Node.js.
- **Learning Curve**: Low.

### 2.9 Packaging & Signing Tool

- **Component**: Create installable ZXP.
- **Technology**: ZXPSignCmd.
- **Version**: 2026 edition (Adobe-provided CLI).
- **Justification**:
  1. Official: Required for Adobe Exchange submission.
  2. Security: Self-signed certs for distribution.
  3. Automation: Scriptable for CI/CD.
- **Alternatives Considered**: Anastasiy's Manager (rejected: GUI-only; less scriptable).
- **Trade-offs**: Pros: Standard. Cons: Cert management (use free self-sign).
- **Dependencies**: Java (for CLI).
- **Learning Curve**: Medium.

### 2.10 Testing Framework

- **Component**: Unit/integration tests for JS/ExtendScript.
- **Technology**: Jest.
- **Version**: v29.7+.
- **Justification**:
  1. Coverage: Tests UI (jsdom), backend, mocks for ExtendScript.
  2. Speed: Parallel runs.
  3. Ecosystem: Adobe-compatible plugins.
- **Alternatives Considered**: Mocha (rejected: More boilerplate).
- **Trade-offs**: Pros: Easy mocks. Cons: Setup for ExtendScript.
- **Dependencies**: Node.js.
- **Learning Curve**: Low.

---

## 3. Development Environment

- **IDE**: VS Code with extensions (Adobe ExtendScript Debugger, ESLint).
- **Version Control**: Git (GitHub repo for collaboration).
- **CI/CD**: GitHub Actions (build ZXP on push; test matrix for macOS/Windows).
- **Debugging**: Chrome DevTools for CEP; ScriptUI for ExtendScript.
- **Setup Script**: package.json scripts (e.g., "start:panel", "start:backend").

---

## 4. Security & Performance Considerations

- **Security**: Encrypt API keys (node-keytar); validate inputs; sandbox Node.
- **Performance**: Web Workers for previews; stream audio; cache presets.
- **Monitoring**: Sentry for errors (opt-in); basic analytics.

---

## 5. Migration & Future-Proofing

- **To UXP**: Design modular for 2026 migration (Spectrum UXP ready).
- **Updates**: Node v22 LTS in 2027 if stable.

This stack ensures a robust, efficient build aligned with PRD goals. Total deps: <20; setup time: 1 day. Reference for implementation in later docs.
