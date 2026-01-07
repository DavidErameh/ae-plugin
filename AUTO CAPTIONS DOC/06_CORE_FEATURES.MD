# Auto Captions V2 - Core Features Documentation

> **Version:** 2.0  
> **Status:** Implementation Ready  
> **Last Updated:** January 7, 2026

---

## Part 1: Foundation Product Overview

### Executive Summary

Auto Captions is a seamless, AI-powered plugin for Adobe After Effects (AE) and Premiere Pro (PP) that automates the generation, styling, and animation of captions from video audio. Leveraging Groq's ultra-fast Whisper API for transcription, it transforms manual captioning workflows—often taking 15-45 minutes per minute of video—into a **3-click process under 5 minutes**.

### Key Value Proposition

| Benefit                | Description                                                              |
| ---------------------- | ------------------------------------------------------------------------ |
| **Speed & Efficiency** | Transcribe, style, and animate captions in <5 minutes for 1-minute clips |
| **Native Integration** | Mimics AE/PP's Essential Graphics panel with dark-theme UI               |
| **Customization**      | 20+ style presets, 15+ animation presets with live previews              |
| **Monetization**       | Freemium model—free basic (10 min/mo), $29 one-time pro unlock           |
| **Differentiation**    | Word-level karaoke effects, batch processing, zero-failure styling       |

### Target Personas

| Persona                              | Description              | Key Need                    |
| ------------------------------------ | ------------------------ | --------------------------- |
| **Freelance Editor (Alex, 28)**      | Edits 5-10 shorts/day    | Fast, customizable captions |
| **Social Media Agency (Jordan, 35)** | Manages batch videos     | Workflow integration        |
| **Hobbyist Creator (Sam, 22)**       | Budget-conscious creator | Free tier + easy presets    |

### How It Works

```
[1. SELECT]       [2. EXTRACT]      [3. TRANSCRIBE]     [4. STYLE]        [5. APPLY]
Video Layer  →    Audio via    →    Groq Whisper   →    Choose       →    Generate
                  FFmpeg            (word-level)        Preset            Text Layers
```

### Success Metrics (90 Days Post-Launch)

| Metric             | Target                        |
| ------------------ | ----------------------------- |
| Downloads          | 10,000+                       |
| Active Users (MAU) | 2,000+                        |
| Conversion Rate    | 15% free-to-pro               |
| Performance        | <5% error rate; 95%+ accuracy |
| Revenue            | $10,000+ (350 sales @ $29)    |

---

## Part 2: System Architecture

### Architectural Principles

- **Modularity**: Separate UI (client), backend (Node.js), and scripting (ExtendScript)
- **Seamless Integration**: Mimics AE/PP's native panels using Adobe Spectrum CSS
- **Local-First**: All heavy processing occurs locally for speed and privacy
- **Future-Proofing**: Designed with CEP-to-UXP migration path
- **Scalability**: Handles 1GB+ videos; supports batch processing

### System Components

```mermaid
graph TD
    A[User in AE/PP] -->|Select Layer| B[CEP Panel UI]
    B -->|User Input| C[CSInterface.js Bridge]
    C -->|evalScript| D[ExtendScript JSX]
    D -->|DOM Access| E[AE/PP Timeline/Layers]
    B -->|HTTP Request| F[Node.js Backend]
    F -->|Extract Audio| G[FFmpeg Binary]
    F -->|Transcribe| H[Groq Cloud API]
    H -->|JSON Transcript| F
    F -->|Response| B
    D -->|Apply Styles| E
```

### Component Overview

| Component             | Technology      | Purpose                                |
| --------------------- | --------------- | -------------------------------------- |
| **CEP Panel**         | HTML/JS/CSS     | User interface, preset grids, controls |
| **Node.js Backend**   | Express, FFmpeg | Audio extraction, API calls            |
| **ExtendScript**      | ES3 JSX         | AE/PP DOM manipulation, layer creation |
| **External Services** | Groq API        | AI transcription                       |

### File Structure

