# User Flows

## Flow 1: Create Custom Preset

### Overview

User creates a new custom preset from scratch using the Style Editor.

### Steps

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  1. Open Style Editor                                       │
│     └─→ Click "➕ New" in My Presets section               │
│                                                             │
│  2. Adjust Properties                                       │
│     ├─→ Modify text (font, size, color)                    │
│     ├─→ Configure stroke (enable, width, color)            │
│     ├─→ Add effects (glow, shadow)                         │
│     └─→ Select animation type                              │
│                                                             │
│  3. Preview Changes (Real-time)                             │
│     └─→ Canvas updates within 100ms                        │
│                                                             │
│  4. Save Preset                                             │
│     ├─→ Click "Save as New Preset"                         │
│     ├─→ Enter preset name                                  │
│     └─→ Confirm save                                        │
│                                                             │
│  5. Success                                                 │
│     ├─→ Toast notification appears                         │
│     └─→ Preset appears in "My Presets"                     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Decision Points

- If user clicks Cancel → Discard changes, close editor
- If name already exists → Prompt for overwrite or rename

---

## Flow 2: Apply Preset to Multiple Layers (3-Click Workflow)

### Overview

The signature feature - changing styles on 100+ layers in 3 clicks.

### Steps

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  CLICK 1: Select Layers in AE Timeline                      │
│  ├─→ User Shift+Clicks to select multiple layers           │
│  └─→ Panel detects selection within 500ms                  │
│                                                             │
│           ↓                                                 │
│                                                             │
│  CLICK 2: Quick Change UI Appears                           │
│  ├─→ Shows layer count ("47 layers selected")              │
│  ├─→ Displays preset grid                                  │
│  └─→ User clicks desired preset                            │
│                                                             │
│           ↓                                                 │
│                                                             │
│  CLICK 3: Apply Button                                      │
│  ├─→ Click "APPLY TO SELECTED (47)"                        │
│  ├─→ Progress bar shows while processing                   │
│  └─→ All layers updated in <3 seconds                      │
│                                                             │
│           ↓                                                 │
│                                                             │
│  SUCCESS: Layers Styled                                     │
│  ├─→ Toast: "Applied to 47 layers"                         │
│  └─→ Quick Change popup closes                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Error Handling

- No text layers selected → Show "No caption layers detected"
- Mixed layer types → Only affect text layers, show count
- Apply fails → Show error, offer retry

---

## Flow 3: Import Community Preset

### Overview

User imports a .accpreset file shared by the community.

### Steps

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  1. Initiate Import                                         │
│     └─→ Click "📥 Import" button in Imported section       │
│                                                             │
│  2. File Selection                                          │
│     ├─→ System file picker opens                           │
│     └─→ Filter: .accpreset files only                      │
│                                                             │
│  3. Validation                                              │
│     ├─→ Parse JSON structure                               │
│     ├─→ Check version compatibility                        │
│     └─→ Validate required fields                           │
│                                                             │
│     ┌─ IF VALID ─────────────────────────────────────┐     │
│     │                                                 │     │
│     │  4. Preview Dialog                              │     │
│     │     ├─→ Show preset preview                    │     │
│     │     ├─→ Display metadata (name, author, tags)  │     │
│     │     └─→ "Import" / "Cancel" buttons            │     │
│     │                                                 │     │
│     │  5. Confirm Import                              │     │
│     │     ├─→ Add to Imported section                │     │
│     │     └─→ Toast: "Preset imported!"              │     │
│     │                                                 │     │
│     └─────────────────────────────────────────────────┘     │
│                                                             │
│     ┌─ IF INVALID ───────────────────────────────────┐     │
│     │  Show error dialog with specific issue         │     │
│     │  "Invalid Preset File" / "Incompatible Version"│     │
│     └─────────────────────────────────────────────────┘     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Flow 4: Export Preset for Sharing

### Steps

```
1. Right-click preset card
2. Select "Export" from context menu
3. .accpreset file generated with metadata
4. Save dialog opens
5. User saves to desired location
6. Toast: "Preset exported and ready to share!"
```

---

## Flow 5: Edit Existing Preset

### Steps

```
1. Click edit (✏️) on preset card
2. Style Editor opens with preset loaded
3. Modify properties as needed
4. Click "Save" to update
5. Toast: "Preset updated!"
6. Library refreshes with new thumbnail
```

---

## Flow 6: Browse and Select Preset

### Steps

```
1. View Preset Library (default view)
2. Scroll through categories:
   - Trending (community popular)
   - My Presets (user created)
   - Imported (from files)
3. Use filter dropdown to narrow
4. Click preset card to select
5. Selected card shows Adobe Blue border + glow (as per `03_DESIGN.MD`)
6. Double-click to open in Style Editor
```

---

## Flowchart: Complete User Journey

```
                    ┌─────────────────┐
                    │  Open Plugin    │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  Preset Library │
                    │    (Default)    │
                    └────────┬────────┘
                             │
         ┌───────────────────┼───────────────────┐
         │                   │                   │
         ▼                   ▼                   ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│   Browse/Select │ │   Quick Apply   │ │  Create/Edit    │
│     Presets     │ │ (Layers Selected│ │     Preset      │
└────────┬────────┘ └────────┬────────┘ └────────┬────────┘
         │                   │                   │
         ▼                   ▼                   ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│  Apply to New   │ │   Batch Apply   │ │   Style Editor  │
│   Transcription │ │  (3-Click Flow) │ │   (Live Preview)│
└─────────────────┘ └─────────────────┘ └────────┬────────┘
                                                 │
                                                 ▼
                                        ┌─────────────────┐
                                        │   Save Preset   │
                                        └─────────────────┘
```
