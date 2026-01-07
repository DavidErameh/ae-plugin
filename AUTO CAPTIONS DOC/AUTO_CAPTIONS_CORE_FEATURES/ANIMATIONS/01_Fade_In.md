# Fade In Animation

## Overview

- **Duration**: 0.3s (default)
- **Complexity**: Simple
- **Keyframe Count**: 2
- **Use Cases**: Universal, subtle reveals, professional content

---

## Visual Demonstration

### Start State (0%)

```
┌────────────────────────────────┐
│                                │
│                                │
│       (invisible text)         │
│         opacity: 0%            │
│                                │
└────────────────────────────────┘
```

### Mid State (50%)

```
┌────────────────────────────────┐
│                                │
│                                │
│        Sample Text             │
│         opacity: 50%           │
│        (semi-transparent)      │
└────────────────────────────────┘
```

### End State (100%)

```
┌────────────────────────────────┐
│                                │
│                                │
│        Sample Text             │
│         opacity: 100%          │
│         (fully visible)        │
└────────────────────────────────┘
```

---

## Technical Specifications

### Keyframe Structure

```json
{
  "animation": {
    "name": "fade-in",
    "keyframes": [
      {
        "time": 0,
        "properties": {
          "opacity": 0
        }
      },
      {
        "time": 1,
        "properties": {
          "opacity": 100
        }
      }
    ]
  }
}
```

### ExtendScript Implementation

```javascript
function applyFadeIn(textLayer, duration, easing) {
  var opacity = textLayer.property("Opacity");
  var startTime = textLayer.inPoint;

  // Set keyframes
  opacity.setValueAtTime(startTime, 0);
  opacity.setValueAtTime(startTime + duration, 100);

  // Apply easing
  var key1 = opacity.keyInTemporalEase(1);
  var key2 = opacity.keyOutTemporalEase(1);

  var easeIn = new KeyframeEase(0, 33);
  var easeOut = new KeyframeEase(0, 33);

  if (easing === "easeOut") {
    opacity.setTemporalEaseAtKey(2, [easeIn], [easeOut]);
  }
}
```

### Customizable Parameters

| Parameter     | Range     | Default | Description         |
| ------------- | --------- | ------- | ------------------- |
| Duration      | 0.1-2s    | 0.3s    | Animation length    |
| Easing        | 7 options | easeOut | Interpolation curve |
| Start Opacity | 0-100%    | 0%      | Initial opacity     |
| End Opacity   | 0-100%    | 100%    | Final opacity       |

---

## Easing Options

- **Linear** - Constant speed
- **Ease In** - Slow start, fast end
- **Ease Out** - Fast start, slow end (recommended)
- **Ease In Out** - Slow start and end
- **Custom bezier** - User-defined curve

---

## Performance Considerations

- **Render Time**: Minimal (<1ms per layer)
- **Memory Usage**: Low
- **Optimization Tips**:
  - Batch apply to multiple layers
  - Pre-compute keyframes

---

## Variations

1. **Fast Fade** (0.15s)
   - Quick, snappy appearance
   - Good for rapid subtitles

2. **Slow Fade** (0.5s)
   - Gentle, cinematic reveal
   - Good for dramatic moments

3. **Fade With Hold** (0.3s fade + 0.2s hold)
   - Adds emphasis to appearance

---

## Code Example

```javascript
// Client-side trigger
animationSystem.apply({
  type: "fade-in",
  duration: 0.3,
  easing: "easeOut",
  layer: selectedLayer,
});
```

---

## Visual Examples

- **Good Use Case**: Corporate presentations, documentary narration
- **Bad Use Case**: High-energy gaming content (too subtle)

---

## Related Animations

- [Scale Pop](./02_Scale_Pop.md) - More dynamic entrance
- [Blur Erase](./04_Blur_Erase.md) - Fade with blur effect
- [Slide Up](./03_Slide_Up.md) - Fade with position
