# Import/Export System

## Overview

- **Priority**: P2 (Nice to Have)
- **Complexity**: Medium
- **Sprint**: Week 8
- **Dependencies**: File system API, JSON parser, preset validation

## User Story

> **As a** content creator  
> **I want to** share my presets with others and use community presets  
> **So that** I can leverage the community's creativity

---

## File Format Specification

### .accpreset File Structure

```json
{
  "version": "2.0",
  "metadata": {
    "name": "Neon Cyberpunk",
    "author": "Username",
    "description": "Futuristic neon glow style",
    "tags": ["neon", "gaming", "cyberpunk"],
    "createdAt": "2025-12-29T10:00:00Z",
    "downloads": 0,
    "thumbnail": "data:image/png;base64,iVBORw0KG..."
  },
  "preset": {
    "text": {
      "font": "Montserrat-Bold",
      "size": 72,
      "color": "#00D4FF",
      "opacity": 100
    },
    "stroke": {
      "enabled": true,
      "color": "#000000",
      "width": 8,
      "position": "outside"
    },
    "effects": {
      "glow": {
        "enabled": true,
        "color": "#00D4FF",
        "intensity": 80,
        "radius": 30
      },
      "dropShadow": {
        "enabled": false
      }
    },
    "animation": {
      "type": "neon-flicker",
      "duration": 0.3,
      "easing": "easeOut"
    },
    "positioning": {
      "anchor": "bottom-center",
      "offsetY": 100
    }
  }
}
```

---

## Import Flow

1. Click **"📥 Import Preset"**
2. File picker opens (`.accpreset` filter)
3. Validate JSON structure
4. Parse thumbnail and preview
5. Show confirmation dialog with preview
6. Add to "Imported" section
7. Toast notification: "Preset imported successfully"

### Import Validation

```javascript
function validatePresetFile(json) {
  const required = ["version", "metadata", "preset"];
  const metaRequired = ["name", "author"];
  const presetRequired = ["text", "stroke", "effects"];

  // Check required fields
  for (const field of required) {
    if (!json[field]) return { valid: false, error: `Missing ${field}` };
  }

  // Validate version
  if (!json.version.startsWith("2.")) {
    return { valid: false, error: "Incompatible version" };
  }

  return { valid: true };
}
```

---

## Export Flow

1. Right-click preset card → "Export"
2. Generate `.accpreset` file
3. Save dialog opens
4. File saved to user's downloads
5. Toast notification: "Ready to share!"

### Export Function

```javascript
function exportPreset(presetId) {
  const preset = getPresetById(presetId);

  const exportData = {
    version: "2.0",
    metadata: {
      name: preset.name,
      author: preset.author || "Anonymous",
      description: preset.description || "",
      tags: preset.tags || [],
      createdAt: new Date().toISOString(),
      thumbnail: preset.thumbnail,
    },
    preset: {
      text: preset.text,
      stroke: preset.stroke,
      effects: preset.effects,
      animation: preset.animation,
      positioning: preset.positioning,
    },
  };

  const blob = new Blob([JSON.stringify(exportData, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${preset.name.replace(/\s+/g, "_")}.accpreset`;
  a.click();
}
```

---

## UI Specifications

### Import Preview Dialog

```
┌────────────────────────────────────────┐
│ IMPORT PRESET                      [×] │
├────────────────────────────────────────┤
│                                        │
│     ┌──────────────────────┐          │
│     │        Abc           │  Preview │
│     └──────────────────────┘          │
│                                        │
│ Name: Neon Cyberpunk                   │
│ Author: @username                      │
│ Tags: neon, gaming, cyberpunk          │
│                                        │
│ ┌────────────────────────────────────┐ │
│ │          IMPORT PRESET            │ │
│ └────────────────────────────────────┘ │
│              [Cancel]                  │
└────────────────────────────────────────┘
```

---

## Error Handling

```javascript
const importErrors = {
  INVALID_FORMAT: {
    title: "Invalid Preset File",
    message: "The .accpreset file is corrupted or incompatible.",
    action: "Choose Another File",
  },
  VERSION_MISMATCH: {
    title: "Incompatible Version",
    message: "This preset was created with a newer version.",
    action: "Update Plugin",
  },
  DUPLICATE_NAME: {
    title: "Preset Already Exists",
    message: "A preset with this name already exists.",
    action: "Rename or Replace",
  },
};
```

---

## Success Criteria

- [ ] Import validates file structure correctly
- [ ] Export creates valid .accpreset file
- [ ] Preview shows before import confirmation
- [ ] Imported presets appear in library
- [ ] Export/Import round-trip preserves all data

---

## Related Documents

- [Visual Preset Library](./01_Visual_Preset_Library.md)
- [Interactive Style Editor](./02_Interactive_Style_Editor.md)
