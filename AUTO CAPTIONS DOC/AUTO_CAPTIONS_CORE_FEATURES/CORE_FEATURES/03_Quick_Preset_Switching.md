# Quick Preset Switching

## Overview

- **Priority**: P0 (Must Have - CRITICAL)
- **Complexity**: Medium
- **Sprint**: Week 6
- **Dependencies**: AE layer selection detection, preset applier, batch processing

## User Story

> **As a** video editor working on tight deadlines  
> **I want to** change the style of 100+ caption layers instantly  
> **So that** I can iterate quickly based on client feedback

---

## The "3 Clicks" User Flow

1. **Click 1:** Select caption layers in AE timeline (Shift+Click)
2. **Click 2:** Panel auto-detects selection, shows "Quick Style Change" popup
3. **Click 3:** Click desired preset → Applied instantly

---

## Functional Requirements

### Must Have

- [ ] Auto-detects when caption layers are selected
- [ ] Shows quick-change UI within 200ms of selection
- [ ] Displays only relevant presets (filters out incompatible)
- [ ] Applies preset to all selected layers in <3 seconds (for 100 layers)
- [ ] Shows progress indicator for large selections
- [ ] Preserves original text content
- [ ] Undo-able in AE (single undo reverts all changes)
- [ ] Works with mixed layer types (only affects text layers)

### Should Have

- [ ] Recently used presets shown first
- [ ] Current style detection and display
- [ ] Keyboard shortcut support (Cmd/Ctrl + Shift + S)

### Nice to Have

- [ ] Preview on hover before applying
- [ ] Compare mode (split view)

---

## Technical Specifications

### Frontend Components

```javascript
// client/components/QuickStyleChange.js

class QuickStyleChange {
  constructor() {
    this.selectedLayers = [];
    this.selectedPreset = null;
    this.pollInterval = null;
  }

  init() {
    this.pollInterval = setInterval(() => {
      this.checkSelection();
    }, 500);
  }

  async checkSelection() {
    const csInterface = new CSInterface();
    csInterface.evalScript("getSelectedLayers()", (result) => {
      if (result && result !== "null") {
        const layers = JSON.parse(result);
        const textLayers = layers.filter((l) => l.type === "text");

        if (
          textLayers.length > 0 &&
          textLayers.length !== this.selectedLayers.length
        ) {
          this.selectedLayers = textLayers;
          this.showQuickChange();
        } else if (textLayers.length === 0) {
          this.selectedLayers = [];
          this.hideQuickChange();
        }
      }
    });
  }

  showQuickChange() {
    const popup = document.getElementById("quick-style-popup");
    popup.classList.add("visible");
    document.getElementById("selected-count").textContent =
      this.selectedLayers.length;
    this.detectCurrentStyle();
    this.renderPresetOptions();
  }

  async applyToSelected() {
    if (!this.selectedPreset) return;

    const preset = this.getPresetById(this.selectedPreset);
    const layerIndices = this.selectedLayers.map((l) => l.index);

    this.showProgress(0);

    const csInterface = new CSInterface();
    const presetJSON = JSON.stringify(preset);

    csInterface.evalScript(
      `applyPresetToLayers('${JSON.stringify(layerIndices)}', 
        '${presetJSON.replace(/'/g, "\\'")}')`,
      (result) => {
        if (result === "success") {
          this.showProgress(100);
          setTimeout(() => {
            this.hideQuickChange();
            this.showToast(`Applied to ${layerIndices.length} layers`);
          }, 500);
        }
      }
    );
  }
}
```

### Backend/ExtendScript

```javascript
// jsx/getSelectedLayers.jsx

function getSelectedLayers() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) return null;

  var selected = [];
  for (var i = 1; i <= comp.numLayers; i++) {
    var layer = comp.layer(i);
    if (layer.selected) {
      selected.push({
        index: i,
        name: layer.name,
        type: layer.matchName === "ADBE Text Layer" ? "text" : "other",
      });
    }
  }
  return JSON.stringify(selected);
}

function applyPresetToLayers(layerIndicesJSON, presetJSON) {
  app.beginUndoGroup("Apply Preset to Layers");
  try {
    var indices = JSON.parse(layerIndicesJSON);
    var preset = JSON.parse(presetJSON);
    var comp = app.project.activeItem;

    for (var i = 0; i < indices.length; i++) {
      applyPresetToSingleLayer(comp.layer(indices[i]), preset);
    }

    app.endUndoGroup();
    return "success";
  } catch (e) {
    app.endUndoGroup();
    return "error: " + e.toString();
  }
}
```

---

## UI Specifications

### Visual Design

```
┌─────────────────────────────────────┐
│ 🎯 QUICK STYLE CHANGE               │
├─────────────────────────────────────┤
│                                     │
│ Selected: 47 caption layers         │
│ Current: Social Media Bold          │
│                                     │
│ Change to:                          │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐       │
│ │Abc │ │Abc │ │Abc │ │Abc │       │
│ └────┘ └────┘ └────┘ └────┘       │
│ Corpo  Neon   Minimal Retro        │
│                                     │
│ ┌───────────────────────────────┐  │
│ │   APPLY TO SELECTED (47)      │  │
│ └───────────────────────────────┘  │
│         [Cancel]                    │
└─────────────────────────────────────┘
```

---

## Testing Requirements

### Performance Benchmarks

| Metric              | Target | Measurement |
| ------------------- | ------ | ----------- |
| Apply to 1 layer    | <0.5s  | Timer       |
| Apply to 100 layers | <3s    | Timer       |
| Apply to 500 layers | <15s   | Timer       |
| Selection detection | <200ms | Timer       |
| Popup display       | <100ms | Timer       |

---

## Success Criteria

- [ ] Selection detected within 500ms
- [ ] Popup appears automatically
- [ ] 100 layers styled in <3 seconds
- [ ] Single undo reverts all changes
- [ ] Original text content preserved

---

## Related Documents

- [Visual Preset Library](./01_Visual_Preset_Library.md)
- [Interactive Style Editor](./02_Interactive_Style_Editor.md)
- [Animation System](./04_Animation_System.md)
