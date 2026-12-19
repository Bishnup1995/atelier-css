# atelier-css

A lightweight, zero-dependency, MIT-licensed CSS custom property theme pack for modern web apps and node-graph / React Flow canvas editors.

Swap between 5 cohesive, WCAG AA–verified themes by changing a single `data-theme="..."` attribute—no component markup changes, no runtime JS required, and zero external CDN fonts or icons.

## Included Themes

| `data-theme` | Style | Mode | Signature Palette |
| :--- | :--- | :--- | :--- |
| `neo-bento` *(default)* | **Neo-Tactile Bento** | Light | `#F3F5F9` airy dotted canvas, floating 16px white islands, `#4F46E5` indigo |
| `obsidian-aurora` | **Obsidian Aurora** | Dark | `#09090B` obsidian base, indigo/violet aurora glow, frosted dark glass |
| `cyber-blueprint` | **Cyber-Blueprint** | Dark | `#050A18` aerospace navy, cyan blueprint grid, `#22D3EE` electric cyan |
| `arcane-architect` | **Arcane Architect** | Dark | `#110E1B` velvet obsidian, starry dot grid, `#E2B765` burnished gold |
| `hardware-drafting` | **Hardware Drafting** | Light | `#F6F2EA` warm drafting paper, `#1C2127` charcoal ink, `#E05A33` terracotta & tactile keycaps |

## Installation

```bash
npm install atelier-css
```

## Quickstart

### 1. Vanilla CSS / Any Framework

Import all 5 themes (or a single standalone theme file) and set `data-theme` on `<html>` or any container:

```css
/* All 5 themes bundled */
@import "atelier-css/tokens.css";

/* Or import a single theme only */
@import "atelier-css/themes/obsidian-aurora.css";
```

```html
<html data-theme="obsidian-aurora">
  <body style="background: var(--bg); color: var(--text);">
    <div class="card">Hello atelier-css</div>
  </body>
</html>
```

```css
.card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  backdrop-filter: blur(var(--panel-blur));
}
```

### 2. Tailwind CSS v4

Import `atelier-css/tokens.css` and `atelier-css/tailwind.css` to expose every semantic token as native Tailwind utilities (`bg-bg`, `bg-surface`, `text-ink`, `text-muted`, `border-line`, `bg-accent`, `text-on-accent`, `bg-cat-1-soft`, `text-cat-1`, etc.):

```css
@import "tailwindcss";
@import "atelier-css/tokens.css";
@import "atelier-css/tailwind.css";
```

### 3. React Flow (`@xyflow/react`)

Import `atelier-css/react-flow.css` after React Flow's base stylesheet to theme nodes, edges, handles, controls, minimap, selection box, and canvas grid automatically:

```tsx
import "@xyflow/react/dist/style.css";
import "atelier-css/tokens.css";
import "atelier-css/react-flow.css";
```

### 4. Opt-in Surface Primitives (`surfaces.css`)

Want instant floating panels, frosted glass cards, keycap buttons, and inputs without writing custom CSS? Import `atelier-css/surfaces.css`:

```css
@import "atelier-css/tokens.css";
@import "atelier-css/surfaces.css";
```

Available classes: `.atelier-canvas`, `.atelier-panel`, `.atelier-card`, `.atelier-toolbar`, `.atelier-btn`, `.atelier-btn-primary`, `.atelier-input`, `.atelier-badge`, `.atelier-cat-1..4`.

### 5. Opt-in Runtime Helper (`atelier-css/theme`)

For `localStorage` persistence, URL `?theme=` support, and `prefers-color-scheme` fallback with full TypeScript types (~1 KB, zero dependencies):

```ts
import { THEMES, initTheme, setTheme, cycleTheme } from "atelier-css/theme";

// On app startup (reads ?theme=..., localStorage, or system color scheme)
const active = initTheme();

// Switch themes at runtime
setTheme("cyber-blueprint");
cycleTheme();
```

## Semantic Token Contract

Every theme implements the exact same custom properties:

- **Surfaces:** `--bg`, `--bg-2`, `--surface`, `--surface-2`
- **Borders:** `--line`, `--line-strong`
- **Typography:** `--text`, `--muted`, `--faint`
- **Accent & Status:** `--accent`, `--accent-soft`, `--on-accent`, `--ok`, `--warn`, `--bad`
- **Canvas & Geometry:** `--grid`, `--shadow`, `--shadow-sm`, `--shadow-active`, `--radius`, `--radius-sm`, `--radius-pill`
- **Category Tints:** `--cat-1`..`--cat-4` with `--cat-1-soft`..`--cat-4-soft`
- **Progressive Extensions:** `--panel-blur`, `--grid-size`, `--node-border-width`, `--keycap-shadow`, `--canvas-backdrop`, `--font-sans`, `--font-mono`, `--motion-fast`, `--motion-base`

Includes built-in `@media (prefers-reduced-motion: reduce)` support.

## Local Development & Verification

```bash
# Run automated WCAG AA contrast audit (>= 4.5:1 text, >= 3:1 UI/borders)
npm run check:contrast

# Launch the interactive React Flow demo playground
npm --prefix demo install
npm run dev

# Build the demo app
npm run build
```

## License

[MIT](./LICENSE)
