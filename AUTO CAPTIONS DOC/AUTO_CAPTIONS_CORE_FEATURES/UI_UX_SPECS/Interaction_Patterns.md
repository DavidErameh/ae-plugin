# Interaction Patterns

## Hover States

### Preset Card Hover

---

## Hover States

### Preset Card Hover

```css
.preset-card:hover {
  background: var(--bg-card-hover); /* #222222 */
  border-color: var(--border-medium);
  transform: translateY(-1px); /* Lift effect */
  box-shadow: var(--shadow-sm);
}

/* Action buttons appear on hover */
.preset-card:hover .download-icon {
  opacity: 1;
}
```

### Button Hover

```css
.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.btn-secondary:hover {
  border-color: var(--border-hover);
  color: var(--text-primary);
  background: var(--bg-card);
}
```

### Slider Thumb Hover

```css
.slider::-webkit-slider-thumb:hover {
  transform: scale(1.2);
}
```

---

## Focus States

All interactive elements have visible focus indicators for keyboard navigation.

### General Focus Ring

```css
*:focus-visible {
  outline: none;
  border-color: var(--border-focus);
  box-shadow: 0 0 0 1px var(--border-focus);
}
```

### Input Focus

```css
.input-text:focus {
  outline: none;
  border-color: var(--accent-cyan);
  box-shadow: 0 0 0 2px var(--accent-cyan-glow);
}
```

### Card Focus

```css
.preset-card:focus-visible {
  border: var(--border-selected);
  box-shadow: var(--glow-selection);
}
```

---

## Loading States

### Skeleton Loading (Preset Cards)

```css
.preset-card.loading {
  background: linear-gradient(
    90deg,
    var(--bg-card) 0%,
    var(--bg-card-hover) 50%,
    var(--bg-card) 100%
  );
  background-size: 200% 100%;
  animation: skeleton 1.5s ease-in-out infinite;
}

@keyframes skeleton {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
```

### Progress Indicator (Batch Apply)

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
  transition: width 0.3s ease-out;
}
```

### Spinner (Small Operations)

```css
.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid var(--bg-card);
  border-top-color: var(--accent-cyan);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
```

---

## Error States

### Input Error

```css
.input-text.error {
  border-color: var(--accent-pink);
  box-shadow: 0 0 0 2px var(--accent-pink-glow);
}

.input-error-message {
  color: var(--accent-pink);
  font-size: var(--font-size-xs);
  margin-top: var(--space-xs);
}
```

### Toast Error

```css
.toast-error {
  border-left: 4px solid var(--accent-pink);
}
```

### Inline Error

```
┌────────────────────────────────┐
│ ⚠️ Font not found             │
│ Using fallback: Arial          │
└────────────────────────────────┘
```

---

## Empty States

### No Presets (My Presets)

```
┌─────────────────────────────────────┐
│                                     │
│           ┌───────────┐            │
│           │    ➕     │            │
│           └───────────┘            │
│                                     │
│    Create your first preset         │
│                                     │
│    Use the Style Editor to          │
│    design a custom caption style    │
│                                     │
│    [ Create Preset ]                │
│                                     │
└─────────────────────────────────────┘
```

### No Search Results

```
┌─────────────────────────────────────┐
│                                     │
│           🔍                        │
│                                     │
│    No presets found                 │
│    Try a different search term      │
│                                     │
│    [ Clear Search ]                 │
│                                     │
└─────────────────────────────────────┘
```

---

## Micro-interactions

### Selection Feedback

```css
.preset-card.selected {
  border: var(--border-selected);
  box-shadow: var(--glow-selection);
  animation: selectPulse 0.2s ease;
}

@keyframes selectPulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.02);
  }
  100% {
    transform: scale(1);
  }
}
```

### Save Success

```css
@keyframes saveSuccess {
  0% {
    background-color: var(--accent-green);
  }
  100% {
    background-color: transparent;
  }
}

.save-success {
  animation: saveSuccess 0.5s ease;
}
```

### Toggle Switch

```css
.toggle-switch {
  transition: background-color var(--transition-fast);
}

.toggle-switch.active {
  background-color: var(--accent-cyan);
}

.toggle-thumb {
  transition: transform var(--transition-fast);
}

.toggle-switch.active .toggle-thumb {
  transform: translateX(18px);
}
```

---

## Panel Transitions

### Editor Slide In

```css
.style-editor {
  transform: translateX(100%);
  transition: transform var(--transition-slow);
}

.style-editor.open {
  transform: translateX(0);
}
```

### Popup Fade In

```css
.quick-style-popup {
  opacity: 0;
  transform: translateY(10px);
  transition: all var(--transition-base);
  pointer-events: none;
}

.quick-style-popup.visible {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}
```

---

## Animation Timing Reference

| Element            | Duration | Easing                       |
| ------------------ | -------- | ---------------------------- |
| Hover states       | 0.2s     | cubic-bezier(0.4, 0, 0.2, 1) |
| Panel transitions  | 0.3s     | cubic-bezier(0.4, 0, 0.2, 1) |
| Selection feedback | 0.15s    | ease                         |
| Toast appearance   | 200ms    | ease                         |
| Progress updates   | 300ms    | ease                         |
| Skeleton pulse     | 1500ms   | ease-in-out                  |
