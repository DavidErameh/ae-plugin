# Animations Documentation

This directory contains detailed specifications for all animation presets available in Auto Captions V2. Each animation includes implementation details, customization options, and performance considerations.

---

## Animations Overview

| Animation                            | Duration | Keyframes | Complexity | Use Case                |
| ------------------------------------ | -------- | --------- | ---------- | ----------------------- |
| [Fade In](./01_Fade_In.md)           | 0.3s     | 2         | Simple     | Universal, subtle       |
| [Scale Pop](./02_Scale_Pop.md)       | 0.4s     | 3         | Medium     | Social media, energetic |
| [Slide Up](./03_Slide_Up.md)         | 0.5s     | 2         | Simple     | Professional, clean     |
| [Blur Erase](./04_Blur_Erase.md)     | 0.4s     | 3         | Medium     | Cinematic, dramatic     |
| [Typewriter](./05_Typewriter.md)     | Variable | N         | Complex    | Tutorials, narratives   |
| [Karaoke](./06_Karaoke.md)           | Per-word | N         | Complex    | Music videos, lyrics    |
| [Glitch](./07_Glitch.md)             | 0.2s     | 8         | Complex    | Gaming, tech content    |
| [Neon Flicker](./08_Neon_Flicker.md) | 0.3s     | 4         | Medium     | Cyberpunk, nightlife    |

---

## Animation Categories

### Simple Animations (2 keyframes)

- **Fade In** - Opacity transition
- **Slide Up** - Position transition

_Best for:_ Professional content, corporate videos, subtle branding

### Medium Animations (3-4 keyframes)

- **Scale Pop** - Bouncy scale effect
- **Blur Erase** - Focus reveal
- **Neon Flicker** - Glow pulse

_Best for:_ Social media, YouTube, engaging content

### Complex Animations (5+ keyframes)

- **Typewriter** - Character-by-character reveal
- **Karaoke** - Word-by-word highlighting
- **Glitch** - Multi-property distortion

_Best for:_ Music videos, gaming content, creative projects

---

## Common Parameters

All animations share these customizable parameters:

| Parameter | Range     | Default | Description               |
| --------- | --------- | ------- | ------------------------- |
| Duration  | 0.1-2s    | Varies  | Total animation length    |
| Easing    | 7 options | easeOut | Keyframe interpolation    |
| Delay     | 0-1s      | 0       | Wait before starting      |
| Speed     | 0.5x-3x   | 1x      | Playback speed multiplier |

---

## Easing Options

```javascript
const easingFunctions = {
  linear: [0, 0, 1, 1],
  easeIn: [0.42, 0, 1, 1],
  easeOut: [0, 0, 0.58, 1],
  easeInOut: [0.42, 0, 0.58, 1],
  easeInBack: [0.6, -0.28, 0.735, 0.045],
  easeOutBack: [0.175, 0.885, 0.32, 1.275],
  easeInOutBack: [0.68, -0.55, 0.265, 1.55],
};
```

---

## Performance Guidelines

| Animation Type | Render Impact | Recommended Layers |
| -------------- | ------------- | ------------------ |
| Simple         | Low           | 500+ layers        |
| Medium         | Medium        | 200-500 layers     |
| Complex        | High          | <200 layers        |

---

## Quick Links

- [Animation System Feature](../CORE_FEATURES/04_Animation_System.md)
- [Style Editor Integration](../CORE_FEATURES/02_Interactive_Style_Editor.md)
- [Design System](../UI_UX_SPECS/Design_System.md)
