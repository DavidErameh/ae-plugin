# Design System Specification

## Design Tokens

### Color System

#### Backgrounds (Ultra Dark Theme)

```css
:root {
  --bg-app: #0a0a0a; /* App background */
  --bg-panel: #141414; /* Panel/section background */
  --bg-card: #1a1a1a; /* Preset card background */
  --bg-card-hover: #222222; /* Card hover state */
  --bg-card-selected: #252525; /* Selected card */
  --bg-elevated: #0d0d0d; /* Modals, dropdowns */
  --bg-input: #1c1c1c; /* Form inputs */
}
```

#### Accent Colors (Cyberpunk Palette)

```css
:root {
  --accent-cyan: #00d4ff;
  --accent-cyan-glow: rgba(0, 212, 255, 0.4);
  --accent-pink: #ff006e;
  --accent-pink-glow: rgba(255, 0, 110, 0.4);
  --accent-purple: #b800e6;
  --accent-green: #00ff9f;
  --accent-yellow: #ffd600;
  --accent-orange: #ff6b35;
}
```

#### Text Colors

```css
:root {
  --text-primary: #ffffff;
  --text-secondary: #a0a0a0;
  --text-tertiary: #666666;
  --text-disabled: #404040;
}
```

#### Borders

```css
:root {
  --border-default: #2a2a2a;
  --border-hover: #3a3a3a;
  --border-focus: var(--accent-cyan);
  --border-selected: 2px solid var(--accent-cyan);
}
```

---

### Shadows & Glows

```css
:root {
  /* Shadows */
  --shadow-card: 0 4px 12px rgba(0, 0, 0, 0.5);
  --shadow-card-hover: 0 8px 24px rgba(0, 0, 0, 0.7);
  --shadow-elevated: 0 12px 40px rgba(0, 0, 0, 0.8);

  /* Glows */
  --glow-cyan: 0 0 20px var(--accent-cyan-glow);
  --glow-pink: 0 0 20px var(--accent-pink-glow);
}
```

---

### Gradients

```css
:root {
  --gradient-cyan-pink: linear-gradient(135deg, #00d4ff 0%, #ff006e 100%);
  --gradient-purple-pink: linear-gradient(135deg, #b800e6 0%, #ff006e 100%);
  --gradient-cyan-purple: linear-gradient(135deg, #00d4ff 0%, #b800e6 100%);
  --gradient-overlay: linear-gradient(
    180deg,
    transparent 0%,
    rgba(0, 0, 0, 0.8) 100%
  );
}
```

---

## Typography

### Font Stack

```css
:root {
  --font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
```

### Type Scale

| Token              | Size | Usage                    |
| ------------------ | ---- | ------------------------ |
| `--font-size-xs`   | 11px | Labels, metadata         |
| `--font-size-sm`   | 12px | Secondary text, captions |
| `--font-size-base` | 14px | Body text, inputs        |
| `--font-size-lg`   | 16px | Section headers          |
| `--font-size-xl`   | 18px | Panel titles             |

---

## Spacing System

```css
:root {
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 12px;
  --space-lg: 16px;
  --space-xl: 24px;
  --space-2xl: 32px;
}
```

### Usage Guidelines

- **4px**: Tight spacing within components
- **8px**: Default gap between related elements
- **12px**: Card padding, form spacing
- **16px**: Section separation
- **24px**: Major section gaps
- **32px**: Page-level margins

---

## Component Sizes

```css
:root {
  --preset-card-width: 110px;
  --preset-card-height: 95px;
  --preset-card-gap: 12px;
  --preset-card-radius: 8px;
  --editor-width: 380px;
  --toolbar-height: 56px;
  --slider-height: 4px;
  --slider-thumb-size: 16px;
}
```

---

## Transitions

```css
:root {
  --transition-fast: 0.15s ease;
  --transition-base: 0.2s ease;
  --transition-slow: 0.3s ease;
}
```

### Usage

- **Fast**: Hover states, small UI feedback
- **Base**: Standard transitions, panels
- **Slow**: Modal appearances, page transitions

---

## Visual Language

### Design Patterns from References

#### Grid Layouts

- Preset library uses 6-8 column responsive grid
- Cards maintain consistent aspect ratio
- Gap of 12px between cards

#### Card Design

- Rounded corners (8px radius)
- Subtle border (#2a2a2a)
- Selection uses cyan glow effect
- Hover lifts card with shadow

#### Controls

- Sliders use gradient tracks (cyan → pink)
- Buttons use gradient backgrounds for primary actions
- Toggle switches with smooth transitions

---

## Accessibility Standards

### Color Contrast

| Combination        | Ratio | Grade |
| ------------------ | ----- | ----- |
| White on #0a0a0a   | 21:1  | AAA   |
| White on #1a1a1a   | 14:1  | AAA   |
| #a0a0a0 on #0a0a0a | 7:1   | AAA   |
| Cyan on #0a0a0a    | 8:1   | AA    |

### Keyboard Navigation

- Tab order follows visual layout
- Focus states clearly visible (cyan border + glow)
- Escape closes modals/popups
- Enter activates buttons

### Screen Reader Support

- All interactive elements have appropriate ARIA labels
- Dynamic content updates announced
- Meaningful alt text for preview images
