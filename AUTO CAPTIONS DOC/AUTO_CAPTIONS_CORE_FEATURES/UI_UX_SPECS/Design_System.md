# Design System Specification

## Core Tokens

### Color System

#### Backgrounds (Adobe Native)

```css
:root {
  --bg-app: #1e1e1e; /* Main panel background */
  --bg-panel: #2c2c2c; /* Section containers */
  --bg-card: #323232; /* Preset cards, inputs */
  --bg-card-hover: #383838; /* Interactive hover state */
  --bg-elevated: #252525; /* Modals, popovers */
  --bg-input: #222222; /* Text inputs, dropdowns */
  --bg-header: #1a1a1a; /* Header bar */
  --bg-timeline: #2a2a2a; /* Scrubber track */
}
```

#### Accent Colors (Adobe Brand)

```css
:root {
  --accent-blue: #00a4ff; /* Primary actions, selection */
  --accent-blue-hover: #0094e6;
  --accent-blue-active: #0084cc;
  --accent-blue-glow: rgba(0, 164, 255, 0.3);

  /* Semantic */
  --success: #66bb6a;
  --warning: #ffa726;
  --error: #ef5350;
  --info: #42a5f5;
}
```

#### Text Colors

```css
:root {
  --text-primary: #ffffff;
  --text-secondary: #b0b0b0;
  --text-tertiary: #808080;
  --text-hint: #666666;
}
```

#### Borders

```css
:root {
  --border-subtle: #3a3a3a;
  --border-medium: #4a4a4a;
  --border-focus: #00a4ff;
  --border-selected: 2px solid #00a4ff;
}
```

---

### Shadows & Glows

```css
:root {
  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.5);
  --shadow-md: 0 4px 8px rgba(0, 0, 0, 0.6);
  --shadow-lg: 0 8px 16px rgba(0, 0, 0, 0.7);

  /* Glows */
  --glow-selection: 0 0 8px var(--accent-blue-glow);
}
```

---

### Gradients

_Note: Adobe Native design relies on flat colors and subtle gradients only for specific interactive states, avoiding the heavy purples/pinks of the previous theme._

```css
:root {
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

## Spacing System

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
}
```

### Usage Guidelines

- **4px**: Tight spacing within components
- **8px**: Default gap (Standard Grid)
- **12px**: Card padding
- **16px**: Major section gaps
- **24px**: Panel margins

---

## Component Sizes

```css
:root {
  --panel-min-width: 280px;
  --panel-max-width: 600px;

  --card-width: 110px;
  --card-height: 95px;
  --anim-card-width: 120px;
  --anim-card-height: 100px;

  --input-height: 32px;
  --button-height: 36px;
  --header-height: 48px;

  --slider-height: 4px;
  --slider-thumb: 14px;
}
```

---

## Transitions

```css
:root {
  --transition-fast: 0.1s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-base: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## Visual Language

### Design Patterns

#### Grid Layouts

- Responsive 2-6 columns based on panel width
- Cards maintain aspect ratio
- 8px-12px gap

#### Card Design

- Rounded corners (6px)
- Subtle border (#3a3a3a)
- Selection uses **Adobe Blue** border (#00a4ff) + Glow
- Hover darkened background + White icon

#### Controls

- Native look and feel
- Blue primary action buttons
- Flat backgrounds

---

## Accessibility Standards

### Color Contrast

| Combination        | Ratio  | Grade |
| ------------------ | ------ | ----- |
| White on #1e1e1e   | 15.8:1 | AAA   |
| #b0b0b0 on #1e1e1e | 8.4:1  | AAA   |
| #00a4ff on #1e1e1e | 6.2:1  | AA    |

### Interaction

- Visible focus rings (#00a4ff)
- Full keyboard support (Tab, Arrows, Enter)
- ARIA labels on all inputs
