# Auto Captions - Adobe After Effects Design System v2.0

## 🎨 Design Philosophy

### Core Principles

1. **Native Integration**: Indistinguishable from AE's built-in panels
2. **Visual First**: Show, don't describe - every preset is previewed
3. **Speed Above All**: No action requires more than 3 clicks
4. **Progressive Disclosure**: Simple by default, powerful when needed

---

## 🎯 Color System (Adobe After Effects Native)

### Background Hierarchy

```css
:root {
  /* Primary Surfaces */
  --bg-app: #1e1e1e; /* Main panel background */
  --bg-panel: #2c2c2c; /* Section containers */
  --bg-card: #323232; /* Preset cards, inputs */
  --bg-card-hover: #383838; /* Interactive hover state */
  --bg-elevated: #252525; /* Modals, popovers */

  /* Specialized Surfaces */
  --bg-header: #1a1a1a; /* Panel header bar */
  --bg-input: #222222; /* Text inputs, dropdowns */
  --bg-timeline: #2a2a2a; /* Timeline scrubber track */
}
```

### Text Colors

```css
:root {
  --text-primary: #ffffff; /* Headers, labels, body */
  --text-secondary: #b0b0b0; /* Descriptions, metadata */
  --text-tertiary: #808080; /* Disabled, placeholder */
  --text-hint: #666666; /* Subtle hints */
}
```

### Accent & Semantic Colors

```css
:root {
  /* Adobe Brand */
  --accent-blue: #00a4ff; /* Primary actions, selection */
  --accent-blue-hover: #0094e6;
  --accent-blue-active: #0084cc;
  --accent-blue-glow: rgba(0, 164, 255, 0.3);

  /* Semantic Colors */
  --success: #66bb6a; /* Success states */
  --warning: #ffa726; /* Warnings, cautions */
  --error: #ef5350; /* Errors, destructive */
  --info: #42a5f5; /* Info messages */

  /* Borders & Dividers */
  --border-subtle: #3a3a3a; /* Default borders */
  --border-medium: #4a4a4a; /* Emphasized borders */
  --border-focus: #00a4ff; /* Focused inputs */
  --border-selected: 2px solid #00a4ff;
}
```

### Shadows & Effects

```css
:root {
  /* Elevation Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.5);
  --shadow-md: 0 4px 8px rgba(0, 0, 0, 0.6);
  --shadow-lg: 0 8px 16px rgba(0, 0, 0, 0.7);

  /* Selection Glow */
  --glow-selection: 0 0 8px var(--accent-blue-glow);
}
```

---

## 📐 Layout System

### Spacing Scale (8px Grid)

```css
:root {
  --space-1: 4px; /* Tight spacing within components */
  --space-2: 8px; /* Default gap between elements */
  --space-3: 12px; /* Section padding, card padding */
  --space-4: 16px; /* Major section spacing */
  --space-5: 24px; /* Panel-level margins */
  --space-6: 32px; /* Large spacing (rare) */
}
```

### Component Dimensions

```css
:root {
  /* Panel Layout */
  --panel-min-width: 280px;
  --panel-max-width: 600px;
  --panel-padding: 16px;
  --header-height: 48px;

  /* Preset Cards */
  --card-width: 110px;
  --card-height: 95px;
  --card-gap: 12px;
  --card-border-radius: 6px;

  /* Animation Cards */
  --anim-card-width: 120px;
  --anim-card-height: 100px;

  /* Controls */
  --input-height: 32px;
  --button-height: 36px;
  --button-height-lg: 40px;
  --slider-height: 4px;
  --slider-thumb: 14px;

  /* Timeline */
  --timeline-height: 48px;
  --timeline-track-height: 6px;
  --timeline-handle-size: 16px;
}
```

---

## 🔤 Typography

### Font Stack

```css
:root {
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", Arial, sans-serif;
  --font-mono: "SF Mono", Monaco, "Cascadia Code", Consolas, monospace;
}
```

### Type Scale

| Token         | Size | Weight | Line Height | Usage                |
| ------------- | ---- | ------ | ----------- | -------------------- |
| `--text-xs`   | 11px | 400    | 14px        | Metadata, timestamps |
| `--text-sm`   | 12px | 400    | 16px        | Labels, captions     |
| `--text-base` | 14px | 400    | 20px        | Body text, inputs    |
| `--text-md`   | 15px | 500    | 20px        | Subheadings          |
| `--text-lg`   | 16px | 600    | 22px        | Section headers      |
| `--text-xl`   | 18px | 600    | 24px        | Panel title          |

---

## 🧩 Component Specifications

### 1. Preset Card Component

**Visual Structure:**

```
┌─────────────────────┐
│                     │
│   [Text Preview]    │  ← Live rendered text in preset style
│                     │
│   Preset Name       │  ← 12px text, centered
│       [↓]           │  ← Download icon (hover only)
└─────────────────────┘
```

**Specifications:**

