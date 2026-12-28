<p align="center">
  <img src="./assets/banner.svg" alt="atelier-css — Zero-dependency CSS token theme pack for web apps and React Flow canvases" width="880" />
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-4F46E5?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/dependencies-0-0F766E?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/WCAG_AA-100%2F100_pass-0F766E?style=flat-square" alt="WCAG AA 100/100" />
  <img src="https://img.shields.io/badge/packed_size-8.1_kB-22D3EE?style=flat-square" alt="8.1 kB packed" />
  <img src="https://img.shields.io/badge/themes-5_cohesive-E2B765?style=flat-square" alt="5 Themes" />
</p>

**`atelier-css`** is a lightweight, zero-dependency, MIT-licensed CSS custom property theme pack built for modern web apps and node-graph / **React Flow** (`@xyflow/react`) canvas editors.

Swap between **5 high-craft, WCAG AA–verified themes** by changing a single `data-theme="..."` attribute—without touching component markup, loading external CDN fonts/icons, or pulling in a runtime framework.

---

## Included Themes

| `data-theme` | Theme Name | Mode | Visual Character |
| :--- | :--- | :--- | :--- |
| `neo-bento` *(default)* | **Neo-Tactile Bento** | Light | Airy `#F3F5F9` dotted canvas, floating 16px white bento islands, `#4F46E5` indigo & 4 crisp category tints |
| `obsidian-aurora` | **Obsidian Aurora** | Dark | Deep `#09090B` obsidian base, indigo/violet ambient aurora glow, frosted translucent dark glass |
| `cyber-blueprint` | **Cyber-Blueprint** | Dark | Aerospace navy `#050A18`, luminous cyan blueprint grid, bevelled glass panels & `#22D3EE` cyan accents |
| `arcane-architect` | **Arcane Architect** | Dark | Velvet obsidian `#110E1B`, starry dot grid, `#E2B765` burnished gold hairlines & warm cream `#F4EDE1` ink |
| `hardware-drafting` | **Hardware Drafting** | Light | Warm cream drafting paper `#F6F2EA`, `#1C2127` charcoal ink, `#E05A33` terracotta & tactile keycap controls |

---

## Installation

`atelier-css` is not on npm yet, so install it from this repository.

**npm:** run these in your project's folder:

```bash
git clone --depth 1 https://github.com/Bishnup1995/atelier-css.git
npm pack ./atelier-css/packages/themes
npm install ./atelier-css-0.1.0.tgz
```

Then delete the cloned `atelier-css` folder and commit `atelier-css-0.1.0.tgz` with your project, because `package.json` now points to it.

**pnpm:**

```bash
pnpm add "github:Bishnup1995/atelier-css#path:/packages/themes"
```

**No install:** copy [`packages/themes/tokens.css`](./packages/themes/tokens.css) into your project, or try it in a plain HTML page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Bishnup1995/atelier-css@main/packages/themes/tokens.css" />
```

> `npm install github:Bishnup1995/atelier-css` does not work: npm installs the whole repository instead of the theme package, so the imports below are not found.

---

## Quickstart Usage

### 1. Vanilla CSS / Any Framework (React, Vue, Svelte, Astro, HTML)

Import all 5 themes (or a single standalone theme file) and set `data-theme` on `<html>` or any subtree container:

```css
/* All 5 themes bundled (~9.8 kB raw) */
@import "atelier-css/tokens.css";

/* Or import only one theme (~1.8 kB raw) */
@import "atelier-css/themes/obsidian-aurora.css";
```

```html
<!doctype html>
<html lang="en" data-theme="obsidian-aurora">
  <body style="background: var(--bg); color: var(--text);">
    <section class="panel">
      <h1>Canvas Inspector</h1>
      <p style="color: var(--muted);">Swaps cleanly across all 5 themes.</p>
      <button class="primary">Deploy</button>
    </section>
  </body>
</html>
```

```css
.panel {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  backdrop-filter: blur(var(--panel-blur));
}

.primary {
  background: var(--accent);
  color: var(--on-accent);
  border-radius: var(--radius-sm);
  box-shadow: var(--keycap-shadow);
}
```

---

### 2. React Flow (`@xyflow/react`)

Import `atelier-css/react-flow.css` **after** React Flow's base stylesheet to theme the canvas background, dotted/line grid, nodes, edges, edge labels, handles, controls, selection box, and minimap automatically:

```tsx
import { ReactFlow, Background, MiniMap, Controls } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import "atelier-css/tokens.css";
import "atelier-css/react-flow.css";
import { initTheme, setTheme } from "atelier-css/theme";

initTheme(); // restores saved theme or system light/dark preference

export function GraphEditor({ nodes, edges }) {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background color="var(--grid)" />
        <Controls />
        <MiniMap nodeColor="var(--accent)" />
      </ReactFlow>
      <button onClick={() => setTheme("cyber-blueprint")}>
        Switch to Blueprint
      </button>
    </div>
  );
}
```

---

### 3. Tailwind CSS v4

Import `atelier-css/tailwind.css` to map every semantic token into native Tailwind v4 `@theme inline` utilities:

```css
@import "tailwindcss";
@import "atelier-css/tokens.css";
@import "atelier-css/tailwind.css";
```

```html
<div class="bg-bg text-ink p-6">
  <div class="bg-surface border border-line rounded-panel shadow-panel p-4">
    <span class="bg-cat-1-soft text-cat-1 px-2 py-1 rounded-control text-xs font-mono">
      EDGE
    </span>
    <p class="text-muted mt-2">Zero hardcoded colors.</p>
    <button class="bg-accent text-on-accent rounded-control px-3 py-1.5 mt-3">
      Save Changes
    </button>
  </div>
