# Glitch Animation

## Overview

- **Duration**: 0.2s (default)
- **Complexity**: Complex
- **Keyframe Count**: 8
- **Use Cases**: Gaming content, tech videos, cyberpunk aesthetic

---

## Visual Demonstration

### Start State

```
┌────────────────────────────────┐
│                                │
│        Sample Text             │
│        (stable)                │
│                                │
└────────────────────────────────┘
```

### Glitch State (Random Frames)

```
┌────────────────────────────────┐
│                                │
│      S̶a̶m̷p̸l̵e̶ ̵T̴e̸x̶t̷             │
│        ↑ RGB split + shake     │
│        (distorted)             │
└────────────────────────────────┘
```

### End State

```
┌────────────────────────────────┐
│                                │
│        Sample Text             │
│        (stable again)          │
│                                │
└────────────────────────────────┘
```

---

## Technical Specifications

### Keyframe Structure

```json
{
  "animation": {
    "name": "glitch",
    "keyframes": [
      { "time": 0.0, "offset": [0, 0], "rgbSplit": 0 },
      { "time": 0.03, "offset": [5, -2], "rgbSplit": 10 },
      { "time": 0.06, "offset": [-3, 1], "rgbSplit": 5 },
      { "time": 0.09, "offset": [8, 0], "rgbSplit": 15 },
      { "time": 0.12, "offset": [-5, 2], "rgbSplit": 8 },
      { "time": 0.15, "offset": [2, -1], "rgbSplit": 12 },
      { "time": 0.18, "offset": [-1, 0], "rgbSplit": 3 },
      { "time": 0.2, "offset": [0, 0], "rgbSplit": 0 }
    ]
  }
}
```

### ExtendScript Implementation

```javascript
function applyGlitch(textLayer, duration, intensity) {
  var position = textLayer.property("Position");
  var startTime = textLayer.inPoint;
  var originalPos = position.value;

  // Random position offsets
  var offsets = [
    [0, 0],
    [5, -2],
    [-3, 1],
    [8, 0],
    [-5, 2],
    [2, -1],
    [-1, 0],
    [0, 0],
  ];

  var frameDuration = duration / 8;
  for (var i = 0; i < offsets.length; i++) {
    var time = startTime + i * frameDuration;
    var offset = offsets[i];
    position.setValueAtTime(time, [
      originalPos[0] + offset[0] * intensity,
      originalPos[1] + offset[1] * intensity,
    ]);
  }

  // Add RGB split effect
  addRGBSplit(textLayer, duration, intensity);
}

function addRGBSplit(layer, duration, intensity) {
  var shift = layer.Effects.addProperty("ADBE Shift Channels");
  // Animate channel offset for RGB split effect
}
```

### Customizable Parameters

| Parameter | Range    | Default | Description             |
| --------- | -------- | ------- | ----------------------- |
| Duration  | 0.1-0.5s | 0.2s    | Glitch duration         |
| Intensity | 1-20     | 10      | Shake/split amount      |
| Frequency | 4-16     | 8       | Number of glitch frames |

---

## Variations

1. **Subtle Glitch** - Light shake, no RGB split
2. **Heavy Glitch** - Intense distortion
3. **Looping Glitch** - Continuous effect

---

## Performance Considerations

- **Render Time**: Medium-High
- **Memory Usage**: Medium
- Uses multiple effects (position + channel shift)

---

## Related Animations

- [Neon Flicker](./08_Neon_Flicker.md) - Different tech aesthetic
- [Scale Pop](./02_Scale_Pop.md) - Simpler entrance