```
ae-auto-captions/
├── client/                    # CEP Panel Frontend
│   ├── components/            # UI Components
│   │   ├── PresetLibrary.js
│   │   ├── StyleEditor.js
│   │   └── QuickStyleChange.js
│   ├── presets/               # Preset Data
│   │   └── default-presets.json
│   ├── utils/                 # Utilities
│   │   ├── presetManager.js
│   │   └── thumbnailGenerator.js
│   └── styles/                # CSS
│       └── variables.css
│
├── jsx/                       # ExtendScript
│   ├── main.jsx
│   ├── applyPreset.jsx
│   └── animationEngine.jsx
│
└── server/                    # Node.js Backend
    ├── index.js
    ├── audioProcessor.js
    └── groqAPI.js
```

### Data Models

```typescript
// Transcript from Groq API
interface Transcript {
  text: string;
  words: { word: string; start: number; end: number }[];
  language: string;
}

// Style/Animation Preset
interface Preset {
  id: string;
  name: string;
  category: "style" | "animation";
  styles: { color: string; font: string; stroke: object };
  animation: { type: string; duration: number; easing: string };
}
```

### Performance Targets

| Metric                     | Target      |
| -------------------------- | ----------- |
| Transcription (1-min clip) | < 2 seconds |
| Layer Apply (100 words)    | < 3 seconds |
| Memory Usage               | < 500MB RAM |
| Preset Apply (100 layers)  | < 3 seconds |

---

## Part 3: V2 Core Features

### Feature Summary

| Feature                  | Priority | Sprint   | Status  |
| ------------------------ | -------- | -------- | ------- |
| Visual Preset Library    | P0       | Week 5   | Planned |
| Interactive Style Editor | P0       | Week 3-4 | Planned |
| Quick Preset Switching   | P0       | Week 6   | Planned |
| Animation System         | P1       | Week 7   | Planned |
| Import/Export System     | P2       | Week 8   | Planned |

---

### 3.1 Visual Preset Library

> **Grid-based preset browser with thumbnail previews and category organization**

**Capabilities:**

- Responsive grid layout (cards adapt to panel width)
- Category sections: Trending, My Presets, Imported
- Search & filter functionality
- Thumbnail previews with "Abc" canvas rendering
- Hover states with quick actions

**Preset Categories:**

| Category        | Description            | Presets                               |
| --------------- | ---------------------- | ------------------------------------- |
| Social Media    | Bold, mobile-optimized | Social Media Bold, Gaming Alert       |
| Corporate       | Professional, clean    | Corporate Clean, Minimal White        |
| Creative        | Eye-catching effects   | Neon Glow, Retro Wave, Glitch, 3D Pop |
| Music/Narrative | Specialized            | Karaoke Style, Typewriter             |

---

### 3.2 Interactive Style Editor

> **Live preview editor with real-time visual feedback**

**Property Controls:**

| Category     | Properties                                                             |
| ------------ | ---------------------------------------------------------------------- |
| **Text**     | Font (system fonts), Size (24-200px), Weight (400-900), Color, Opacity |
| **Stroke**   | Enabled, Color, Width (0-30px), Position (inside/center/outside)       |
| **Effects**  | Glow (color, radius, intensity), Drop Shadow (color, offset, blur)     |
| **Position** | Anchor point, X/Y offset                                               |

**Live Preview System:**

- Canvas-based rendering (10x faster than DOM)
- Debounced updates (16ms/60fps)
- Editable sample text
- Background toggle (checkered/dark/light)

---

### 3.3 Quick Preset Switching (3-Click System)

> **The critical power feature for fast preset application**

```
[1. SELECT]          [2. CHOOSE]         [3. APPLY]
Timeline Layers  →   Preset Card    →    Batch Apply
                     from Library        to All Selected
```

**Performance Targets:**

| Metric      | Target      |
| ----------- | ----------- |
| 100 Layers  | < 3 seconds |
| UI Response | < 100ms     |
| Memory      | < 50MB      |

**Batch Processing:**

- Chunked updates (10 layers/batch)
- Progress indicator
- Error handling for mixed layer types
- Full After Effects undo support

---

### 3.4 Animation System

> **8 professional animations with timing controls**

| Animation        | Duration | Complexity | Best For          |
| ---------------- | -------- | ---------- | ----------------- |
| **Fade In**      | 0.3s     | Simple     | Universal, subtle |
| **Scale Pop**    | 0.4s     | Medium     | Social media      |
| **Slide Up**     | 0.5s     | Simple     | Professional      |
| **Blur Erase**   | 0.4s     | Medium     | Cinematic         |
| **Typewriter**   | Variable | Complex    | Tutorials         |
| **Karaoke**      | Per-word | Complex    | Music videos      |
| **Glitch**       | 0.2s     | Complex    | Gaming/tech       |
| **Neon Flicker** | 0.3s     | Medium     | Cyberpunk         |

