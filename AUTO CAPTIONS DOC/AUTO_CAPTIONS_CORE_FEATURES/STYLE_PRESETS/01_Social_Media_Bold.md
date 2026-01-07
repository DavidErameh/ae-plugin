# Social Media Bold

## Overview

- **Category**: Social Media
- **Complexity**: Simple
- **Use Case**: High-impact captions for short-form video
- **Target Audience**: TikTok creators, Instagram influencers, YouTube Shorts

---

## Visual Preview

### ASCII Mockup

```
┌─────────────────────────────────┐
│                                 │
│      ██████████████████████     │
│      █  SAMPLE TEXT       █     │   White text
│      ██████████████████████     │   Black stroke (thick)
│                                 │   Drop shadow
└─────────────────────────────────┘
```

### Color Palette

- **Primary**: #FFFFFF (White)
- **Stroke**: #000000 (Black)
- **Shadow**: rgba(0,0,0,0.75)

---

## Complete Preset JSON

```json
{
  "id": "preset_social_bold",
  "name": "Social Media Bold",
  "category": "trending",
  "trending": true,
  "downloads": 2450,
  "text": {
    "font": "Montserrat-Bold",
    "size": 72,
    "color": "#FFFFFF",
    "opacity": 100,
    "tracking": 0,
    "leading": 80,
    "alignment": "center",
    "case": "uppercase"
  },
  "stroke": {
    "enabled": true,
    "color": "#000000",
    "width": 8,
    "position": "outside",
    "opacity": 100
  },
  "effects": {
    "glow": {
      "enabled": false
    },
    "dropShadow": {
      "enabled": true,
      "distance": 8,
      "blur": 4,
      "angle": 135,
      "color": "#000000",
      "opacity": 75
    }
  },
  "animation": {
    "type": "scale-pop",
    "duration": 0.3,
    "easing": "easeOut"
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

- **Font**: Montserrat Bold - Modern, highly legible, available on most systems
- **Colors**: White on black - Maximum contrast for any background
- **Stroke**: 8px thick - Ensures readability on busy video backgrounds
- **Animation**: Scale Pop - Energetic, attention-grabbing entrance

### Best For

- ✅ Platform: TikTok, Instagram Reels, YouTube Shorts
- ✅ Content Type: Dance videos, vlogs, tutorials
- ✅ Tone: Energetic, casual, engaging

### Avoid Using For

- ❌ Formal corporate presentations
- ❌ Documentary narration
- ❌ News broadcasts

---

## Customization Guide

### Common Adjustments

1. **Change Font**:

   ```javascript
   preset.text.font = "Impact";
   ```

2. **Adjust Size for Platform**:
   - Instagram Reels: 65px
   - TikTok: 72px
   - YouTube Shorts: 68px

3. **Brand Color**:
   ```javascript
   preset.text.color = "#FF0000"; // Red
   preset.stroke.color = "#FFFFFF"; // White stroke
   ```

---

## Font Requirements

- **Primary Font**: Montserrat-Bold
- **Fallback Font**: Arial-Bold
- **Where to Download**: [Google Fonts](https://fonts.google.com/specimen/Montserrat) or System Font

---

## Accessibility

- **Contrast Ratio**: 21:1 (AAA)
- **Readability Score**: High
- **Color Blind Safe**: Yes

---

## Similar Presets

- [Gaming Alert](./06_Gaming_Alert.md): More intense, red-focused
- [3D Pop](./08_3D_Pop.md): Adds depth effect
- [Minimal White](./05_Minimal_White.md): Subtler alternative

---

## Export Settings

```javascript
// Optimized for
{
  "resolution": "1080x1920",
  "bitrate": "high",
  "format": "mp4"
}
```
