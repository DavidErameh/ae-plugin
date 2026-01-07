# Interactive Style Editor

## Overview

- **Priority**: P0 (Must Have)
- **Complexity**: High
- **Sprint**: Week 3-4
- **Dependencies**: Color picker library, font enumeration, canvas rendering

## User Story

> **As a** content creator  
> **I want to** customize every aspect of caption styling with live preview  
> **So that** I can create unique looks for my brand

---

## Functional Requirements

### Must Have

- [ ] Live preview updates in real-time (<100ms latency)
- [ ] All text properties editable (font, size, color, opacity)
- [ ] Stroke controls (width, color, position)
- [ ] Effect controls (glow, drop shadow)
- [ ] Animation selector with 8+ presets
- [ ] Positioning controls (9-point anchor system)
- [ ] "Save as Preset" button with name input
- [ ] "Reset to Default" button
- [ ] Validates all inputs (prevents crashes)

### Should Have

- [ ] Tracking (letter spacing) control
- [ ] Leading (line height) control
- [ ] Text case options (uppercase, lowercase, title)

### Nice to Have

- [ ] Preset comparison view (before/after)
- [ ] Style history (last 10 edits)

---

## Data Schema

```json
{
  "id": "preset_1735467890123",
  "version": "2.0",
  "name": "Social Media Bold",
  "category": "my-presets",
  "text": {
    "font": "Montserrat-Bold",
    "size": 72,
    "color": "#FFFFFF",
    "opacity": 100,
    "tracking": 0,
    "leading": 80,
    "alignment": "center",
    "case": "uppercase"
  },
  "stroke": {
    "enabled": true,
    "color": "#000000",
    "width": 8,
    "position": "outside",
    "opacity": 100
  },
  "effects": {
    "glow": {
      "enabled": true,
      "color": "#00D4FF",
      "intensity": 50,
      "radius": 20,
      "opacity": 80
    },
    "dropShadow": {
      "enabled": true,
      "distance": 10,
      "blur": 5,
      "angle": 135,
      "color": "#000000",
      "opacity": 75
    }
  },
  "animation": {
    "type": "scale-pop",
    "duration": 0.3,
    "easing": "easeOut"
  },
  "positioning": {
    "anchor": "bottom-center",
    "offsetX": 0,
    "offsetY": 100
  }
}
```

---

## UI Specification

```
┌──────────────────────────────────────┐
│ STYLE EDITOR                     [×] │
├──────────────────────────────────────┤
│  ┌────────────────────────────────┐  │
│  │         Sample Text            │  │ ← Live Preview
│  └────────────────────────────────┘  │
│                                      │
│ ╔════════════════════════════════╗  │
│ ║ TEXT PROPERTIES                ║  │
│ ╚════════════════════════════════╝  │
│ Font Family    [Montserrat Bold ▼]  │
│ Font Size                       72px │
│ Fill Color              [██] #FFFFFF │
│ Opacity                        100% │
│                                      │
│ ╔════════════════════════════════╗  │
│ ║ STROKE & OUTLINE               ║  │
│ ╚════════════════════════════════╝  │
│ ☑ Enable Stroke                      │
│ Stroke Color            [██] #000000 │
│ Stroke Width                     8px │
│ Position     ○Inside ●Outside ○Center│
│                                      │
│ ╔════════════════════════════════╗  │
│ ║ EFFECTS                        ║  │
│ ╚════════════════════════════════╝  │
│ ☑ Glow                               │
│   Color/Intensity/Radius controls    │
│ ☑ Drop Shadow                        │
│   Angle/Distance/Blur/Color controls │
│                                      │
│ ╔════════════════════════════════╗  │
│ ║ ANIMATION                      ║  │
│ ╚════════════════════════════════╝  │
│ Type           [Scale Pop-In     ▼]  │
│ Duration                      0.3s   │
│ Easing         [Ease Out         ▼]  │
│                                      │
│ ╔════════════════════════════════╗  │
│ ║ POSITIONING                    ║  │
│ ╚════════════════════════════════╝  │
│ 9-Point Anchor Grid                  │
│ Offset Y                      100px  │
│                                      │
│ [      SAVE AS NEW PRESET       ]   │
│ [      RESET TO DEFAULT         ]   │
└──────────────────────────────────────┘
```

---

## Technical Implementation

### Frontend (StyleEditor.js)

```javascript
class StyleEditor {
  constructor() {
    this.currentStyle = this.getDefaultStyle();
    this.previewCanvas = null;
    this.updateDebounce = null;
  }

  debouncedUpdate() {
    clearTimeout(this.updateDebounce);
    this.updateDebounce = setTimeout(() => {
      this.updatePreview();
    }, 50); // 50ms debounce
  }

  updatePreview() {
    // Canvas rendering with all style properties
    // Updates in <100ms
  }

  async savePreset() {
    const name = prompt("Enter preset name:");
    if (!name) return;

    this.currentStyle.name = name;
    this.currentStyle.id = Date.now().toString();
    this.currentStyle.thumbnail = this.previewCanvas.toDataURL();

    // Save to localStorage
    const presets = JSON.parse(localStorage.getItem("userPresets") || "[]");
    presets.push(this.currentStyle);
    localStorage.setItem("userPresets", JSON.stringify(presets));
  }
}
```

### ExtendScript (applyPreset.jsx)

```javascript
function applyPresetToLayer(layerIndex, presetJSON) {
  var comp = app.project.activeItem;
  var layer = comp.layer(layerIndex);
  var preset = JSON.parse(presetJSON);
  var textProp = layer.property("Source Text");
  var textDoc = textProp.value;

  // Apply text properties
  textDoc.font = preset.text.font;
  textDoc.fontSize = preset.text.size;
  textDoc.fillColor = hexToAEColor(preset.text.color);

  // Apply stroke
  if (preset.stroke.enabled) {
    textDoc.applyStroke = true;
    textDoc.strokeColor = hexToAEColor(preset.stroke.color);
    textDoc.strokeWidth = preset.stroke.width;
  }

  textProp.setValue(textDoc);
}
```

---

## Performance Benchmarks

| Metric           | Target |
| ---------------- | ------ |
| Preview latency  | <100ms |
| Control response | <50ms  |
| Save operation   | <200ms |

---

## Success Criteria

- [ ] Preview updates in <100ms
- [ ] All text properties modifiable
- [ ] Stroke toggle works correctly
- [ ] Effects render in preview
- [ ] Animation type selectable
- [ ] Save creates valid preset
- [ ] Reset restores defaults

---

## Related Documents

- [Visual Preset Library](./01_Visual_Preset_Library.md)
- [Animation System](./04_Animation_System.md)
- [Design System](../UI_UX_SPECS/Design_System.md)
- [Component Library](../UI_UX_SPECS/Component_Library.md)
