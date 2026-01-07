# Retro Wave

## Overview

- **Category**: Creative
- **Complexity**: Medium
- **Use Case**: 80s aesthetic, synthwave content
- **Target Audience**: Retro enthusiasts, music producers, nostalgia content

---

## Visual Preview

### ASCII Mockup

```
┌─────────────────────────────────┐
│                                 │
│     ▄▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▄         │   Pink-to-cyan gradient feel
│     █  Sample Text   █         │   Chrome-like effect
│     ▀▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▀         │   80s synthwave aesthetic
└─────────────────────────────────┘
```

### Color Palette

- **Primary**: #FF006E (Hot Pink)
- **Secondary**: #00D4FF (Cyan)
- **Stroke**: #1A0011 (Dark magenta)
- **Glow**: #FF006E (Pink glow)

---

## Complete Preset JSON

```json
{
  "id": "preset_retro_wave",
  "name": "Retro Wave",
  "category": "creative",
  "text": {
    "font": "Audiowide-Regular",
    "size": 70,
    "color": "#FF006E",
    "opacity": 100,
    "tracking": 30,
    "alignment": "center",
    "case": "uppercase"
  },
  "stroke": {
    "enabled": true,
    "color": "#00D4FF",
    "width": 4,
    "position": "outside"
  },
  "effects": {
    "glow": {
      "enabled": true,
      "color": "#FF006E",
      "intensity": 60,
      "radius": 25,
      "opacity": 80
    },
    "dropShadow": {
      "enabled": true,
      "distance": 6,
      "blur": 12,
      "angle": 135,
      "color": "#1A0011",
      "opacity": 60
    }
  },
  "animation": {
    "type": "fade",
    "duration": 0.5,
    "easing": "easeInOut"
  },
  "positioning": {
    "anchor": "bottom-center",
    "offsetY": 100
  }
}
```

---

## Design Rationale

### Why These Choices?

- **Font**: Audiowide - Retro-futuristic, 80s vibe
- **Colors**: Pink/Cyan - Classic synthwave palette
- **Glow + Shadow**: Creates depth and retro atmosphere
- **Animation**: Smooth fade - Nostalgic, dreamy feel

### Best For

- ✅ Platform: YouTube, Spotify Canvas, Instagram
- ✅ Content Type: Synthwave music, retro gaming, nostalgia content
- ✅ Tone: Nostalgic, stylized, artistic

### Avoid Using For

- ❌ Modern corporate content
- ❌ News/journalism
- ❌ Medical/legal content

---

## Font Requirements

- **Primary Font**: Audiowide-Regular
- **Fallback Font**: Arial-Bold
- **Where to Download**: [Google Fonts](https://fonts.google.com/specimen/Audiowide)

---

## Similar Presets

- [Neon Glow](./03_Neon_Glow.md): Similar aesthetic, different colors
- [Glitch Effect](./07_Glitch_Effect.md): More chaotic variant
