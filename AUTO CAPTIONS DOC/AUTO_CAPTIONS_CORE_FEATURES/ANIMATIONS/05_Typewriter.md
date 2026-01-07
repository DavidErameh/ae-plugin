# Typewriter Animation

## Overview

- **Duration**: Variable (based on text length)
- **Complexity**: Complex
- **Keyframe Count**: N (one per character)
- **Use Cases**: Tutorials, narratives, retro styling

---

## Visual Demonstration

### Start State

```
┌────────────────────────────────┐
│                                │
│        |                       │
│        (cursor blinks)         │
│                                │
└────────────────────────────────┘
```

### Mid State (50%)

```
┌────────────────────────────────┐
│                                │
│        Sample|                 │
│        (characters reveal)     │
│                                │
└────────────────────────────────┘
```

### End State (100%)

```
┌────────────────────────────────┐
│                                │
│        Sample Text             │
│        (complete)              │
│                                │
└────────────────────────────────┘
```

---

## Technical Specifications

### Keyframe Structure

```json
{
  "animation": {
    "name": "typewriter",
    "keyframes": "dynamic",
    "config": {
      "charDelay": 0.05,
      "cursorBlink": true,
      "cursorChar": "|"
    }
  }
}
```

### ExtendScript Implementation

```javascript
function applyTypewriter(textLayer, charDelay, showCursor) {
  var textProp = textLayer.property("Source Text");
  var textDoc = textProp.value;
  var fullText = textDoc.text;
  var startTime = textLayer.inPoint;

  // Use text animator for character reveal
  var animator = textLayer
    .property("ADBE Text Properties")
    .property("ADBE Text Animators")
    .addProperty("ADBE Text Animator");

  // Add range selector
  var selector = animator
    .property("ADBE Text Selectors")
    .addProperty("ADBE Text Selector");
  var start = selector.property("ADBE Text Percent Start");
  var end = selector.property("ADBE Text Percent End");

  // Animate end position
  var totalDuration = fullText.length * charDelay;
  end.setValueAtTime(startTime, 0);
  end.setValueAtTime(startTime + totalDuration, 100);

  // Add opacity property to animator
  var props = animator.property("ADBE Text Animator Properties");
  var opacity = props.addProperty("ADBE Text Opacity");
  opacity.setValue(0);
}
```

### Customizable Parameters

| Parameter  | Range     | Default | Description          |
| ---------- | --------- | ------- | -------------------- |
| Char Delay | 0.02-0.2s | 0.05s   | Time per character   |
| Cursor     | on/off    | on      | Show blinking cursor |
| Direction  | LTR/RTL   | LTR     | Reveal direction     |

---

## Variations

1. **Fast Typing** (0.03s per char) - Hacker style
2. **Slow Typing** (0.1s per char) - Dramatic reveal
3. **No Cursor** - Clean text reveal

---

## Performance Considerations

- **Render Time**: High (many keyframes)
- **Memory Usage**: Medium
- Recommend for text under 100 characters

---

## Related Animations

- [Karaoke](./06_Karaoke.md) - Word-by-word reveal
- [Fade In](./01_Fade_In.md) - Simpler alternative
