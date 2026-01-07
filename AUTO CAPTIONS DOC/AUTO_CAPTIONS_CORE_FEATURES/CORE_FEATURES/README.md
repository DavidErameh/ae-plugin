# Core Features Documentation

This directory contains detailed specifications for all Auto Captions core features. Each document provides complete implementation guidance including user stories, technical specifications, UI designs, and testing requirements.

---

## Features Overview

### Foundation Features (V1 - Implemented)

| Feature                                            | Priority | Sprint   | Complexity | Status      |
| -------------------------------------------------- | -------- | -------- | ---------- | ----------- |
| [Foundation Features](./00_Foundation_Features.md) | P0       | Week 1-2 | High       | ✅ Complete |

> Includes: Audio Extraction & Transcription, Layer Generation, Progress/Error Handling, Video Layer Selection

### V2 Enhancement Features (Planned)

| Feature                                                      | Priority | Sprint   | Complexity | Status      |
| ------------------------------------------------------------ | -------- | -------- | ---------- | ----------- |
| [Visual Preset Library](./01_Visual_Preset_Library.md)       | P0       | Week 5   | Medium     | Not Started |
| [Interactive Style Editor](./02_Interactive_Style_Editor.md) | P0       | Week 3-4 | High       | Not Started |
| [Quick Preset Switching](./03_Quick_Preset_Switching.md)     | P0       | Week 6   | Medium     | Not Started |
| [Animation System](./04_Animation_System.md)                 | P1       | Week 7   | High       | Not Started |
| [Import/Export System](./05_Import_Export_System.md)         | P2       | Week 8   | Medium     | Not Started |

---

## Reading Order

For new developers, read in this order to understand the system architecture:

### 0. Foundation Features (V1 Core - START HERE)

- Audio extraction and AI transcription pipeline
- Text layer generation and synchronization
- Progress indicators and error handling
- Video layer selection and validation

### 1. Visual Preset Library (V2 Enhancement)

- Establishes the grid-based preset browsing interface
- Defines card components and category structure
- Prerequisite for understanding preset selection

### 2. Interactive Style Editor (Core Functionality)

- Defines the complete preset data schema
- Implements live preview system
- Contains all style property specifications

### 3. Quick Preset Switching (Power Feature)

- Critical user workflow (3-click system)
- Batch processing logic
- Performance optimization patterns

### 4. Animation System (Enhancement)

- Keyframe engine implementation
- 8 animation types
- Timing and easing controls

### 5. Import/Export (Community)

- File format specification (.accpreset)
- Validation and parsing logic
- Marketplace preparation

---

## Dependencies Graph

```
┌─────────────────────────────────────────────────────────────┐
│                     DATA LAYER (Sprint 1)                   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              PresetManager (CRUD)                    │   │
│  │              + JSON Schema + localStorage            │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                 STYLE EDITOR (Sprint 2)                     │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Live Preview + Controls                 │   │
│  │              All text/stroke/effect properties       │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│ PRESET LIBRARY  │ │ QUICK SWITCHER  │ │ ANIMATION SYS   │
│ (Sprint 3)      │ │ (Sprint 4)      │ │ (Sprint 5)      │
│                 │ │                 │ │                 │
│ Grid + Cards    │ │ 3-Click Flow    │ │ 8 Animations    │
│ Categories      │ │ Batch Apply     │ │ Timing Control  │
│ Search/Filter   │ │ Progress UI     │ │ Easing Curves   │
└─────────────────┘ └─────────────────┘ └─────────────────┘
                              │
                              ▼
              ┌─────────────────────────────┐
              │    IMPORT/EXPORT (Sprint 6) │
              │                             │
              │    .accpreset format        │
              │    File validation          │
              │    Community sharing        │
              └─────────────────────────────┘
```

---

## Shared Components

These components are used across multiple features:

| Component     | Used By                 | Location                           |
| ------------- | ----------------------- | ---------------------------------- |
| `PresetCard`  | Library, Quick Switcher | `client/components/PresetCard.js`  |
| `ColorPicker` | Style Editor            | `client/components/ColorPicker.js` |
| `Toast`       | All features            | `client/components/Toast.js`       |
| `ProgressBar` | Quick Switcher, Import  | `client/components/ProgressBar.js` |
| `Slider`      | Style Editor, Animation | `client/components/Slider.js`      |

---

## Quick Links

- [Implementation Roadmap](../MASTER_README.md#implementation-phases)
- [Technical Architecture](../MASTER_README.md#technical-architecture)
- [Design System](../UI_UX_SPECS/Design_System.md)
- [Component Library](../UI_UX_SPECS/Component_Library.md)
- [Animation Specifications](../ANIMATIONS/README.md)
- [Style Preset Configurations](../STYLE_PRESETS/README.md)

---

## Feature Status Legend

| Status         | Description               |
| -------------- | ------------------------- |
| ⬜ Not Started | Work has not begun        |
| 🟡 In Progress | Currently being developed |
| 🟢 Complete    | Implementation finished   |
| 🔵 Testing     | Under QA review           |
| ✅ Released    | Available in production   |
