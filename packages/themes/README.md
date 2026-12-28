<p align="center">
  <img src="https://raw.githubusercontent.com/Bishnup1995/atelier-css/main/assets/banner.svg" alt="atelier-css" width="880" />
</p>

# atelier-css

Lightweight, zero-dependency, MIT-licensed CSS custom property theme pack with **5 cohesive, WCAG AA–verified themes** for modern web apps and **React Flow** (`@xyflow/react`) canvas editors.

## Install

Not on npm yet. Install it from GitHub with the steps in the [main README](https://github.com/Bishnup1995/atelier-css#installation).

## Usage

### 1. Import Tokens (and optional integrations)

```css
/* All 5 themes bundled */
@import "atelier-css/tokens.css";

/* Optional: plug-and-play .atelier-panel / .atelier-btn / .atelier-card classes */
@import "atelier-css/surfaces.css";

/* Optional: Tailwind CSS v4 @theme mapping */
@import "atelier-css/tailwind.css";

/* Optional: React Flow overrides (import after @xyflow/react/dist/style.css) */
@import "atelier-css/react-flow.css";
```

### 2. Switch Themes

Set `data-theme` on `<html>` (or any container):

```html
<html data-theme="obsidian-aurora">
<!-- neo-bento | obsidian-aurora | cyber-blueprint | arcane-architect | hardware-drafting -->
```

Or use the opt-in zero-dependency JS/TS helper:

```ts
import { initTheme, setTheme, cycleTheme, THEMES } from "atelier-css/theme";

initTheme();
setTheme("cyber-blueprint");
```

### 3. Single-Theme Imports

```css
@import "atelier-css/themes/neo-bento.css";
@import "atelier-css/themes/obsidian-aurora.css";
@import "atelier-css/themes/cyber-blueprint.css";
@import "atelier-css/themes/arcane-architect.css";
@import "atelier-css/themes/hardware-drafting.css";
```

## Documentation & Live Demo

Full token reference, Tailwind v4 examples, React Flow guide, and interactive canvas playground:
https://github.com/Bishnup1995/atelier-css

## License

MIT
