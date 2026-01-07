# Karaoke Style

## Overview

- **Category**: Music
- **Complexity**: Complex
- **Use Case**: Lyrics videos, sing-along content
- **Target Audience**: Music channels, lyric video creators, karaoke content

---

## Visual Preview

### ASCII Mockup

```
┌─────────────────────────────────┐
│                                 │
│  Never gonna GIVE you up        │   Current word highlighted
│              ████               │   ← active word (different color)
│  (word-by-word color change)    │
└─────────────────────────────────┘
```

### Color Palette

- **Active**: #00D4FF (Cyan - current word)
- **Inactive**: #666666 (Gray - sung words)
- **Upcoming**: #FFFFFF (White - next words)

---

## Complete Preset JSON

```json
{
  "id": "preset_karaoke_style",
  "name": "Karaoke Style",
  "category": "music",
  "text": {
    "font": "Nunito-Bold",
    "size": 60,
    "color": "#666666",
    "activeColor": "#00D4FF",
    "opacity": 100,
    "tracking": 20,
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
      "enabled": true,
      "color": "#00D4FF",
      "intensity": 40,
      "radius": 15,
      "opacity": 80,
      "activeOnly": true
    },
    "dropShadow": {
      "enabled": true,
      "distance": 4,
      "blur": 6,
      "color": "#000000",
      "opacity": 60
    }
  },
  "animation": {
    "type": "karaoke",
    "duration": "per-word",
    "easing": "linear"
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

- **Font**: Nunito Bold - Friendly, readable, musical
- **Two-tone Color**: Clear indication of current word
- **Glow on Active**: Draws eye to current word
- **Karaoke Animation**: Word-by-word sync

### Best For

- ✅ Platform: YouTube Music, Spotify Canvas, TikTok
- ✅ Content Type: Lyric videos, sing-alongs, music content
- ✅ Tone: Musical, interactive, engaging

### Avoid Using For

- ❌ Non-music content
- ❌ Fast-paced dialogue
- ❌ Corporate presentations

---

## Font Requirements

- **Primary Font**: Nunito-Bold
- **Fallback Font**: Arial-Bold
- **Where to Download**: [Google Fonts](https://fonts.google.com/specimen/Nunito)

---

## Similar Presets

- [Typewriter](./10_Typewriter.md): Character-by-character reveal
- [Neon Glow](./03_Neon_Glow.md): Similar color scheme
