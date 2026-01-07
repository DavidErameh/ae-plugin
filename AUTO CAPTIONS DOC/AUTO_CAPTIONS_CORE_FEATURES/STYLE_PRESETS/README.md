# Style Presets Documentation

This directory contains detailed specifications for all default style presets included in Auto Captions V2. Each preset includes complete JSON configuration, design rationale, and platform recommendations.

---

## Presets Overview

| #   | Preset                                         | Category  | Animation    | Best For            |
| --- | ---------------------------------------------- | --------- | ------------ | ------------------- |
| 1   | [Social Media Bold](./01_Social_Media_Bold.md) | Social    | Scale Pop    | TikTok, Reels       |
| 2   | [Corporate Clean](./02_Corporate_Clean.md)     | Corporate | Fade In      | Business videos     |
| 3   | [Neon Glow](./03_Neon_Glow.md)                 | Creative  | Neon Flicker | Gaming, nightlife   |
| 4   | [Retro Wave](./04_Retro_Wave.md)               | Creative  | Fade In      | 80s aesthetic       |
| 5   | [Minimal White](./05_Minimal_White.md)         | Minimal   | Fade In      | Documentary         |
| 6   | [Gaming Alert](./06_Gaming_Alert.md)           | Gaming    | Scale Pop    | Streams, highlights |
| 7   | [Glitch Effect](./07_Glitch_Effect.md)         | Creative  | Glitch       | Tech content        |
| 8   | [3D Pop](./08_3D_Pop.md)                       | Creative  | Scale Pop    | Eye-catching        |
| 9   | [Karaoke Style](./09_Karaoke_Style.md)         | Music     | Karaoke      | Lyrics, music       |
| 10  | [Typewriter](./10_Typewriter.md)               | Narrative | Typewriter   | Tutorials           |

---

## Preset Categories

### Social Media

High-impact, bold styles optimized for mobile viewing.

- Social Media Bold
- Gaming Alert

### Corporate

Professional, clean styles for business content.

- Corporate Clean
- Minimal White

### Creative

Eye-catching effects for standout content.

- Neon Glow
- Retro Wave
- Glitch Effect
- 3D Pop

### Music & Narrative

Specialized styles for specific content types.

- Karaoke Style
- Typewriter

---

## Common Preset Structure

All presets follow this JSON schema:

```json
{
  "id": "preset_name",
  "name": "Display Name",
  "category": "category",
  "text": {
    "font": "Font-Name",
    "size": 72,
    "color": "#FFFFFF",
    "opacity": 100
  },
  "stroke": {
    "enabled": true,
    "color": "#000000",
    "width": 8,
    "position": "outside"
  },
  "effects": {
    "glow": {},
    "dropShadow": {}
  },
  "animation": {
    "type": "animation-name",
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

## Platform Recommendations

| Platform        | Recommended Size | Presets                          |
| --------------- | ---------------- | -------------------------------- |
| TikTok          | 72px             | Social Media Bold, Gaming Alert  |
| Instagram Reels | 65px             | Social Media Bold, Minimal White |
| YouTube         | 60px             | Corporate Clean, 3D Pop          |
| YouTube Shorts  | 68px             | Social Media Bold                |
| LinkedIn        | 55px             | Corporate Clean                  |
| Twitter/X       | 60px             | Minimal White                    |

---

## Accessibility Guidelines

All presets are designed with accessibility in mind:

- **Contrast Ratio**: Minimum 4.5:1 (WCAG AA)
- **Stroke Required**: For text on variable backgrounds
- **Readable Fonts**: Sans-serif primary fonts
- **Color Blind Safe**: Tested with color blindness simulators

---

## Quick Links

- [Visual Preset Library](../CORE_FEATURES/01_Visual_Preset_Library.md)
- [Interactive Style Editor](../CORE_FEATURES/02_Interactive_Style_Editor.md)
- [Design System](../UI_UX_SPECS/Design_System.md)
