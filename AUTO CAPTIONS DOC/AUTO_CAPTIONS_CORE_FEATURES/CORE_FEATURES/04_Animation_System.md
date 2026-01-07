# Animation System

## Overview

- **Priority**: P1 (Should Have)
- **Complexity**: High
- **Sprint**: Week 7
- **Dependencies**: Keyframe engine, timing controls, easing functions

## User Story

> **As a** social media content creator  
> **I want to** add dynamic animations to my captions  
> **So that** my videos have professional, eye-catching effects

---

## Built-in Animations (Launch Set)

| Animation        | Description                     | Keyframes | Duration |
| ---------------- | ------------------------------- | --------- | -------- |
| **Fade In**      | Opacity 0→100                   | 2 keys    | 0.3s     |
| **Scale Pop**    | Scale 80%→105%→100% with bounce | 3 keys    | 0.4s     |
| **Slide Up**     | Position Y +50→0 with ease      | 2 keys    | 0.5s     |
| **Blur Erase**   | Blur 20→0 with opacity fade     | 3 keys    | 0.4s     |
| **Typewriter**   | Character reveal left-to-right  | N keys    | Variable |
| **Karaoke**      | Word-by-word color change       | N keys    | Per-word |
| **Glitch**       | Position shake + RGB split      | 8 keys    | 0.2s     |
| **Neon Flicker** | Glow intensity pulse            | 4 keys    | 0.3s     |

---

## Timing Control UI

```
┌─────────────────────────────────────┐
│ ANIMATION TIMING                    │
├─────────────────────────────────────┤
│ In Point              [00:00:12:15] │
│ Out Point             [00:00:14:20] │
│                                     │
│ Duration Control                    │
│ ┌───●─────────────────────────●───┐ │
│ │░░░▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░│ │
│ └───────────────────────────────────┘ │
│  In: 0.2s          Out: 0.3s        │
│                                     │
│ Animation Speed              1.0x   │
│ ├──────────●────────────────────┤  │
└─────────────────────────────────────┘
```

---

## Technical Specifications

### Keyframe Engine

```javascript
// jsx/animationEngine.jsx

function applyAnimation(layerIndex, animType, duration, easing) {
  var comp = app.project.activeItem;
  var layer = comp.layer(layerIndex);
  var fps = comp.frameRate;
  var startTime = layer.inPoint;

  app.beginUndoGroup("Apply Animation");

  switch (animType) {
    case "fade":
      applyFadeIn(layer, duration, easing, startTime);
      break;
    case "scale-pop":
      applyScalePop(layer, duration, easing, startTime);
      break;
    case "slide-up":
      applySlideUp(layer, duration, easing, startTime);
      break;
  }

  app.endUndoGroup();
}

function applyFadeIn(layer, duration, easing, startTime) {
  var opacity = layer.property("Opacity");
  opacity.setValueAtTime(startTime, 0);
  opacity.setValueAtTime(startTime + duration, 100);
  applyEasing(opacity, 1, 2, easing);
}

function applyScalePop(layer, duration, easing, startTime) {
  var scale = layer.property("Scale");
  scale.setValueAtTime(startTime, [80, 80]);
  scale.setValueAtTime(startTime + duration * 0.6, [105, 105]);
  scale.setValueAtTime(startTime + duration, [100, 100]);
}
```

### Easing Functions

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

## Animation Schema

```json
{
  "animation": {
    "type": "scale-pop",
    "duration": 0.3,
    "easing": "easeOut",
    "delay": 0,
    "inDuration": 0.3,
    "outDuration": 0.3
  }
}
```

---

## Success Criteria

- [ ] All 8 animations implemented and working
- [ ] Timing controls affect animation duration
- [ ] Easing options change keyframe interpolation
- [ ] Animations preview in editor before applying
- [ ] Speed control (0.5x - 3x) functional

---

## Related Documents

- [01_Fade_In.md](../ANIMATIONS/01_Fade_In.md)
- [02_Scale_Pop.md](../ANIMATIONS/02_Scale_Pop.md)
- [Interactive Style Editor](./02_Interactive_Style_Editor.md)
