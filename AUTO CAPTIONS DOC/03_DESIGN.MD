# 📄 03_DESIGN.md - Premium UI/UX Specifications for Auto Captions

**Version:** 2.0  
**Status:** Approved for Development  
**Aesthetic:** Obsidian & Liquid Glass (2026 Premium)

> **🔗 This document provides the visual strategy. Detailed specs are in [AUTO_CAPTIONS_CORE_FEATURES/UI_UX_SPECS/](./AUTO_CAPTIONS_CORE_FEATURES/UI_UX_SPECS/)**

---

## 1. Design Vision: "The WOW Factor"

Auto Captions isn't just a utility; it's a **premium creative environment**. The UI must feel like a natural, high-end extension of After Effects, rivaling professional tools like CapCut or Premiere's Essential Graphics with superior smoothness.

### 1.1 Aesthetic Pillars

| Pillar                 | Description                                                                      | Visual Target                    |
| ---------------------- | -------------------------------------------------------------------------------- | -------------------------------- |
| **Obsidian Dark**      | Deep layers of #18181b and #1e1e1e with subtle inner glows.                      | Native AE/PP feel but cleaner.   |
| **Liquid Glass**       | 40% opacity backgrounds with 12px backdrop-blur for modals and overlays.         | Premium, modern "Glassmorphism". |
| **Vibrant Accents**    | Use of **Electric Cyan** (#00d4ff) and **Vivid Pink** (#ff006e) for interaction. | High energy, creative vibe.      |
| **Micro-Interactions** | 0.2s spring eases on all hovers; lift effects on cards.                          | "Aliveness" and responsiveness.  |

---

## 2. Component Blueprint

### 2.1 Preset Cards (The Visual Library)

Cards use a simplified "Obsidian Card" pattern to minimize clutter while maximizing preview clarity.

- **Base State**: #2c2c2e background, 1px #3f3f46 border.
- **Hover State**: `transform: translateY(-4px)`, shadow `0 10px 15px -3px rgba(0,0,0,0.4)`.
- **Selected State**: 2px border of `--accent-cyan`, subtle outer glow.

```
┌─────────────────────┐
│       Preview       │ ← 60fps Canvas Preview
│       "Abc"         │
├─────────────────────┤
│ Preset Name     [↓] │ ← Semi-translucent label
└─────────────────────┘
```

### 2.2 The Gradient Scrubber (Control Hub)

The dual-handle scrubber is the centerpiece of the interaction experience.

- **The Track**: 6px height, #27272a background.
- **The Range**: `linear-gradient(90deg, #00d4ff 0%, #ff006e 100%)`.
- **The Handles**: 18px diameter circles with white center dots.
- **Interaction**: Spring-loaded snapping to word-level timestamps (100ms snap).

### 2.3 Interactive Style Editor

- **Configuration**: Floating "Glass" panel on the right (collapsed by default).
- **Sliders**: Custom range inputs with gradient tracks and numerical tooltips.
- **Color Picker**: Compact Spectrum-style picker with hex input.

---

## 3. Design Tokens (Obsidian System)

| Token Name      | Value                 | Purpose                         |
| --------------- | --------------------- | ------------------------------- |
| `--bg-main`     | #18181b               | The deepest background layer    |
| `--bg-surface`  | #27272a               | Secondary panels and headers    |
| `--bg-glass`    | rgba(39, 39, 42, 0.6) | 12px backdrop-filter: blur      |
| `--accent-cyan` | #00d4ff               | Success, Left Handle, Selection |
| `--accent-pink` | #ff006e               | Error, Right Handle, Animations |
| `--text-base`   | #fafafa               | Primary readable text           |
| `--text-muted`  | #a1a1aa               | Captions and labels             |

---

## 4. Interaction Patterns

### 4.1 "The 3-Click Guarantee"

1. **Selection**: Hover card (Lift effect).
2. **Adjustment**: Drag scrubber (Liquid gradient expands).
3. **Execute**: Click "Generate" (Pulse effect + Progress bar).

### 4.2 Animation Transitions

- **Tab Switching**: 0.3s horizontal slide with fade.
- **Preset Selection**: 0.15s border scaling.
- **Error States**: Subtle horizontal shake (haptic visual).

---

## 5. Responsive Layout Matrix

| Width     | Layout Strategy       | Preset Columns |
| --------- | --------------------- | -------------- |
| **280px** | Stacked (Mobile-like) | 2              |
| **350px** | Standard Panel        | 3              |
| **450px** | Expanded View         | 4              |
| **600px** | Full Workshop         | 6              |

---

## 6. Visual Assets

- **Icons**: [Lucide Icon Set](https://lucide.dev) (v1.0 compatible).
- **Typography**: Inter (Primary), Roboto Mono (Timestamps).
- **Images**: Dynamic Canvas placeholders for all presets to ensure no missing assets.

---

## 7. Accessibility (AA Standard)

- **Contrast**: Contrast levels maintained at 7:1 for all primary text.
- **Focus States**: High-visibility 2px rings for keyboard navigation.
- **Motion**: `prefers-reduced-motion` toggle in settings to disable lift/slide 效果.

**Next Steps**: Implementation of CSS variables in `index.css` following this Obsidian system.
