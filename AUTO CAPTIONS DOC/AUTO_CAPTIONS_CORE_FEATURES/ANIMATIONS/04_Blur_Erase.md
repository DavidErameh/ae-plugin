# Blur Erase Animation

## Overview

- **Duration**: 0.4s (default)
- **Complexity**: Medium
- **Keyframe Count**: 3
- **Use Cases**: Cinematic reveals, dramatic content, film titles

---

## Visual Demonstration

### Start State (0%)

```
┌────────────────────────────────┐
│                                │
│        ░░░░░░░░░░░░            │
│         (blurred)              │
│         blur: 20px             │
│         opacity: 0%            │
└────────────────────────────────┘
```

### Mid State (60%)

```
┌────────────────────────────────┐
│                                │
│        Sample Text             │
│         (slight blur)          │
│         blur: 5px              │
│         opacity: 80%           │
└────────────────────────────────┘
```

### End State (100%)

```
┌────────────────────────────────┐
│                                │
│        Sample Text             │
│         (sharp)                │
│         blur: 0px              │
│         opacity: 100%          │
└────────────────────────────────┘
```

---

## Technical Specifications

### Keyframe Structure

```json
{
  "animation": {
    "name": "blur-erase",
    "keyframes": [
      {
        "time": 0,
        "properties": {
          "blur": 20,
          "opacity": 0
        }
      },
      {
        "time": 0.6,
        "properties": {
          "blur": 5,
          "opacity": 80
        }
      },
      {
        "time": 1,
        "properties": {
          "blur": 0,
          "opacity": 100
        }
      }
    ]
  }
}
```

### ExtendScript Implementation

```javascript
function applyBlurErase(textLayer, duration, maxBlur) {
  var startTime = textLayer.inPoint;

  // Add Gaussian Blur effect
  var blur = textLayer.Effects.addProperty("ADBE Gaussian Blur 2");
  var bluriness = blur.property("ADBE Gaussian Blur 2-0001");

  // Blur keyframes
  bluriness.setValueAtTime(startTime, maxBlur);
  bluriness.setValueAtTime(startTime + duration * 0.6, maxBlur * 0.25);
  bluriness.setValueAtTime(startTime + duration, 0);

  // Opacity keyframes
  var opacity = textLayer.property("Opacity");
  opacity.setValueAtTime(startTime, 0);
  opacity.setValueAtTime(startTime + duration * 0.6, 80);
  opacity.setValueAtTime(startTime + duration, 100);
}
```

### Customizable Parameters

| Parameter | Range                | Default  | Description          |
| --------- | -------------------- | -------- | -------------------- |
| Duration  | 0.2-1s               | 0.4s     | Animation length     |
| Max Blur  | 10-50px              | 20px     | Starting blur amount |
| Blur Type | gaussian/directional | gaussian | Blur method          |

---

## Performance Considerations

- **Render Time**: Medium (blur is GPU-intensive)
- **Memory Usage**: Medium
- **Optimization Tips**:
  - Reduce blur radius for faster renders
  - Avoid on compositions with 100+ layers

---

## Variations

1. **Soft Reveal** (0.6s, 15px blur)
2. **Sharp Focus** (0.3s, 30px blur) - Quick snap into focus
3. **Directional Blur** - Motion blur effect

---

## Related Animations

- [Fade In](./01_Fade_In.md) - Without blur
- [Scale Pop](./02_Scale_Pop.md) - Different reveal style
