# atelier-css

Lightweight, zero-dependency CSS custom property theme pack with 5 cohesive, WCAG AA–verified themes for modern web apps and node-graph / React Flow canvas editors.

## Install

```bash
npm install atelier-css
```

## Usage

```css
/* All 5 themes */
@import "atelier-css/tokens.css";

/* Optional plug-and-play surface & button primitives */
@import "atelier-css/surfaces.css";

/* Optional Tailwind CSS v4 @theme mapping */
@import "atelier-css/tailwind.css";

/* Optional React Flow overrides */
@import "atelier-css/react-flow.css";
```

Switch themes at runtime via HTML attribute or the opt-in JS/TS helper:

```html
<html data-theme="neo-bento">
<!-- neo-bento | obsidian-aurora | cyber-blueprint | arcane-architect | hardware-drafting -->
```

```ts
import { initTheme, setTheme, cycleTheme, THEMES } from "atelier-css/theme";

initTheme();
setTheme("obsidian-aurora");
```

Or import a single theme file:

- `atelier-css/themes/neo-bento.css`
- `atelier-css/themes/obsidian-aurora.css`
- `atelier-css/themes/cyber-blueprint.css`
- `atelier-css/themes/arcane-architect.css`
- `atelier-css/themes/hardware-drafting.css`

## License

MIT
