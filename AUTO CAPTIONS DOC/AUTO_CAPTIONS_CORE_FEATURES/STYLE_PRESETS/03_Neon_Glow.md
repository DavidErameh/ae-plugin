# Neon Glow

## Overview

- **Category**: Creative
- **Complexity**: Medium
- **Use Case**: Cyberpunk aesthetic, nightlife content
- **Target Audience**: Gaming creators, electronic music artists, tech content

---

## Visual Preview

### ASCII Mockup

```
┌─────────────────────────────────┐
│                                 │
│     ✨ Sample Text ✨           │   Cyan text
│        ░░░░░░░░░░               │   Bright glow effect
│        (neon glow)              │   Dark background
└─────────────────────────────────┘
```

### Color Palette

- **Primary**: #00D4FF (Cyan)
- **Glow**: #00D4FF (Cyan glow)
- **Stroke**: #001419 (Dark teal)

---

## Complete Preset JSON

```json
{
  "id": "preset_neon_glow",
  "name": "Neon Glow",
  "category": "trending",
  "text": {
    "font": "Orbitron-Bold",
    "size": 68,
    "color": "#00D4FF",
    "opacity": 100,
    "tracking": 50,
    "alignment": "center",
    "case": "uppercase"
  },
  "stroke": {
    "enabled": true,
    "color": "#001419",
    "width": 3,
    "position": "outside"
  },
  "effects": {
    "glow": {
      "enabled": true,
      "color": "#00D4FF",
      "intensity": 80,
      "radius": 30,
      "opacity": 90
    },
    "dropShadow": {
      "enabled": false
    }
  },
  "animation": {
    "type": "neon-flicker",
    "duration": 0.3,
    "easing": "linear"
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

- **Font**: Orbitron - Futuristic, tech-inspired typeface
- **Colors**: Cyan - Classic neon/cyberpunk color
- **Glow**: High intensity - Creates authentic neon sign effect
- **Animation**: Neon Flicker - Mimics real neon signs

### Best For

- ✅ Platform: YouTube, Twitch, TikTok
- ✅ Content Type: Gaming streams, EDM content, tech reviews
- ✅ Tone: Futuristic, edgy, high-energy

### Avoid Using For

- ❌ Corporate content
- ❌ Daytime/bright video backgrounds
- ❌ Formal presentations

---

## Font Requirements

- **Primary Font**: Orbitron-Bold
- **Fallback Font**: Arial-Bold
- **Where to Download**: [Google Fonts](https://fonts.google.com/specimen/Orbitron)

---

## Accessibility

- **Contrast Ratio**: 8:1 (AA)
- **Readability Score**: Medium (glow may reduce clarity)
- **Color Blind Safe**: Testing recommended

---

## Similar Presets

- [Glitch Effect](./07_Glitch_Effect.md): More chaotic tech style
- [Retro Wave](./04_Retro_Wave.md): 80s variant
