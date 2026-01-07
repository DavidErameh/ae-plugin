# Foundation Features (V1 Core)

> **Priority:** P0 (Must-Have)  
> **Status:** ✅ Implemented in V1  
> **Sprint:** Week 1-2 (Foundation Phase)

---

## Overview

These are the foundational features that form the core functionality of Auto Captions. They were implemented in V1 and provide the essential transcription-to-caption pipeline.

---

## Feature 1: Audio Extraction & Transcription

### User Story

> "As an editor, I want automatic transcription so I don't manually type subtitles."

### Description

Automatically extract audio from selected video layers and transcribe using Groq's Whisper API with word-level timestamps.

### Acceptance Criteria

| Criteria   | Target                       |
| ---------- | ---------------------------- |
| Accuracy   | 95%+ transcription accuracy  |
| Speed      | <2 minutes for 1-minute clip |
| Timestamps | Word-level timing precision  |
| Fallback   | Local Whisper if offline     |

### Technical Implementation

```
[Video Layer] → [FFmpeg Extract] → [Audio File] → [Groq API] → [Transcript JSON]
```

**Backend API Contract:**

```json
// Request
{ "layerPath": "temp/video.mp4", "language": "en" }

// Response
{
  "transcript": "Hello world",
  "words": [
    { "word": "Hello", "start": 1.2, "end": 1.5 },
    { "word": "world", "start": 1.6, "end": 1.9 }
  ]
}
```

**Key Components:**

- `server/audioProcessor.js` - FFmpeg audio extraction
- `server/groqAPI.js` - Transcription API calls
- `jsx/main.jsx` - ExtendScript layer handling

---

## Feature 2: Layer Generation & Application

### User Story

> "As a user, I want auto-created text layers synced to audio."

### Description

Generate timed text layers in After Effects/Premiere Pro timeline, synchronized to the transcription timestamps.

### Acceptance Criteria

| Criteria         | Target                       |
| ---------------- | ---------------------------- |
| Batch Processing | Support multi-clip workflows |
| Editability      | Layers editable in timeline  |
| Karaoke Support  | Word-by-word pop effects     |
| Compatibility    | AE 2024-2026, PP sequences   |

### Technical Implementation

**ExtendScript Layer Creation:**

```javascript
function generateLayers(transcript) {
  var comp = app.project.activeItem;
  if (!comp) return "No active comp";

  var words = JSON.parse(transcript).words;
  for (var i = 0; i < words.length; i++) {
    var textLayer = comp.layers.addText(words[i].word);
    textLayer.startTime = words[i].start;
    textLayer.outPoint = words[i].end;
  }
  return "Layers created";
}
```

**Key Components:**

- `jsx/textLayerGen.jsx` - Text layer generation
- `jsx/applyPreset.jsx` - Style application
- `client/components/TranscriptionPanel.js` - UI controls

---

## Feature 3: Progress & Error Handling

### User Story

> "As a user, I want feedback during processing."

### Description

Real-time progress indicators and user-friendly error messages during transcription and layer generation.

### Acceptance Criteria

| Criteria         | Target                          |
| ---------------- | ------------------------------- |
| Progress Display | Real-time progress bar          |
| Error Messages   | Actionable, user-friendly       |
| Recovery Options | Retry functionality             |
| Logging          | Debug console + production logs |

### Error Handling Strategy

| Error Type        | User Message                                 | Action        |
| ----------------- | -------------------------------------------- | ------------- |
| No audio detected | "No audio found. Is this a silent video?"    | Retry button  |
| API timeout       | "Transcription timed out. Check connection." | Retry button  |
| Invalid layer     | "Please select a video layer."               | Guidance text |
| Audio too noisy   | "Audio quality low. Try enhancing first."    | Tips link     |

### Technical Implementation

**Error Response Format:**

```json
{ "error": "No audio detected", "code": 400, "action": "retry" }
```

**Progress Events:**

```javascript
// Frontend listener
window.addEventListener("transcriptionProgress", (e) => {
  updateProgressBar(e.detail.percent);
  updateStatusText(e.detail.status);
});
```

---

## Feature 4: Video Layer Selection

### User Story

> "As an editor, I want to easily select which video layer to transcribe."

### Description

Dropdown interface to select the target video layer/sequence for audio extraction and caption generation.

### Acceptance Criteria

| Criteria        | Target                      |
| --------------- | --------------------------- |
| Auto-detection  | Detect video layers in comp |
| Dynamic updates | Refresh on comp change      |
| Clear labeling  | Show layer names clearly    |
| Validation      | Prevent invalid selections  |

### Technical Implementation

**ExtendScript Layer Query:**

```javascript
function getVideoLayers() {
  var comp = app.project.activeItem;
  var layers = [];
  for (var i = 1; i <= comp.numLayers; i++) {
    if (comp.layer(i).hasVideo) {
      layers.push({
        index: i,
        name: comp.layer(i).name,
      });
    }
  }
  return JSON.stringify(layers);
}
```

---

## Dependencies

| Dependency | Version | Purpose               |
| ---------- | ------- | --------------------- |
| FFmpeg     | Latest  | Audio extraction      |
| Groq API   | v1      | Whisper transcription |
| Node.js    | v20.11+ | Backend server        |
| Adobe CEP  | v12     | Extension platform    |

---

## Performance Targets

| Metric                       | Target     | Measurement            |
| ---------------------------- | ---------- | ---------------------- |
| 1-min clip transcription     | <2 seconds | API response time      |
| Layer generation (100 words) | <3 seconds | ExtendScript execution |
| Memory usage                 | <500MB RAM | Resource monitoring    |
| Audio extraction             | <5 seconds | FFmpeg processing      |

---

## Quick Links

- [System Architecture](../../04_ARCHITECTURE.MD)
- [Product Overview](../../01_PRODUCT_OVERVIEW.md)
- [Visual Preset Library](./01_Visual_Preset_Library.md) (V2 feature)
- [Animation System](./04_Animation_System.md) (V2 feature)
