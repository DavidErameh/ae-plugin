# 📄 04_ARCHITECTURE.md - System Architecture for Auto Captions Plugin

**Version:** 2.0  
**Date:** January 07, 2026  
**Owner:** Technical Architect  
**Status:** Approved for Implementation

> **🔗 This is the central architecture document that connects all feature implementations.**

---

## Document Dependencies

| Relationship  | Documents                                                                                                                               |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Builds On** | [01_PRODUCT_OVERVIEW.md](./01_PRODUCT_OVERVIEW.md) (requirements), [02_TECH_STACK.md](./02_TECH_STACK.md) (technologies)                |
| **Informs**   | [06_CORE_FEATURES.MD](./06_CORE_FEATURES.MD) (summary), [AUTO_CAPTIONS_CORE_FEATURES/](./AUTO_CAPTIONS_CORE_FEATURES/) (detailed specs) |
| **Related**   | [05_DEPLOYMENT.md](./05_DEPLOYMENT.md) (build/release), [03_DESIGN.MD](./03_DESIGN.MD) (UI/UX)                                          |

**Purpose:** This document provides a comprehensive system design for the Auto Captions plugin, including components, data flows, interfaces, error handling, performance targets, security, testing strategies, and deployment considerations. It ensures the plugin integrates seamlessly with Adobe After Effects (AE) and Premiere Pro (PP) as a native-feeling extension, leveraging CEP (Common Extensibility Platform) v12 for stability in 2026.

---

## 1. System Overview

Auto Captions is a hybrid extension built on Adobe's CEP architecture, which uses HTML5/JavaScript for the user interface and ExtendScript for host application interactions. The plugin adds a custom panel to AE/PP, enabling AI-driven caption generation from video audio. It processes audio locally for privacy and speed, transcribes via Groq API, and generates styled/animated text layers directly in the timeline.

### Key Architectural Principles

