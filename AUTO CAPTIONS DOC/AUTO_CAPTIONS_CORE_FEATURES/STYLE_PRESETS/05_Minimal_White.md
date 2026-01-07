# Minimal White

## Overview

- **Category**: Minimal
- **Complexity**: Simple
- **Use Case**: Documentary, subtle captions
- **Target Audience**: Filmmakers, documentary creators, journalists

---

## Visual Preview

### ASCII Mockup

```
┌─────────────────────────────────┐
│                                 │
│                                 │
│        Sample Text              │   Simple white text
│                                 │   Very subtle shadow
│                                 │   Maximum readability
└─────────────────────────────────┘
```

### Color Palette

- **Primary**: #FFFFFF (Pure White)
- **Shadow**: rgba(0,0,0,0.3)

---

## Complete Preset JSON

```json
{
  "id": "preset_minimal_white",
  "name": "Minimal White",
  "category": "minimal",
  "text": {
    "font": "Inter-Regular",
    "size": 48,
    "color": "#FFFFFF",
    "opacity": 95,
    "tracking": 10,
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
      "distance": 2,
      "blur": 6,
      "angle": 135,
      "color": "#000000",
      "opacity": 30
    }
  },
  "animation": {
    "type": "fade",
    "duration": 0.3,
    "easing": "easeOut"
  },
  "positioning": {
    "anchor": "bottom-center",
    "offsetY": 60
  }
}
```

---

## Design Rationale

### Why These Choices?

- **Font**: Inter - Clean, modern, highly legible
- **No Stroke**: Maximum minimalism
- **Subtle Shadow**: Just enough for readability on light backgrounds
- **95% Opacity**: Slightly softer than pure white

### Best For

- ✅ Platform: YouTube, Vimeo, Film festivals
- ✅ Content Type: Documentaries, interviews, art films
- ✅ Tone: Subtle, professional, cinematic

### Avoid Using For

- ❌ Social media (too subtle)
- ❌ Gaming content
- ❌ Highly variable backgrounds

---

## Font Requirements

- **Primary Font**: Inter-Regular
- **Fallback Font**: Helvetica, Arial
- **Where to Download**: [Google Fonts](https://fonts.google.com/specimen/Inter)

---

## Accessibility

- **Contrast Ratio**: 12:1 (AAA) on dark backgrounds
- **Readability Score**: High
- **Color Blind Safe**: Yes

---

## Similar Presets

- [Corporate Clean](./02_Corporate_Clean.md): Slightly more prominent
- [Social Media Bold](./01_Social_Media_Bold.md): High-impact alternative
