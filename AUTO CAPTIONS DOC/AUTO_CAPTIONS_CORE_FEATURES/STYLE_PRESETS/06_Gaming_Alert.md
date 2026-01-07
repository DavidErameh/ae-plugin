# Gaming Alert

## Overview

- **Category**: Gaming
- **Complexity**: Medium
- **Use Case**: Gaming streams, highlight reels
- **Target Audience**: Streamers, esports content, gaming YouTubers

---

## Visual Preview

### ASCII Mockup

```
┌─────────────────────────────────┐
│                                 │
│     ████████████████████        │   Bold red/white
│     █  VICTORY ROYALE! █        │   Thick stroke
│     ████████████████████        │   High energy
└─────────────────────────────────┘
```

### Color Palette

- **Primary**: #FF4444 (Gaming Red)
- **Secondary**: #FFFFFF (White)
- **Stroke**: #1A0000 (Dark red)

---

## Complete Preset JSON

```json
{
  "id": "preset_gaming_alert",
  "name": "Gaming Alert",
  "category": "gaming",
  "text": {
    "font": "BebasNeue-Regular",
    "size": 80,
    "color": "#FF4444",
    "opacity": 100,
    "tracking": 60,
    "alignment": "center",
    "case": "uppercase"
  },
  "stroke": {
    "enabled": true,
    "color": "#FFFFFF",
    "width": 6,
    "position": "outside"
  },
  "effects": {
    "glow": {
      "enabled": true,
      "color": "#FF4444",
      "intensity": 50,
      "radius": 20,
      "opacity": 70
    },
    "dropShadow": {
      "enabled": true,
      "distance": 8,
      "blur": 4,
      "angle": 135,
      "color": "#000000",
      "opacity": 80
    }
  },
  "animation": {
    "type": "scale-pop",
    "duration": 0.25,
    "easing": "easeOutBack"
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

- **Font**: Bebas Neue - Bold, condensed, gaming aesthetic
- **Red Color**: High energy, alert/notification feel
- **White Stroke**: Maximum visibility
- **Scale Pop Animation**: Dramatic, attention-grabbing

### Best For

- ✅ Platform: Twitch, YouTube Gaming, TikTok
- ✅ Content Type: Kill feeds, achievements, alerts
- ✅ Tone: Exciting, competitive, energetic

### Avoid Using For

- ❌ Calm/relaxing content
- ❌ Corporate videos
- ❌ Educational content

---

## Font Requirements

- **Primary Font**: BebasNeue-Regular
- **Fallback Font**: Impact
- **Where to Download**: [Google Fonts](https://fonts.google.com/specimen/Bebas+Neue)

---

## Similar Presets

- [Social Media Bold](./01_Social_Media_Bold.md): Less intense
- [Glitch Effect](./07_Glitch_Effect.md): Tech/gaming variant
