# 3D Pop

## Overview

- **Category**: Creative
- **Complexity**: Medium
- **Use Case**: Eye-catching, dimensional captions
- **Target Audience**: Content creators, advertisers, YouTubers

---

## Visual Preview

### ASCII Mockup

```
┌─────────────────────────────────┐
│                                 │
│      Sample Text                │   Main text
│       ░░░░░░░░░░░               │   ← 3D depth shadow
│        (depth effect)           │   Creates illusion of depth
└─────────────────────────────────┘
```

### Color Palette

- **Primary**: #FFFFFF (White)
- **Depth Shadow**: #1A1A1A (Dark gray)
- **Outline**: #000000

---

## Complete Preset JSON

```json
{
  "id": "preset_3d_pop",
  "name": "3D Pop",
  "category": "creative",
  "text": {
    "font": "Poppins-Bold",
    "size": 72,
    "color": "#FFFFFF",
    "opacity": 100,
    "tracking": 10,
    "alignment": "center",
    "case": "none"
  },
  "stroke": {
    "enabled": true,
    "color": "#000000",
    "width": 4,
    "position": "outside"
  },
  "effects": {
    "glow": {
      "enabled": false
    },
    "dropShadow": {
      "enabled": true,
      "distance": 12,
      "blur": 0,
      "angle": 135,
      "color": "#1A1A1A",
      "opacity": 100
    }
  },
  "animation": {
    "type": "scale-pop",
    "duration": 0.35,
    "easing": "easeOutBack"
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

- **Font**: Poppins Bold - Geometric, modern, punchy
- **Hard Shadow (blur: 0)**: Creates 3D offset effect
- **12px Distance**: Noticeable depth without overdoing
- **Scale Pop**: Enhances 3D entrance feel

### Best For

- ✅ Platform: YouTube, Instagram, TikTok
- ✅ Content Type: Thumbnails, intros, promotions
- ✅ Tone: Fun, engaging, eye-catching

### Avoid Using For

- ❌ Subtle documentary content
- ❌ Minimalist aesthetics
- ❌ News/serious content

---

## Font Requirements

- **Primary Font**: Poppins-Bold
- **Fallback Font**: Arial-Bold
- **Where to Download**: [Google Fonts](https://fonts.google.com/specimen/Poppins)

---

## Similar Presets

- [Social Media Bold](./01_Social_Media_Bold.md): Flatter variant
- [Gaming Alert](./06_Gaming_Alert.md): Gaming-focused impact
