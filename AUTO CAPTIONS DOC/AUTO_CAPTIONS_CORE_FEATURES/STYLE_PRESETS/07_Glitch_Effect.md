# Glitch Effect

## Overview

- **Category**: Creative
- **Complexity**: Complex
- **Use Case**: Tech content, cyberpunk aesthetic
- **Target Audience**: Tech reviewers, gaming creators, creative editors

---

## Visual Preview

### ASCII Mockup

```
┌─────────────────────────────────┐
│                                 │
│     S̶a̷m̸p̶l̵e̶ ̵T̴e̸x̶t̷              │   RGB split effect
│        ↑ distorted              │   Glitch animation
│        (chromatic aberration)   │   Digital aesthetic
└─────────────────────────────────┘
```

### Color Palette

- **Primary**: #FFFFFF (White)
- **Red Channel**: #FF0000
- **Cyan Channel**: #00FFFF
- **Background**: #0A0A0A

---

## Complete Preset JSON

```json
{
  "id": "preset_glitch_effect",
  "name": "Glitch Effect",
  "category": "creative",
  "text": {
    "font": "VT323-Regular",
    "size": 72,
    "color": "#FFFFFF",
    "opacity": 100,
    "tracking": 20,
    "alignment": "center",
    "case": "uppercase"
  },
  "stroke": {
    "enabled": false
  },
  "effects": {
    "glow": {
      "enabled": false
    },
    "dropShadow": {
      "enabled": false
    },
    "chromatic": {
      "enabled": true,
      "redOffset": [5, 0],
      "cyanOffset": [-5, 0],
      "intensity": 100
    }
  },
  "animation": {
    "type": "glitch",
    "duration": 0.2,
    "easing": "linear"
  },
  "positioning": {
    "anchor": "center-center",
    "offsetY": 0
  }
}
```

---

## Design Rationale

### Why These Choices?

- **Font**: VT323 - Monospace, digital terminal aesthetic
- **No Stroke/Shadow**: Clean base for glitch effects
- **Chromatic Effect**: RGB channel separation
- **Glitch Animation**: Chaotic, digital distortion

### Best For

- ✅ Platform: YouTube, TikTok, Twitch
- ✅ Content Type: Tech reviews, hacking tutorials, gaming
- ✅ Tone: Edgy, digital, futuristic

### Avoid Using For

- ❌ Professional/corporate
- ❌ Health/wellness content
- ❌ Readability-critical content

---

## Font Requirements

- **Primary Font**: VT323-Regular
- **Fallback Font**: Courier New
- **Where to Download**: [Google Fonts](https://fonts.google.com/specimen/VT323)

---

## Similar Presets

- [Neon Glow](./03_Neon_Glow.md): Cleaner tech aesthetic
- [Gaming Alert](./06_Gaming_Alert.md): More conventional gaming