</div>
```

---

### 4. Opt-in Plug-and-Play Surface Primitives (`surfaces.css`)

Want instant floating bento panels, frosted dark glass, and hardware drafting keycap buttons without writing custom CSS?

```css
@import "atelier-css/tokens.css";
@import "atelier-css/surfaces.css";
```

| Class | What it styles |
| :--- | :--- |
| `.atelier-canvas` | Full canvas backdrop (`--bg` + `--canvas-backdrop`) |
| `.atelier-panel` | Floating island / frosted glass panel (`--surface`, `--line`, `--radius`, `--shadow`, `--panel-blur`) |
| `.atelier-card` | Elevated card / palette tile (`--surface-2`, `--node-border-width`, `--keycap-shadow`) |
| `.atelier-toolbar` | Floating bottom or top pill toolbar |
| `.atelier-btn`, `.atelier-btn-primary` | Tactile buttons with focus ring and active press feedback |
| `.atelier-input` | Theme-aware text input & select control |
| `.atelier-badge`, `.atelier-cat-1..4` | Monospace status & category-tinted badges |

---

### 5. Opt-in Runtime Theme Helper (`atelier-css/theme`)

Zero-dependency, SSR-safe ESM helper (~1 KB) with full TypeScript definitions:

```ts
import {
  THEMES,
  THEME_IDS,
  initTheme,
  setTheme,
  getTheme,
  cycleTheme,
  isThemeId,
} from "atelier-css/theme";

// 1. Initialize on startup: checks ?theme=..., then localStorage, then prefers-color-scheme
const active = initTheme({
  defaultLight: "neo-bento",
  defaultDark: "obsidian-aurora",
  queryParam: "theme",
});

// 2. Switch & persist
setTheme("arcane-architect");

// 3. Cycle through all 5 themes
cycleTheme();

// 4. Render a theme switcher from metadata
THEMES.forEach((t) => console.log(t.id, t.name, t.mode, t.accent));
```

---

## AI Coding Agent Skill (`SKILL.md`)

Using **Antigravity, Claude Code, Cursor, or Codex** to build your UI? Install the bundled [`atelier-css` Agent Skill](./skills/atelier-css/SKILL.md) so your coding agent automatically uses the semantic token contract, never hardcodes hex colors, and wires React Flow / Tailwind v4 / `surfaces.css` cleanly across all 5 themes:

```bash
# Install via the open Skills CLI
npx skills add Bishnup1995/atelier-css
```

Or copy [skills/atelier-css/SKILL.md](./skills/atelier-css/SKILL.md) directly into your project's skills folder (`.agents/skills/atelier-css/SKILL.md`, `.claude/skills/atelier-css/SKILL.md`, or `.gemini/antigravity/skills/atelier-css/SKILL.md`).

---

## Package Exports

| Import Path | Description |
| :--- | :--- |
| `atelier-css` / `atelier-css/tokens.css` | All 5 themes + `prefers-reduced-motion` rules |
| `atelier-css/surfaces.css` | Opt-in panel, card, button, input, and badge classes |
| `atelier-css/tailwind.css` | Tailwind CSS v4 `@theme inline` mapping |
| `atelier-css/react-flow.css` | `@xyflow/react` canvas, node, edge, handle, control & minimap styles |
| `atelier-css/theme` | Optional JS/TS runtime switcher (`theme.js` + `theme.d.ts`) |
| `atelier-css/themes/<id>.css` | Individual standalone theme CSS file |

---

## Semantic Token Contract

Every theme implements the exact same custom property contract:

| Group | Tokens |
| :--- | :--- |
| **Surfaces** | `--bg`, `--bg-2`, `--surface`, `--surface-2` |
| **Borders** | `--line`, `--line-strong` |
| **Typography** | `--text`, `--muted`, `--faint`, `--font-sans`, `--font-mono` |
| **Accent & Status** | `--accent`, `--accent-soft`, `--on-accent`, `--ok`, `--warn`, `--bad` |
| **Canvas & Geometry** | `--grid`, `--grid-size`, `--canvas-backdrop`, `--shadow`, `--shadow-sm`, `--shadow-active`, `--radius`, `--radius-sm`, `--radius-pill` |
| **Category Tints** | `--cat-1`, `--cat-1-soft`, `--cat-2`, `--cat-2-soft`, `--cat-3`, `--cat-3-soft`, `--cat-4`, `--cat-4-soft` |
| **Theme Extensions** | `--panel-blur`, `--node-border-width`, `--keycap-shadow`, `--motion-fast`, `--motion-base`, `--ease-standard` |

---

## Accessibility & Contrast Verification

Every theme is automatically verified by [scripts/check-contrast.mjs](./scripts/check-contrast.mjs) (compositing translucent glass surfaces over `--bg`):

- **Text contrast:** `>= 4.5:1` (`--text`, `--muted`, `--faint` on `--bg`/`--surface`/`--surface-2`, and `--on-accent` on `--accent`)
- **UI & border contrast:** `>= 3.0:1` (`--line-strong`, `--accent`, `--ok`, `--warn`, `--bad`, and `--cat-1..4`)
- **Motion safety:** Collapses transitions and animations automatically under `@media (prefers-reduced-motion: reduce)`

Run the audit locally:

```bash
npm run check:contrast
```

---

## Interactive Demo Playground

Preview all 5 themes live on a generic architecture canvas (`Client`, `Gateway`, `Core Service`, `Cache`, `Database`, `Queue`, `Worker`) with a drag-and-drop palette, node inspector, live token viewer, and floating toolbar:

```bash
npm --prefix demo install
npm run dev
```

Build the demo for production:

```bash
npm run build
```

---

## Publishing to npm

```bash
cd packages/themes
npm login
npm publish --access public
```

## License

[MIT](./LICENSE) © 2026 Bishnu