- **Size**: 110px × 95px
- **Background**: `--bg-card` (#323232)
- **Border**: 1px solid `--border-subtle` (#3a3a3a)
- **Border Radius**: 6px
- **Padding**: 8px
- **Text Preview**:
  - Centered vertically
  - Max 2 lines
  - Preview text: "Abc" or actual style example
- **Label**:
  - 12px, `--text-secondary`
  - Bottom-aligned, 8px from bottom
  - Truncate with ellipsis if too long
- **Download Icon**:
  - 16px × 16px
  - Top-right corner, 6px margin
  - Opacity 0 default, 1 on hover
  - Transition: 0.2s ease

**States:**

- **Default**: Border subtle, no shadow
- **Hover**:
  - Background → `--bg-card-hover` (#383838)
  - Border → `--border-medium` (#4a4a4a)
  - Download icon appears
  - Cursor: pointer
- **Selected**:
  - Border → 2px solid `--accent-blue`
  - Box-shadow → `--glow-selection`
  - Background → `--bg-card-hover`
- **Disabled**:
  - Opacity: 0.5
  - Cursor: not-allowed

---

### 2. Animation Preset Card

**Visual Structure:**

```
┌─────────────────────┐
│                     │
│     ABC123          │  ← Preview text with animation style
│                     │
│  Animation Name     │  ← 12px label
└─────────────────────┘
```

**Specifications:**

- **Size**: 120px × 100px
- **Background**: `--bg-card` (#323232)
- **Border**: 1px solid `--border-subtle`
- **Border Radius**: 6px
- **Padding**: 12px
- **Preview Text**: "ABC123"
  - 24px font size
  - Centered
  - Shows animation style (e.g., shadow, 3D, stroke)
- **Label**:
  - 12px, `--text-secondary`
  - Bottom-aligned, 8px from bottom
  - Truncate with ellipsis

**States:**

- **Default**: Same as preset card
- **Hover**: Same as preset card
- **Selected**:
  - Border → 2px solid `--accent-blue`
  - Box-shadow → `--glow-selection`
  - Checkmark icon (14px) in top-right corner

---

### 3. Timeline Scrubber Component

**Visual Structure:**

```
┌────────────────────────────────────┐
│  ●─────────────────────●           │  ← Track with two handles
│  ↑                     ↑           │
│  In                   Out          │
└────────────────────────────────────┘
```

**Specifications:**

- **Container Height**: 48px
- **Track**:
  - Height: 6px
  - Background: `--bg-timeline` (#2a2a2a)
  - Border-radius: 3px
- **Fill (between handles)**:
  - Background: `--accent-blue` (#00a4ff)
  - Height: 6px
- **Handles**:
  - Size: 16px diameter circle
  - Background: `--accent-blue`
  - Border: 2px solid #ffffff
  - Box-shadow: 0 2px 4px rgba(0, 0, 0, 0.4)
  - Cursor: grab (when dragging: grabbing)
- **Labels**:
  - 11px, `--text-secondary`
  - Positioned below respective handle

**Interactions:**

- Drag either handle to set in/out points
- Click track to jump playhead
- Handles snap to word boundaries (if word-level timing enabled)

---

### 4. Category Tab Bar

**Visual Structure:**

```
┌────────────────────────────────────┐
│ [Trending] [Default] [All] [Filter▼]│
└────────────────────────────────────┘
```

**Specifications:**

- **Tab Height**: 36px
- **Tab Padding**: 12px horizontal
- **Font**: 13px, 500 weight
- **Background**: Transparent
- **Border-bottom**: 2px solid transparent

**States:**

- **Default**: `--text-secondary` color
- **Hover**: `--text-primary` color
- **Active**:
  - Color: `--accent-blue`
  - Border-bottom: 2px solid `--accent-blue`
  - Font-weight: 600

---

### 5. Primary Action Button

**Specifications:**

- **Height**: 40px
- **Width**: 100% (full-width in panel)
- **Background**: `--accent-blue` (#00a4ff)
- **Text**: 14px, 600 weight, uppercase
- **Color**: `#ffffff`
- **Border-radius**: 4px
- **Box-shadow**: `--shadow-sm`

**States:**

- **Hover**:
  - Background → `--accent-blue-hover`
  - Transform: translateY(-1px)
  - Box-shadow → `--shadow-md`
- **Active/Pressed**:
  - Background → `--accent-blue-active`
  - Transform: translateY(0)
- **Disabled**:
  - Background: #505050
  - Color: #808080
  - Cursor: not-allowed

---

## 🎭 Animation Specifications

### Micro-interactions

```css
:root {
  --transition-fast: 0.1s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-base: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Animation Patterns

- **Hover**: Background color transitions (0.2s)
- **Selection**: Border + glow fade-in (0.15s)
- **Modal Enter**: Fade + scale from 0.95 to 1 (0.2s)
- **Progress**: Smooth width animation (0.4s ease-out)
- **Card Hover**: Lift 2px + shadow increase (0.2s)

---

## 📱 Panel Layout Specifications

### Main Panel Structure

```
┌──────────────────────────────────────┐
│  Auto Captions              [⚙️]     │ ← Header (48px)
├──────────────────────────────────────┤
│                                      │
│  [Quick Generate Section]            │ ← Default view (collapsible)
│  - Layer dropdown                    │
│  - Generate button                   │
│                                      │
├──────────────────────────────────────┤
│                                      │
│  [Trending] [All] [Custom] [↓]       │ ← Category tabs (36px)
│                                      │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐        │
│  │    │ │    │ │    │ │    │        │ ← Preset grid
│  └────┘ └────┘ └────┘ └────┘        │   (6 columns max)
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐        │
│  │    │ │    │ │    │ │    │        │
│  └────┘ └────┘ └────┘ └────┘        │
│                                      │
├──────────────────────────────────────┤
│                                      │
│  [Animation Presets Tab]             │ ← Secondary tab
│                                      │
│  ┌──────┐ ┌──────┐ ┌──────┐         │
│  │      │ │      │ │      │         │ ← Animation grid
│  └──────┘ └──────┘ └──────┘         │   (5 columns max)
│                                      │
│  ●────────────────●                  │ ← Timeline scrubber
│                                      │
└──────────────────────────────────────┘
```

### Responsive Behavior

- **280-350px width**: 2 columns for presets
- **350-450px width**: 3 columns for presets
- **450-550px width**: 4 columns for presets
- **550px+ width**: 5-6 columns for presets

---

## 🎯 User Flow Maps

### Primary Flow: Quick Generate (1 Click)

```
1. User opens panel
   └─ Default preset & animation already selected
2. User clicks "Generate Captions"
   └─ Uses current comp's first video layer
   └─ Applies default style + animation
   └─ Done
```

### Secondary Flow: Custom Style (3 Clicks)

```
1. User clicks "Style Presets" tab
2. User clicks desired preset card
   └─ Card highlights, preview updates
3. User clicks "Generate Captions"
   └─ Done
```

### Tertiary Flow: Custom Animation (3 Clicks)

```
1. User clicks "Animation" tab
2. User clicks animation preset
   └─ Timeline scrubber appears
   └─ User can optionally adjust in/out points
3. User clicks "Generate Captions"
   └─ Done
```

### Power User Flow: Full Customization (Max 5 Clicks)

```
1. Select custom style preset [1]
2. Switch to animation tab [2]
3. Select animation preset [3]
4. Adjust timeline in/out points [4]
5. Generate [5]
```

---

## ♿ Accessibility Standards

### Color Contrast

| Combination        | Ratio  | Grade |
| ------------------ | ------ | ----- |
| White on #1e1e1e   | 15.8:1 | AAA   |
| White on #2c2c2c   | 13.3:1 | AAA   |
| #b0b0b0 on #1e1e1e | 8.4:1  | AAA   |
| #00a4ff on #1e1e1e | 6.2:1  | AA    |

### Keyboard Navigation

- **Tab**: Navigate between interactive elements
- **Shift+Tab**: Navigate backwards
- **Enter/Space**: Activate buttons, select presets
- **Arrow Keys**: Navigate within grid layouts
- **Escape**: Close modals, deselect
- **Home/End**: Jump to first/last item in grid

### Screen Reader Support

- All cards have descriptive `aria-label`
- Progress indicators announce percentage updates
- Selected state announced as "selected"
- Tab navigation order matches visual layout

---

## 📦 Component Library Summary

### Atoms (Basic Building Blocks)

- Text labels (xs, sm, base, md, lg, xl)
- Icons (16px, 20px, 24px)
- Dividers (1px solid `--border-subtle`)

### Molecules (Combined Components)

- Preset card (thumbnail + label + download)
- Animation card (preview + label + selection)
- Timeline scrubber (track + handles + labels)
- Category tab (label + active indicator)

### Organisms (Complex Components)

- Preset grid (cards + category tabs + search)
- Animation browser (cards + timeline + preview)
- Quick generate panel (dropdown + button)
- Header bar (title + settings icon)

### Templates (Full Layouts)

- Main panel layout (all sections combined)
- Modal overlay (for settings/advanced options)
- Error/success states (toast notifications)

---

## 🔍 Design Validation Checklist

- [ ] All colors match Adobe After Effects native palette
- [ ] Text contrast meets WCAG 2.1 AAA standards
- [ ] No action requires more than 3 clicks
- [ ] Hover states are consistent across all components
- [ ] Focus indicators clearly visible for keyboard navigation
- [ ] Responsive grid adapts to panel width (280px - 600px)
- [ ] Animations respect `prefers-reduced-motion`
- [ ] All interactive elements have proper ARIA labels
- [ ] Loading states provide clear progress feedback
- [ ] Error messages are actionable and clear

---

## 📚 References

### Adobe After Effects Design Patterns

- Panel chrome: #1e1e1e background
- Adobe blue: #00a4ff for all selections
- Subtle borders: #3a3a3a
- Flat design: minimal shadows
- Compact spacing: 8px grid system

### Inspiration from CapCut

- Visual preset browsing (not dropdowns)
- Live text previews in cards
- Timeline scrubber for animation control
- Category-based filtering
- **BUT**: More professional, less colorful, AE-native feel

### AE-Specific Enhancements

- Native layer creation (not external files)
- Keyframe integration
- Expression support
- Parent-child relationships for complex animations
- Marker-based synchronization
