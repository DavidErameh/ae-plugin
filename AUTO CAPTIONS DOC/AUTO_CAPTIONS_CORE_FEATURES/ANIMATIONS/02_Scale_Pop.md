# Scale Pop Animation

## Overview

- **Duration**: 0.4s (default)
- **Complexity**: Medium
- **Keyframe Count**: 3
- **Use Cases**: Social media, energetic content, attention-grabbing

---

## Visual Demonstration

### Start State (0%)

```
┌────────────────────────────────┐
│                                │
│           Sample               │
│            (80% scale)         │
│                                │
└────────────────────────────────┘
```

### Mid State (60%)

```
┌────────────────────────────────┐
│                                │
│       SAMPLE TEXT              │
│         (105% scale)           │
│        (overshoot)             │
└────────────────────────────────┘
```

### End State (100%)

```
┌────────────────────────────────┐
│                                │
│        Sample Text             │
│         (100% scale)           │
│        (settled)               │
└────────────────────────────────┘
```

---

## Technical Specifications

### Keyframe Structure

```json
{
  "animation": {
    "name": "scale-pop",
    "keyframes": [
      {
        "time": 0,
        "properties": {
          "scale": [80, 80],
          "opacity": 0
        }
      },
      {
        "time": 0.6,
        "properties": {
          "scale": [105, 105],
          "opacity": 100
        }
      },
      {
        "time": 1,
        "properties": {
          "scale": [100, 100],
          "opacity": 100
        }
      }
    ]
  }
}
```

### ExtendScript Implementation

```javascript
function applyScalePop(textLayer, duration, easing) {
  var scale = textLayer.property("Scale");
  var opacity = textLayer.property("Opacity");
  var startTime = textLayer.inPoint;

  // Scale keyframes
  scale.setValueAtTime(startTime, [80, 80]);
  scale.setValueAtTime(startTime + duration * 0.6, [105, 105]);
  scale.setValueAtTime(startTime + duration, [100, 100]);

  // Opacity keyframes
  opacity.setValueAtTime(startTime, 0);
  opacity.setValueAtTime(startTime + duration * 0.3, 100);

  // Apply bounce easing to final keyframe
  applyBounceEasing(scale, 3);
}

function applyBounceEasing(property, keyIndex) {
  var easeIn = new KeyframeEase(0, 75);
  var easeOut = new KeyframeEase(0, 75);
  property.setTemporalEaseAtKey(keyIndex, [easeIn, easeIn], [easeOut, easeOut]);
}
```

### Customizable Parameters

| Parameter   | Range    | Default | Description          |
| ----------- | -------- | ------- | -------------------- |
| Duration    | 0.2-1s   | 0.4s    | Total animation time |
| Start Scale | 50-100%  | 80%     | Initial scale        |
| Overshoot   | 100-120% | 105%    | Bounce peak          |
| End Scale   | 100%     | 100%    | Final scale          |

---

## Easing Options

- **Ease Out** - Natural bounce (recommended)
- **Ease Out Back** - Exaggerated overshoot
- **Linear** - Mechanical feel

---

## Performance Considerations

- **Render Time**: Low (~2ms per layer)
- **Memory Usage**: Low
- **Optimization Tips**:
  - Use spatial interpolation for smoother motion
  - Avoid excessive overshoot values

---

## Variations

1. **Bouncy Pop** (0.5s, 115% overshoot)
   - Playful, cartoon-like
   - Great for kids content

2. **Subtle Pop** (0.3s, 102% overshoot)
   - Professional but dynamic
   - Good for corporate with energy

3. **Quick Pop** (0.2s, 108% overshoot)
   - Snappy, TikTok-style
   - Maximum impact

---

## Code Example

```javascript
animationSystem.apply({
  type: "scale-pop",
  duration: 0.4,
  easing: "easeOutBack",
  overshoot: 105,
  layer: selectedLayer,
});
```

---

## Visual Examples

- **Good Use Case**: TikTok captions, YouTube thumbnails, gaming alerts
- **Bad Use Case**: Formal presentations, news broadcasts

---

## Related Animations

- [Fade In](./01_Fade_In.md) - Simpler alternative
- [Slide Up](./03_Slide_Up.md) - Position-based entrance
- [Glitch](./07_Glitch.md) - More chaotic energy
