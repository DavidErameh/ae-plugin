# Neon Flicker Animation

## Overview

- **Duration**: 0.3s (default)
- **Complexity**: Medium
- **Keyframe Count**: 4
- **Use Cases**: Cyberpunk aesthetic, nightlife content, neon signs

---

## Visual Demonstration

### Frame 1 (0%)

```
┌────────────────────────────────┐
│                                │
│        Sample Text             │
│        (glow: 100%)            │
│        ✨ bright ✨             │
└────────────────────────────────┘
```

### Frame 2 (33%)

```
┌────────────────────────────────┐
│                                │
│        Sample Text             │
│        (glow: 30%)             │
│        (dim)                   │
└────────────────────────────────┘
```

### Frame 3 (66%)

```
┌────────────────────────────────┐
│                                │
│        Sample Text             │
│        (glow: 80%)             │
│        ✨ bright again ✨       │
└────────────────────────────────┘
```

### Frame 4 (100%)

```
┌────────────────────────────────┐
│                                │
│        Sample Text             │
│        (glow: 100%)            │
│        ✨ stable ✨             │
└────────────────────────────────┘
```

---

## Technical Specifications

### Keyframe Structure

```json
{
  "animation": {
    "name": "neon-flicker",
    "keyframes": [
      { "time": 0.0, "glowIntensity": 100, "opacity": 100 },
      { "time": 0.1, "glowIntensity": 30, "opacity": 70 },
      { "time": 0.2, "glowIntensity": 80, "opacity": 100 },
      { "time": 0.3, "glowIntensity": 100, "opacity": 100 }
    ]
  }
}
```

### ExtendScript Implementation

```javascript
function applyNeonFlicker(textLayer, duration, glowColor) {
  var startTime = textLayer.inPoint;

  // Add glow effect
  var glow = textLayer.Effects.addProperty("ADBE Glo2");
  var intensity = glow.property("ADBE Glo2-0001");
  var radius = glow.property("ADBE Glo2-0002");

  // Set glow color
  glow.property("ADBE Glo2-0005").setValue(hexToAEColor(glowColor));

  // Flicker keyframes
  var flickerPattern = [100, 30, 80, 100];
  var frameTime = duration / flickerPattern.length;

  for (var i = 0; i < flickerPattern.length; i++) {
    intensity.setValueAtTime(startTime + i * frameTime, flickerPattern[i]);
  }

  // Opacity flicker
  var opacity = textLayer.property("Opacity");
  var opacityPattern = [100, 70, 100, 100];

  for (var i = 0; i < opacityPattern.length; i++) {
    opacity.setValueAtTime(startTime + i * frameTime, opacityPattern[i]);
  }
}
```

### Customizable Parameters

| Parameter          | Range    | Default | Description        |
| ------------------ | -------- | ------- | ------------------ |
| Duration           | 0.2-0.5s | 0.3s    | Flicker cycle      |
| Glow Color         | Any hex  | #00D4FF | Neon color         |
| Intensity Variance | 20-80%   | 30%     | How dim it gets    |
| Loop               | on/off   | off     | Continuous flicker |

---

## Variations

1. **Slow Flicker** (0.5s) - Broken neon sign
2. **Fast Strobe** (0.15s) - Rave effect
3. **Looping** - Continuous unstable neon

---

## Performance Considerations

- **Render Time**: Medium (glow effect)
- **Memory Usage**: Low-Medium
- Works well combined with other effects

---

## Related Animations

- [Glitch](./07_Glitch.md) - More chaotic tech effect
- [Fade In](./01_Fade_In.md) - Simpler introduction
