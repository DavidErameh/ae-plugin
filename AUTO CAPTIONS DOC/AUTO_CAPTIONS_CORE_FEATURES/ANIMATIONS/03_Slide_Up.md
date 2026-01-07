# Slide Up Animation

## Overview

- **Duration**: 0.5s (default)
- **Complexity**: Simple
- **Keyframe Count**: 2
- **Use Cases**: Professional content, clean reveals, documentaries

---

## Visual Demonstration

### Start State (0%)

```
┌────────────────────────────────┐
│                                │
│                                │
│                                │
│        Sample Text             │
│         ↑ +50px below          │
└────────────────────────────────┘
```

### End State (100%)

```
┌────────────────────────────────┐
│                                │
│                                │
│        Sample Text             │
│         (final position)       │
│                                │
└────────────────────────────────┘
```

---

## Technical Specifications

### Keyframe Structure

```json
{
  "animation": {
    "name": "slide-up",
    "keyframes": [
      {
        "time": 0,
        "properties": {
          "position": [0, 50],
          "opacity": 0
        }
      },
      {
        "time": 1,
        "properties": {
          "position": [0, 0],
          "opacity": 100
        }
      }
    ]
  }
}
```

### ExtendScript Implementation

```javascript
function applySlideUp(textLayer, duration, easing, distance) {
  var position = textLayer.property("Position");
  var opacity = textLayer.property("Opacity");
  var startTime = textLayer.inPoint;
  var originalPos = position.value;

  // Position keyframes
  position.setValueAtTime(startTime, [
    originalPos[0],
    originalPos[1] + distance,
  ]);
  position.setValueAtTime(startTime + duration, originalPos);

  // Opacity keyframes
  opacity.setValueAtTime(startTime, 0);
  opacity.setValueAtTime(startTime + duration * 0.5, 100);

  // Apply easing
  applyEaseOut(position, 2);
}
```

### Customizable Parameters

| Parameter | Range              | Default | Description      |
| --------- | ------------------ | ------- | ---------------- |
| Duration  | 0.2-1s             | 0.5s    | Animation length |
| Distance  | 20-100px           | 50px    | Slide distance   |
| Direction | up/down/left/right | up      | Slide direction  |

---

## Variations

1. **Slide Down** - Enter from above
2. **Slide Left** - Enter from right
3. **Slide Right** - Enter from left
4. **Quick Slide** (0.25s) - Snappy entrance

---

## Code Example

```javascript
animationSystem.apply({
  type: "slide-up",
  duration: 0.5,
  distance: 50,
  easing: "easeOut",
  layer: selectedLayer,
});
```

---

## Related Animations

- [Fade In](./01_Fade_In.md) - No position change
- [Scale Pop](./02_Scale_Pop.md) - Scale-based entrance
