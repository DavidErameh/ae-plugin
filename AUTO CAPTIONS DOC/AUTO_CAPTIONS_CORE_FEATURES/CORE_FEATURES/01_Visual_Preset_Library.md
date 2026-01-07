# Visual Preset Library

## Overview

- **Priority**: P0 (Must Have)
- **Complexity**: Medium
- **Sprint**: Week 5
- **Dependencies**: Local storage system, thumbnail generator, PresetManager class

## User Story

> **As a** video editor  
> **I want to** browse presets visually with real previews  
> **So that** I can instantly see what each style looks like before applying

---

## Functional Requirements

### Must Have

- [ ] Grid displays 6-8 presets per row (responsive)
- [ ] Each card shows live-rendered preview text ("Abc")
- [ ] Selection state shows cyan border (2px, glowing)
- [ ] Hover state lifts card with shadow
- [ ] Categories: "Trending", "My Presets", "Imported"
- [ ] Search/filter functionality (top-right dropdown)
- [ ] Lazy loading for 50+ presets (performance)
- [ ] Empty state for "My Presets" section

### Should Have

- [ ] Download count display for trending presets
- [ ] Favorite/star functionality
- [ ] Quick actions (edit, delete) on hover
- [ ] Keyboard navigation support

### Nice to Have

- [ ] Drag-and-drop reordering for My Presets
- [ ] Bulk selection mode
- [ ] Recently used presets section

---

## Technical Specifications

### Frontend Components

```javascript
// client/components/PresetLibrary.js

class PresetLibrary {
  constructor() {
    this.presets = [];
    this.selectedPreset = null;
    this.categories = ["trending", "my-presets", "imported"];
    this.gridContainer = null;
    this.searchQuery = "";
    this.activeFilter = "all";
  }

  async loadPresets() {
    // Load from localStorage + default presets
    const defaultPresets = await fetch("/presets/default-presets.json");
    const userPresets = JSON.parse(localStorage.getItem("userPresets") || "[]");
    const imported = JSON.parse(
      localStorage.getItem("importedPresets") || "[]"
    );

    this.presets = {
      trending: defaultPresets.filter((p) => p.trending),
      "my-presets": userPresets,
      imported: imported,
    };

    this.render();
  }

  renderPresetCard(preset) {
    return `
      <div class="preset-card ${preset.id === this.selectedPreset ? "selected" : ""}" 
           data-preset-id="${preset.id}"
           onclick="presetLibrary.selectPreset('${preset.id}')">
        <div class="preset-preview">
          <canvas id="preview-${preset.id}" width="110" height="95"></canvas>
        </div>
        <div class="preset-label">${preset.name}</div>
        <div class="preset-actions">
          ${
            preset.category === "my-presets"
              ? `
            <button onclick="presetLibrary.editPreset('${preset.id}')">✏️</button>
            <button onclick="presetLibrary.deletePreset('${preset.id}')">🗑️</button>
          `
              : ""
          }
          ${preset.downloads ? `<span class="download-count">📥 ${preset.downloads}</span>` : ""}
        </div>
      </div>
    `;
  }

  generateThumbnail(preset) {
    const canvas = document.getElementById(`preview-${preset.id}`);
    const ctx = canvas.getContext("2d");

    // Clear canvas
    ctx.clearRect(0, 0, 110, 95);

    // Apply preset styles
    ctx.font = `${preset.text.size * 0.4}px ${preset.text.font}`;
    ctx.fillStyle = preset.text.color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Draw stroke if enabled
    if (preset.stroke.enabled) {
      ctx.strokeStyle = preset.stroke.color;
      ctx.lineWidth = preset.stroke.width * 0.4;
      ctx.strokeText("Abc", 55, 47);
    }

    // Draw fill
    ctx.fillText("Abc", 55, 47);

    // Apply glow effect (simplified for preview)
    if (preset.effects.glow.enabled) {
      ctx.shadowColor = preset.effects.glow.color;
      ctx.shadowBlur = preset.effects.glow.radius * 0.4;
    }
  }

  selectPreset(presetId) {
    this.selectedPreset = presetId;
    this.render();

    // Emit event for other components
    window.dispatchEvent(
      new CustomEvent("preset-selected", {
        detail: { presetId },
      })
    );
  }

  filterPresets(query) {
    this.searchQuery = query.toLowerCase();
    this.render();
  }

  setFilter(filter) {
    this.activeFilter = filter;
    this.render();
  }

  editPreset(presetId) {
    // Open style editor with preset loaded
    window.dispatchEvent(
      new CustomEvent("edit-preset", {
        detail: { presetId },
      })
    );
  }

  deletePreset(presetId) {
    if (!confirm("Delete this preset?")) return;

    const userPresets = JSON.parse(localStorage.getItem("userPresets") || "[]");
    const updated = userPresets.filter((p) => p.id !== presetId);
    localStorage.setItem("userPresets", JSON.stringify(updated));

    this.loadPresets();
    this.showToast("Preset deleted", "info");
  }

  showToast(message, type) {
    // Toast notification implementation
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }
}

// Initialize
const presetLibrary = new PresetLibrary();
```