- **Modularity**: Separate UI (client), backend (Node.js server), and scripting (ExtendScript) for maintainability.
- **Seamless Integration**: Mimics AE/PP's native panels (e.g., Essential Graphics) using Adobe Spectrum CSS and ExtendScript APIs.
- **Local-First**: All heavy processing (audio extraction, preset rendering) occurs locally to minimize latency (<5s for shorts).
- **Future-Proofing**: Designed with UXP migration in mind (CEP to UXP bridge; modular JS for easy porting, as per Adobe's 2026 guidelines).
- **Scalability**: Handles 1GB+ videos; supports batch processing without overwhelming AE/PP's DOM.
- **Security**: No cloud uploads; encrypted API keys; sandboxed Node.js.

### High-Level Components

1. **CEP Panel (Client-Side)**: HTML/JS/CSS UI for preset grids, scrubber, and controls.
2. **Node.js Backend**: Local server for audio processing and Groq API calls.
3. **ExtendScript Layer**: JSX scripts for AE/PP DOM manipulation (layer creation, keyframing).
4. **External Services**: Groq API (transcription); FFmpeg (binary for audio extraction).

### Architecture Diagram (Mermaid)

```mermaid
graph TD
    A[User in AE/PP] -->|Select Layer| B[CEP Panel UI]
    B -->|User Input (Preset Select, Apply)| C[CSInterface.js Bridge]
    C -->|evalScript()| D[ExtendScript JSX]
    D -->|DOM Access| E[AE/PP Timeline/Layers]
    B -->|HTTP Request| F[Node.js Backend Server]
    F -->|Extract Audio| G[FFmpeg Binary]
    F -->|Transcribe| H[Groq Cloud API]
    H -->|JSON Transcript| F
    F -->|Response| B
    D -->|Apply Styles/Animations| E
    subgraph "Adobe Host App"
        B[CEP Panel]
        C
        D
        E
    end
    subgraph "Local Backend"
        F
        G
    end
    subgraph "Cloud"
        H
    end
```

- **Data Flow Example**: User selects preset → UI sends HTTP to backend for transcription → Backend returns timestamps → UI calls evalScript to generate layers → ExtendScript applies animations.

---

## 2. Detailed Component Specifications

### 2.1 CEP Panel (Frontend)

- **Tech**: Vanilla JS (ES6+), HTML5, CSS3 with Adobe Spectrum v4.0+.
- **Location**: `/host/` folder (index.html, app.js, styles.css).
- **Responsibilities**:
  - Render visual grids: Style presets (7x4 cards, 110x95px, "Abc" Canvas previews); Animation presets (5x3 cards, "ABC123" previews).
  - Implement dual-handle scrubber (HTML range inputs with CSS gradient: cyan #00d4ff to pink #ff006e).
  - Handle user interactions: Preset selection (hover/lift effects), apply button.
  - Communicate: Use CSInterface.evalScript() for ExtendScript calls; Axios for backend HTTP.
- **Key Interfaces**:
  - `CSInterface` instance: `var cs = new CSInterface(); cs.evalScript('generateLayers($transcript)', callback);`
  - Event listeners: Button clicks trigger flows.
- **Manifest.xml Configuration** (from CEP guide):
  ```xml
  <ExtensionManifest ExtensionBundleId="com.xai.autocaptions" Version="1.0" ExtensionBundleVersion="1.0">
    <ExtensionList>
      <Extension Id="com.xai.autocaptions.panel" Version="1.0"/>
    </ExtensionList>
    <DispatchInfoList>
      <Extension Id="com.xai.autocaptions.panel">
        <DispatchInfo>
          <Resources>
            <MainPath>./host/index.html</MainPath>
            <ScriptPath>./jsx/main.jsx</ScriptPath>
            <CEFCommandLine>
              <Parameter>--enable-nodejs</Parameter>
            </CEFCommandLine>
          </Resources>
          <Lifecycle>
            <AutoVisible>true</AutoVisible>
          </Lifecycle>
          <UI>
            <Type>Panel</Type>
            <Menu>Auto Captions</Menu>
            <Geometry>
              <Size><Height>500</Height><Width>350</Width></Size>
              <MaxSize><Height>800</Height><Width>600</Width></MaxSize>
              <MinSize><Height>400</Height><Width>280</Width></MinSize>
            </Geometry>
          </UI>
        </DispatchInfo>
      </Extension>
    </DispatchInfoList>
  </ExtensionManifest>
  ```
- **Best Practices**: Lazy-load previews; use Web Workers for Canvas rendering to avoid UI blocks.

### 2.2 Node.js Backend

- **Tech**: Node v20.11, Express v4.19, fluent-ffmpeg v2.1, axios v1.6.
- **Location**: `/server/` (index.js as entry).
- **Responsibilities**:
  - Audio Extraction: From selected layer (via temp export if needed).
  - Transcription: POST to Groq API with audio file.
  - Preset Management: Store/load .accpreset files (JSON format).
  - Endpoints: /transcribe (POST: {layerId}, returns {transcript, timestamps}); /health (GET).
- **API Contracts** (JSON over HTTP):
  - Request: `{ "layerPath": "temp/video.mp4", "language": "en" }`
  - Response: `{ "transcript": "Hello world", "words": [{ "word": "Hello", "start": 1.2, "end": 1.5 }] }`
  - Error: `{ "error": "No audio", "code": 400 }`
- **Integration**: Runs on localhost:3000; enabled via manifest CEFCommandLine.
- **Example Code (index.js)**:

  ```javascript
  const express = require("express");
  const app = express();
  const ffmpeg = require("fluent-ffmpeg");
  const axios = require("axios");
  require("dotenv").config();

  app.use(express.json());

  app.post("/transcribe", async (req, res) => {
    try {
      const audioPath = await extractAudio(req.body.layerPath);
      const transcript = await groqTranscribe(audioPath);
      res.json(transcript);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  async function extractAudio(videoPath) {
    const audioPath = "temp/audio.mp3";
    return new Promise((resolve, reject) => {
      ffmpeg(videoPath)
        .output(audioPath)
        .on("end", resolve)
        .on("error", reject)
        .run();
    });
  }

  async function groqTranscribe(audioPath) {
    const formData = new FormData();
    formData.append("file", fs.createReadStream(audioPath));
    const response = await axios.post(
      "https://api.groq.com/whisper",
      formData,
      {
        headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
      }
    );
    return response.data;
  }

  app.listen(3000, () => console.log("Backend running"));
  ```

### 2.3 ExtendScript (Host-Side)

- **Tech**: ES3 syntax; files in /jsx/.
- **Responsibilities**:
  - Layer Query: Get active item/layer.
  - Text Layer Generation: Create timed text layers from transcript.
  - Styling/Animation: Apply presets (e.g., fill color, keyframes for flip down).
- **Key APIs**: `app.project.activeItem.layers.addText(sourceText);` for creation; expressions for karaoke (e.g., `text.sourceText.style.fillColor = [1,0,0];`).
- **Example (main.jsx)**:
  ```javascript
  function generateLayers(transcript) {
    var comp = app.project.activeItem;
    if (!comp) return "No active comp";
    var words = JSON.parse(transcript).words;
    for (var i = 0; i < words.length; i++) {
      var textLayer = comp.layers.addText(words[i].word);
      textLayer.startTime = words[i].start;
      textLayer.outPoint = words[i].end;
      // Apply preset: e.g., textLayer.property("Source Text").expression = "style.fillColor = hexToRgb(presetColor);";
    }
    return "Layers created";
  }
  ```

### 2.4 Data Models (TypeScript Interfaces for Reference)

```typescript
interface Transcript {
  text: string;
  words: { word: string; start: number; end: number }[];
  language: string;
}

interface Preset {
  id: string;
  name: string;
  category: "style" | "animation";
  styles: {
    color: string;
    font: string;
    stroke: { enabled: boolean; width: number };
  };
  animation: {
    type: "flipDown" | "blurErase";
    inPoint: number;
    outPoint: number;
  };
}

interface APIError {
  code: number;
  message: string;
  details?: any;
}
```

---

## 3. Interfaces & Data Flows

### 3.1 Internal Interfaces

- **UI to Backend**: HTTP POST/GET (e.g., /transcribe).
- **UI to ExtendScript**: CSInterface.evalScript(script, callback) – Async with promises.
- **Backend to FFmpeg**: Child process streams for efficiency.
- **Backend to Groq**: Axios POST with FormData (multipart for audio).

### 3.2 Data Flows

1. **Transcription Flow**: UI → Backend (extract/transcribe) → Groq → Backend → UI.
2. **Layer Generation Flow**: UI → ExtendScript (evalScript with transcript) → AE/PP DOM.
3. **Preset Application**: UI (select) → LocalStorage (save custom) → ExtendScript (apply styles).

### 3.3 Error Handling

- **Coverage**: 95% scenarios (e.g., no audio, API fail, invalid layer).
- **Strategy**: Graceful degradation (fallback to manual input); user-friendly messages (e.g., "Retry transcription?").
- **Logging**: Console in debug; Sentry for production.

---

## 4. Non-Functional Aspects

### 4.1 Performance Targets

- **Latency**: <2s transcription for 1-min clip; <3s layer apply for 100 words.
- **Resource Usage**: <500MB RAM; stream processing to avoid OOM.
- **Benchmarking**: Use Chrome Profiler for UI; Node --inspect for backend.

### 4.2 Security

- **API Keys**: Stored encrypted (keytar); never exposed in UI.
- **File Validation**: Sanitize paths; limit to temp folder.
- **Sandboxing**: Node runs isolated; no unsandboxed eval.
- **Vulnerabilities**: Follow OWASP (e.g., no injection in evalScript).

### 4.3 Reliability & Scalability

- **Uptime**: 99% (local); auto-restart backend.
- **Scalability**: Batch via queues; handle multi-threads in Node (cluster module if needed).

### 4.4 Testing Strategy

- **Unit**: Jest for JS (80% coverage); manual for ExtendScript.
- **Integration**: Mock Groq/FFmpeg; test end-to-end flows.
- **E2E**: ScriptUI in AE/PP; CI with headless AE (if available).
- **Edge Cases**: No audio, large files, offline mode (local Whisper fallback).

---

## 5. Deployment & Maintenance

### 5.1 Build Process

- Bundle: esbuild for JS/CSS minification.
- Package: ZXPSignCmd for ZXP (self-signed cert).
- Installers: DMG (macOS hdiutil); EXE (Windows NSIS).

### 5.2 CI/CD Pipeline (GitHub Actions)

```yaml
name: Build & Test
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with: { node-version: 20 }
      - run: npm ci
      - run: npm run build
      - run: npm test
      - run: npm run package # Outputs ZXP artifact
```

### 5.3 Monitoring & Updates

- **Telemetry**: Opt-in usage stats (e.g., preset applies).
- **Updates**: Version check API (GitHub Releases); auto-download ZXP.
- **Maintenance**: Quarterly reviews; UXP migration by Q3 2026 (per Adobe resources).

---

## 6. Risks & Mitigations

- **Risk**: UXP Shift – Mitigation: Modular code; monitor Adobe devs.
- **Risk**: API Limits – Mitigation: Caching; user notifications.
- **Risk**: Cross-App Diffs (AE vs. PP) – Mitigation: Conditional JSX (e.g., if (app.name == 'After Effects')).

---

## 7. Feature-to-Architecture Mapping

This section connects architectural components to their detailed feature specifications.

### Foundation Features (V1 Core)

| Feature          | Architecture Component     | Detailed Spec                                                                                      |
| ---------------- | -------------------------- | -------------------------------------------------------------------------------------------------- |
| Audio Extraction | Node.js Backend → FFmpeg   | [00_Foundation_Features.md](./AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/00_Foundation_Features.md) |
| AI Transcription | Node.js Backend → Groq API | [00_Foundation_Features.md](./AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/00_Foundation_Features.md) |
| Layer Generation | ExtendScript → AE/PP DOM   | [00_Foundation_Features.md](./AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/00_Foundation_Features.md) |
| Progress/Errors  | CEP Panel UI               | [00_Foundation_Features.md](./AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/00_Foundation_Features.md) |

### V2 Enhancement Features

| Feature                  | Architecture Component         | Detailed Spec                                                                                                |
| ------------------------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| Visual Preset Library    | CEP Panel → PresetManager      | [01_Visual_Preset_Library.md](./AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/01_Visual_Preset_Library.md)       |
| Interactive Style Editor | CEP Panel → Canvas Renderer    | [02_Interactive_Style_Editor.md](./AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/02_Interactive_Style_Editor.md) |
| Quick Preset Switching   | CEP Panel → ExtendScript       | [03_Quick_Preset_Switching.md](./AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/03_Quick_Preset_Switching.md)     |
| Animation System         | ExtendScript → Keyframe Engine | [04_Animation_System.md](./AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/04_Animation_System.md)                 |
| Import/Export System     | CEP Panel → File System        | [05_Import_Export_System.md](./AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/05_Import_Export_System.md)         |

### Supporting Documentation

| Category      | Purpose                             | Location                                                       |
| ------------- | ----------------------------------- | -------------------------------------------------------------- |
| Animations    | 8 animation type specifications     | [ANIMATIONS/](./AUTO_CAPTIONS_CORE_FEATURES/ANIMATIONS/)       |
| Style Presets | 10 default preset configurations    | [STYLE_PRESETS/](./AUTO_CAPTIONS_CORE_FEATURES/STYLE_PRESETS/) |
| UI/UX Specs   | Design system, components, patterns | [UI_UX_SPECS/](./AUTO_CAPTIONS_CORE_FEATURES/UI_UX_SPECS/)     |

### Data Flow per Feature

```mermaid
graph LR
    subgraph "Foundation (V1)"
        A1[Video Layer] --> B1[FFmpeg]
        B1 --> C1[Groq API]
        C1 --> D1[Text Layers]
    end

    subgraph "V2 Enhancements"
        A2[Preset Library] --> B2[Style Editor]
        B2 --> C2[Quick Switcher]
        C2 --> D2[Batch Apply]
        E2[Animation System] --> D2
    end

    D1 --> C2
```

---

## 8. Quick Reference Links

### Primary Documentation

| Document                                                                                       | Purpose                      |
| ---------------------------------------------------------------------------------------------- | ---------------------------- |
| [06_CORE_FEATURES.MD](./06_CORE_FEATURES.MD)                                                   | Consolidated feature summary |
| [AUTO_CAPTIONS_CORE_FEATURES/MASTER_README.md](./AUTO_CAPTIONS_CORE_FEATURES/MASTER_README.md) | Detailed feature specs index |
| [00_DOCUMENTATION_GUIDE.md](./00_DOCUMENTATION_GUIDE.md)                                       | Documentation navigation     |

### Component-Specific Docs

| Component       | Related Specs                                                                                                                                          |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CEP Panel (UI)  | [UI_UX_SPECS/](./AUTO_CAPTIONS_CORE_FEATURES/UI_UX_SPECS/), [03_DESIGN.MD](./03_DESIGN.MD)                                                             |
| Node.js Backend | [02_TECH_STACK.md](./02_TECH_STACK.md), [00_Foundation_Features.md](./AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/00_Foundation_Features.md)             |
| ExtendScript    | [ANIMATIONS/](./AUTO_CAPTIONS_CORE_FEATURES/ANIMATIONS/), [04_Animation_System.md](./AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/04_Animation_System.md) |
| Presets         | [STYLE_PRESETS/](./AUTO_CAPTIONS_CORE_FEATURES/STYLE_PRESETS/)                                                                                         |

---

This architecture ensures a production-ready plugin aligned with the PRD. Total estimated complexity: Medium (4-6 weeks dev). **Proceed to [06_CORE_FEATURES.MD](./06_CORE_FEATURES.MD) for implementation details.** 🚀
