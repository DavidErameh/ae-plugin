# Component Library

## Core Components

### Preset Card

The fundamental unit for displaying style presets.

#### Variants

| Variant  | Description          |
| -------- | -------------------- |
| Default  | Normal resting state |
| Hover    | Elevated with shadow |
| Selected | Cyan border + glow   |
| Loading  | Skeleton animation   |

#### Specifications

```css
.preset-card {
  width: var(--preset-card-width); /* 110px */
  height: var(--preset-card-height); /* 95px */
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--preset-card-radius);
  cursor: pointer;
  transition: all var(--transition-base);
}

.preset-card:hover {
  background: var(--bg-card-hover);
  border-color: var(--border-hover);
  transform: translateY(-2px);
  box-shadow: var(--shadow-card-hover);
}

.preset-card.selected {
  border: var(--border-selected);
  box-shadow: var(--glow-cyan);
}
```

#### Structure

```
PresetCard
├── PresetPreview (canvas, 110×70px)
├── PresetLabel (bottom, 25px)
└── PresetActions (hover-only icons)
```

---

### Style Editor

Side panel for editing preset properties.

#### Sections

1. **Preview Canvas** - Live preview area
2. **Text Properties** - Font, size, color, opacity
3. **Stroke Controls** - Width, color, position
4. **Effects** - Glow, drop shadow
5. **Animation** - Type, duration, easing
6. **Positioning** - Anchor, offset
7. **Action Buttons** - Save, Reset

#### Specifications

```css
.style-editor {
  width: var(--editor-width); /* 380px */
  height: 100%;
  background: var(--bg-panel);
  border-left: 1px solid var(--border-default);
  overflow-y: auto;
  padding: var(--space-lg);
}

.style-section {
  margin-bottom: var(--space-xl);
}

.style-section-title {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: var(--space-md);
  padding-bottom: var(--space-sm);
  border-bottom: 1px solid var(--border-default);
}
```

---

### Quick Change Popup

Floating panel for batch preset switching.

#### Trigger

- Appears when text layers selected in AE
- Auto-detects within 500ms

#### Layout

```
┌─────────────────────────────────────┐
│ 🎯 QUICK STYLE CHANGE               │
├─────────────────────────────────────┤
│ Selected: [count] caption layers    │
│ Current: [preset name]              │
│                                     │
│ [Preset Grid - 4 columns]           │
│                                     │
│ [Apply Button]                      │
│ [Cancel link]                       │
└─────────────────────────────────────┘
```

---

### Form Controls

#### Slider

```css
.slider {
  -webkit-appearance: none;
  width: 100%;
  height: var(--slider-height);
  background: var(--bg-input);
  border-radius: 2px;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: var(--slider-thumb-size);
  height: var(--slider-thumb-size);
  background: var(--accent-cyan);
  border-radius: 50%;
  cursor: pointer;
  box-shadow: var(--glow-cyan);
}
```

#### Color Picker

```css
.input-color {
  width: 40px;
  height: 32px;
  border: 1px solid var(--border-default);
  border-radius: 4px;
  cursor: pointer;
}

.input-color:hover {
  border-color: var(--accent-cyan);
}
```

#### Text Input

```css
.input-text {
  width: 100%;
  height: 32px;
  background: var(--bg-input);
  border: 1px solid var(--border-default);
  border-radius: 4px;
  padding: 0 var(--space-md);
  color: var(--text-primary);
  font-size: var(--font-size-sm);
}

.input-text:focus {
  outline: none;
  border-color: var(--accent-cyan);
  box-shadow: 0 0 0 2px var(--accent-cyan-glow);
}
```

---

### Buttons

#### Primary Button

```css
.btn-primary {
  width: 100%;
  height: 40px;
  background: var(--gradient-cyan-pink);
  border: none;
  border-radius: 6px;
  color: var(--text-primary);
  font-size: var(--font-size-base);
  font-weight: 600;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-card-hover), var(--glow-cyan);
}
```

#### Secondary Button

```css
.btn-secondary {
  width: 100%;
  height: 36px;
  background: transparent;
  border: 1px solid var(--border-default);
  border-radius: 6px;
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
  cursor: pointer;
}

.btn-secondary:hover {
  border-color: var(--border-hover);
  color: var(--text-primary);
  background: var(--bg-card);
}
```

---

### Dual Slider (Animation Timing)

```css
.dual-slider {
  position: relative;
  height: 40px;
  padding: var(--space-md) 0;
}

.dual-slider-track {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: var(--slider-height);
  background: var(--bg-input);
  border-radius: 2px;
  transform: translateY(-50%);
}

.dual-slider-range {
  position: absolute;
  height: 100%;
  background: var(--gradient-cyan-pink);
  border-radius: 2px;
}

.dual-slider-thumb.in {
  background: var(--accent-cyan);
  box-shadow: var(--glow-cyan);
}

.dual-slider-thumb.out {
  background: var(--accent-pink);
  box-shadow: var(--glow-pink);
}
```

---

### Toast Notifications

```css
.toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  padding: 12px 24px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: 8px;
  color: var(--text-primary);
  box-shadow: var(--shadow-elevated);
  animation: fadeIn var(--transition-base);
}

.toast-success {
  border-left: 4px solid var(--accent-green);
}
.toast-error {
  border-left: 4px solid var(--accent-pink);
}
.toast-info {
  border-left: 4px solid var(--accent-cyan);
}
```

---

### Progress Bar

```css
.progress-bar {
  width: 100%;
  height: 4px;
  background: var(--bg-input);
  border-radius: 2px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  background: var(--gradient-cyan-pink);
  transition: width 0.3s ease;
}
```
