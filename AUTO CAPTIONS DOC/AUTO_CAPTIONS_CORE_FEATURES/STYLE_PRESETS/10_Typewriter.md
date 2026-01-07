# Typewriter

## Overview

- **Category**: Narrative
- **Complexity**: Complex
- **Use Case**: Tutorials, storytelling, retro content
- **Target Audience**: Tutorial creators, narrative filmmakers, vintage enthusiasts

---

## Visual Preview

### ASCII Mockup

```
┌─────────────────────────────────┐
│                                 │
│    Hello world|                 │   Monospace font
│              ↑ cursor           │   Character-by-character reveal
│    (typing animation)           │   Retro terminal feel
└─────────────────────────────────┘
```

### Color Palette

- **Primary**: #00FF00 (Terminal Green)
- **Cursor**: #00FF00 (Blinking)
- **Background context**: Dark (#0A0A0A)

---

## Complete Preset JSON

```json
{
  "id": "preset_typewriter",
  "name": "Typewriter",
  "category": "narrative",
  "text": {
    "font": "SourceCodePro-Regular",
    "size": 48,
    "color": "#00FF00",
    "opacity": 100,
    "tracking": 0,
    "alignment": "left",
    "case": "none"
  },
  "stroke": {
    "enabled": false
  },
  "effects": {
    "glow": {
      "enabled": true,
      "color": "#00FF00",
      "intensity": 30,
      "radius": 10,
      "opacity": 50
    },
    "dropShadow": {
      "enabled": false
    }
  },
  "animation": {
    "type": "typewriter",
    "charDelay": 0.05,
    "cursorBlink": true,
    "cursorChar": "|"
  },
  "positioning": {
    "anchor": "center-left",
    "offsetX": 100,
    "offsetY": 0
  }
}
```

---

## Design Rationale

### Why These Choices?

- **Font**: Source Code Pro - Authentic monospace terminal font
- **Terminal Green**: Classic computer/hacker aesthetic
- **Left Alignment**: Mimics real typing
- **Typewriter Animation**: Character-by-character reveal

### Best For

- ✅ Platform: YouTube, educational sites
- ✅ Content Type: Tutorials, code demos, hacker aesthetics
- ✅ Tone: Technical, narrative, retro

### Avoid Using For

- ❌ Fast-paced content (animation takes time)
- ❌ Social media shorts
- ❌ High-energy content

---

## Font Requirements

- **Primary Font**: SourceCodePro-Regular
- **Fallback Font**: Courier New, monospace
- **Where to Download**: [Google Fonts](https://fonts.google.com/specimen/Source+Code+Pro)

---

## Similar Presets

- [Karaoke Style](./09_Karaoke_Style.md): Word-by-word instead of character
- [Glitch Effect](./07_Glitch_Effect.md): Similar terminal aesthetic
