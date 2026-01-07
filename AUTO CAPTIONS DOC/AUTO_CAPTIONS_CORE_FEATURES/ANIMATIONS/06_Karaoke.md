# Karaoke Animation

## Overview

- **Duration**: Per-word (synced to audio)
- **Complexity**: Complex
- **Keyframe Count**: N (one per word)
- **Use Cases**: Music videos, lyrics, sing-along content

---

## Visual Demonstration

### Start State

```
┌────────────────────────────────┐
│                                │
│    Hello world how are you     │
│    (all grey/inactive)         │
│                                │
└────────────────────────────────┘
```

### Mid State (Word 2 Active)

```
┌────────────────────────────────┐
│                                │
│    Hello WORLD how are you     │
│          ↑ highlighted         │
│                                │
└────────────────────────────────┘
```

### End State

```
┌────────────────────────────────┐
│                                │
│    HELLO WORLD HOW ARE YOU     │
│    (all highlighted)           │
│                                │
└────────────────────────────────┘
```

---

## Technical Specifications

### Keyframe Structure

```json
{
  "animation": {
    "name": "karaoke",
    "keyframes": "dynamic",
    "config": {
      "activeColor": "#00D4FF",
      "inactiveColor": "#666666",
      "transitionDuration": 0.1
    }
  }
}
```

### ExtendScript Implementation

```javascript
function applyKaraoke(textLayer, wordTimings, activeColor) {
  var textProp = textLayer.property("Source Text");
  var textDoc = textProp.value;
  var words = textDoc.text.split(" ");

  // Create text animator
  var animator = textLayer
    .property("ADBE Text Properties")
    .property("ADBE Text Animators")
    .addProperty("ADBE Text Animator");

  // Add fill color property
  var props = animator.property("ADBE Text Animator Properties");
  var fillColor = props.addProperty("ADBE Text Fill Color");
  fillColor.setValue(hexToAEColor(activeColor));

  // Animate based on word timings
  var selector = animator
    .property("ADBE Text Selectors")
    .addProperty("ADBE Text Selector");
  var start = selector.property("ADBE Text Index Start");
  var end = selector.property("ADBE Text Index End");

  var charIndex = 0;
  for (var i = 0; i < wordTimings.length; i++) {
    var word = words[i];
    var timing = wordTimings[i];

    start.setValueAtTime(timing.start, charIndex);
    end.setValueAtTime(timing.start, charIndex);
    end.setValueAtTime(timing.end, charIndex + word.length);

    charIndex += word.length + 1; // +1 for space
  }
}
```

### Customizable Parameters

| Parameter      | Range     | Default | Description            |
| -------------- | --------- | ------- | ---------------------- |
| Active Color   | Any hex   | #00D4FF | Highlighted word color |
| Inactive Color | Any hex   | #666666 | Unhighlighted color    |
| Transition     | 0.05-0.3s | 0.1s    | Color change speed     |

---

## Variations

1. **Scale Karaoke** - Active word scales up
2. **Glow Karaoke** - Active word has glow effect
3. **Underline Karaoke** - Line appears under active word

---

## Performance Considerations

- **Render Time**: High
- **Memory Usage**: High (many keyframes)
- Requires accurate word timing data

---

## Related Animations

- [Typewriter](./05_Typewriter.md) - Character-by-character
- [Neon Flicker](./08_Neon_Flicker.md) - Can combine for effect
