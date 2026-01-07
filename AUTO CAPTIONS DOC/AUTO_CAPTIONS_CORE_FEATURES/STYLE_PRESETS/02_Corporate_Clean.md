# Corporate Clean

## Overview

- **Category**: Corporate
- **Complexity**: Simple
- **Use Case**: Professional business content
- **Target Audience**: Business professionals, corporate trainers, HR teams

---

## Visual Preview

### ASCII Mockup

```
┌─────────────────────────────────┐
│                                 │
│        Sample Text              │   White text
│        ───────────              │   Subtle shadow
│                                 │   Clean, minimal
└─────────────────────────────────┘
```

### Color Palette

- **Primary**: #FFFFFF (White)
- **Secondary**: #E0E0E0 (Light Gray)
- **Shadow**: rgba(0,0,0,0.4)

---

## Complete Preset JSON

```json
{
  "id": "preset_corporate_clean",
  "name": "Corporate Clean",
  "category": "trending",
  "text": {
    "font": "Roboto-Medium",
    "size": 56,
    "color": "#FFFFFF",
    "opacity": 100,
    "tracking": 20,
    "leading": 70,
    "alignment": "center",
    "case": "none"
  },
  "stroke": {
    "enabled": false
  },
  "effects": {
    "glow": {
      "enabled": false
    },
    "dropShadow": {
      "enabled": true,
      "distance": 4,
      "blur": 8,
      "angle": 135,
      "color": "#000000",
      "opacity": 40
    }
  },
  "animation": {
    "type": "fade",
    "duration": 0.4,
    "easing": "easeOut"
  },
  "positioning": {
    "anchor": "bottom-center",
    "offsetY": 80
  }
}
```

---

## Design Rationale

### Why These Choices?

- **Font**: Roboto Medium - Professional, highly legible, Google standard
- **Colors**: White with subtle shadow - Clean, undistracting
- **No Stroke**: Professional look without bold outlines
- **Animation**: Fade - Subtle, professional entrance

### Best For

- ✅ Platform: LinkedIn, YouTube, Zoom recordings
- ✅ Content Type: Training videos, presentations, webinars
- ✅ Tone: Professional, authoritative, trustworthy

### Avoid Using For

- ❌ Entertainment content
- ❌ Gaming videos
- ❌ Music content

---

## Font Requirements

- **Primary Font**: Roboto-Medium
- **Fallback Font**: Arial
- **Where to Download**: [Google Fonts](https://fonts.google.com/specimen/Roboto) or System Font

---

## Accessibility

- **Contrast Ratio**: 14:1 (AAA)
- **Readability Score**: High
- **Color Blind Safe**: Yes

---

## Similar Presets

- [Minimal White](./05_Minimal_White.md): Even more minimal
- [Social Media Bold](./01_Social_Media_Bold.md): More energetic alternative