**Common Parameters:**

| Parameter | Range     | Default |
| --------- | --------- | ------- |
| Duration  | 0.1-2s    | Varies  |
| Easing    | 7 options | easeOut |
| Delay     | 0-1s      | 0       |
| Speed     | 0.5x-3x   | 1x      |

---

### 3.5 Import/Export System

> **Marketplace-ready .accpreset file format for sharing**

**Capabilities:**

- Import with file validation
- Export single-file generator
- Preview dialog before import
- Metadata: author, tags, description
- Embedded thumbnail previews

---

## Part 4: Default Style Presets

**10 high-quality presets included:**

| #   | Preset            | Category  | Animation    | Platform      |
| --- | ----------------- | --------- | ------------ | ------------- |
| 1   | Social Media Bold | Social    | Scale Pop    | TikTok, Reels |
| 2   | Corporate Clean   | Corporate | Fade In      | Business      |
| 3   | Neon Glow         | Creative  | Neon Flicker | Gaming        |
| 4   | Retro Wave        | Creative  | Fade In      | 80s aesthetic |
| 5   | Minimal White     | Minimal   | Fade In      | Documentary   |
| 6   | Gaming Alert      | Gaming    | Scale Pop    | Streams       |
| 7   | Glitch Effect     | Creative  | Glitch       | Tech          |
| 8   | 3D Pop            | Creative  | Scale Pop    | Eye-catching  |
| 9   | Karaoke Style     | Music     | Karaoke      | Lyrics        |
| 10  | Typewriter        | Narrative | Typewriter   | Tutorials     |

**Preset JSON Schema:**

```json
{
  "id": "preset_name",
  "name": "Display Name",
  "category": "category",
  "text": { "font": "Font-Name", "size": 72, "color": "#FFFFFF" },
  "stroke": { "enabled": true, "color": "#000000", "width": 8 },
  "effects": { "glow": {}, "dropShadow": {} },
  "animation": { "type": "fade-in", "duration": 0.3, "easing": "easeOut" }
}
```

---

## Part 5: UI/UX Design System

### Design Principles

1. **Visual-First** - Every action provides immediate visual feedback
2. **3-Click Philosophy** - Maximum efficiency with minimal steps
3. **Professional Dark Theme** - Reduces eye strain, modern aesthetic
4. **Performance-Optimized** - Sub-100ms preview updates

### Color Palette

| Token            | Value   | Usage             |
| ---------------- | ------- | ----------------- |
| `--accent-cyan`  | #00D4FF | Primary selection |
| `--accent-pink`  | #FF006E | Secondary accent  |
| `--bg-card`      | #1A1A1A | Card backgrounds  |
| `--text-primary` | #FFFFFF | Primary text      |

### Accessibility

- WCAG 2.1 Level AA compliance
- Keyboard navigation
- Color contrast ≥4.5:1

---

## Part 6: Implementation Roadmap

| Sprint | Duration  | Focus          | Deliverable              |
| ------ | --------- | -------------- | ------------------------ |
| 1      | Week 1-2  | Foundation     | Data structure + storage |
| 2      | Week 3-4  | Visual Editor  | Live preview + controls  |
| 3      | Week 5    | Preset Library | Grid + thumbnails        |
| 4      | Week 6    | Quick Switcher | 3-click batch processing |
| 5      | Week 7    | Animations     | 8 animation presets      |
| 6      | Week 8    | Import/Export  | .accpreset system        |
| 7      | Week 9-10 | Polish         | Testing + production     |

---

## Quick Reference Links

- [01_PRODUCT_OVERVIEW.md](./01_PRODUCT_OVERVIEW.md) - Full PRD
- [04_ARCHITECTURE.MD](./04_ARCHITECTURE.MD) - System architecture
- [AUTO_CAPTIONS_CORE_FEATURES/](./AUTO_CAPTIONS_CORE_FEATURES/) - Detailed feature specs

---

**Ready to build V2? Let's make caption styling feel like magic! ✨**