### Backend/ExtendScript

```javascript
// No ExtendScript required for library display
// Presets are stored client-side in localStorage
```

### Data Schema

```json
{
  "presets": {
    "trending": [
      {
        "id": "preset_social_bold",
        "name": "Social Media Bold",
        "category": "trending",
        "thumbnail": "data:image/png;base64,...",
        "downloads": 2450,
        "trending": true
      }
    ],
    "my-presets": [],
    "imported": []
  }
}
```

---

## UI Specifications

### Visual Design

```
┌─────────────────────────────────────────────────────────┐
│ PRESET LIBRARY                              🔍 All ▼    │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ Trending ────────────────────────────────────────────  │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐     │
│ │Abc │ │Abc │ │Abc │ │Abc │ │Abc │ │Abc │ │Abc │     │
│ │📥 2k│ │📥 1k│ │⭐  │ │📥  │ │📥  │ │📥  │ │📥  │     │
│ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘     │
│  Neon   Bold  Retro  Glow   3D    Minimal  Glitch    │
│                                                         │
│ My Presets ──────────────────────────────────── ➕ New │
│ ┌────┐ ┌────┐ ┌────┐                                  │
│ │Abc │ │Abc │ │Abc │                                  │
│ │✏️ 🗑️│ │✏️ 🗑️│ │✏️ 🗑️│                                  │
│ └────┘ └────┘ └────┘                                  │
│ Social  Corp  Karaoke                                  │
│                                                         │
│ Imported ────────────────────────────────────── 📥     │
│ ┌────┐ ┌────┐                                          │
│ │Abc │ │Abc │                                          │
│ │📦  │ │📦  │                                          │
│ └────┘ └────┘                                          │
│ Movie  Gaming                                          │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Component Hierarchy

```
PresetLibrary
├── Header
│   ├── Title ("PRESET LIBRARY")
│   ├── SearchInput
│   └── FilterDropdown
│
├── CategorySection (Trending)
│   ├── CategoryHeader
│   │   ├── Title
│   │   └── ViewToggle
│   └── PresetGrid
│       └── PresetCard[] (7-8 per row)
│
├── CategorySection (My Presets)
│   ├── CategoryHeader
│   │   ├── Title
│   │   └── AddNewButton
│   └── PresetGrid
│       └── PresetCard[] (with edit/delete)
│
├── CategorySection (Imported)
│   ├── CategoryHeader
│   │   ├── Title
│   │   └── ImportButton
│   └── PresetGrid
│       └── PresetCard[]
│
└── EmptyState (when category is empty)
```

### Card Specifications

| Property            | Value             |
| ------------------- | ----------------- |
| Width               | 110px             |
| Height              | 95px              |
| Border Radius       | 8px               |
| Background          | #1a1a1a           |
| Hover Background    | #222222           |
| Selected Border     | 2px solid #00d4ff |
| Gap Between Cards   | 12px              |
| Preview Area Height | 70px              |
| Label Height        | 25px              |

---

## Implementation Steps

### Phase 1: Data Foundation

1. Create `PresetManager` class with CRUD operations
2. Define localStorage structure for presets
3. Create default presets JSON file (10 presets)
4. Implement preset validation schema

### Phase 2: Grid Layout

1. Build responsive CSS grid (6-8 columns)
2. Create PresetCard component
3. Implement thumbnail canvas renderer
4. Add hover and selection states

### Phase 3: Categories & Filtering

1. Implement category sections with headers
2. Add search functionality
3. Create filter dropdown (All, Text, Animation, Effects)
4. Build empty state component

### Phase 4: Actions & Events

1. Add edit/delete buttons for user presets
2. Implement selection event dispatch
3. Add toast notifications
4. Create "Add New" button flow

---

## Testing Requirements

### Unit Tests

- [ ] PresetManager CRUD operations work correctly
- [ ] Thumbnail generation produces valid canvas output
- [ ] Search filters presets by name correctly
- [ ] Category filters work as expected
- [ ] Selection state updates properly

### Integration Tests

- [ ] Loading presets from localStorage succeeds
- [ ] Saving new preset updates library display
- [ ] Deleting preset removes from all views
- [ ] Edit opens Style Editor with correct data
- [ ] Import adds preset to Imported category

### Performance Benchmarks

| Metric                    | Target     | Measurement |
| ------------------------- | ---------- | ----------- |
| Initial load (10 presets) | <200ms     | Timer       |
| Initial load (50 presets) | <500ms     | Timer       |
| Thumbnail render          | <50ms each | Timer       |
| Search response           | <100ms     | Timer       |
| Selection feedback        | <50ms      | Timer       |

---

## Edge Cases & Error Handling

### Edge Cases

1. **Case**: No presets in My Presets category
   - **Solution**: Show empty state with "Create your first preset" CTA

2. **Case**: localStorage quota exceeded
   - **Solution**: Show warning, prompt to delete old presets

3. **Case**: Corrupted preset data in storage
   - **Solution**: Validate on load, skip invalid entries, log error

4. **Case**: Font used in preset not installed
   - **Solution**: Use fallback font for preview, show warning icon

### Error Messages

```javascript
{
  "NO_PRESETS": {
    "title": "No Presets Yet",
    "message": "Create your first custom preset using the Style Editor.",
    "action": "Create Preset"
  },
  "STORAGE_WARNING": {
    "title": "Storage Almost Full",
    "message": "You're using 80% of preset storage. Consider deleting unused presets.",
    "action": "Manage Presets"
  },
  "LOAD_ERROR": {
    "title": "Failed to Load Presets",
    "message": "Some presets couldn't be loaded. They may be corrupted.",
    "action": "Retry"
  }
}
```

---

## Success Criteria

- [ ] Grid displays at least 6 presets per row on 1920px screen
- [ ] Each card shows accurate style preview
- [ ] Selection shows cyan glow effect
- [ ] Hover lifts card with shadow animation
- [ ] All 3 categories render correctly
- [ ] Search filters within 100ms
- [ ] Edit/Delete actions work for user presets only
- [ ] Empty state displays when category is empty

---

## Related Documents

- [Interactive Style Editor](./02_Interactive_Style_Editor.md) - For creating/editing presets
- [Quick Preset Switching](./03_Quick_Preset_Switching.md) - Uses presets from library
- [Component Library](../UI_UX_SPECS/Component_Library.md) - Card and grid specifications
- [Design System](../UI_UX_SPECS/Design_System.md) - Color and spacing tokens
- [Style Presets](../STYLE_PRESETS/README.md) - Default preset configurations
