---
name: atelier-css
description: Apply and customize the atelier-css zero-dependency CSS token theme pack (5 WCAG AA themes: neo-bento, obsidian-aurora, cyber-blueprint, arcane-architect, hardware-drafting) in web apps, Tailwind CSS v4 projects, and React Flow (@xyflow/react) canvas editors. Use whenever styling an app with atelier-css, adding a multi-theme switcher, or theming node-graph / workflow canvases without hardcoded colors.
---

# atelier-css Agent Skill

Use **`atelier-css`** to theme modern web apps and node-graph / **React Flow** (`@xyflow/react`) canvas editors with 5 cohesive, WCAG AA–verified themes that swap cleanly via a single `data-theme="..."` attribute.

## Core Rules (Always Follow)

1. **Never hardcode hex, RGB, or HSL colors** in component styles when using `atelier-css`. Always reference the semantic CSS custom properties (`var(--bg)`, `var(--surface)`, `var(--text)`, `var(--accent)`, etc.) or Tailwind v4 theme utilities (`bg-bg`, `bg-surface`, `text-ink`, `border-line`, `bg-accent`).
2. **Preserve theme character across all 5 themes** by wiring these progressive tokens on floating panels, cards, and interactive controls:
   - `backdrop-filter: blur(var(--panel-blur));` (enables frosted glass on dark themes, `0px` on light themes)
   - `box-shadow: var(--shadow);` on panels and `var(--keycap-shadow)` on tactile buttons/palette cards
   - `border: var(--node-border-width) solid var(--line);` on nodes and cards
   - `background-image: var(--canvas-backdrop);` on the main canvas container
3. **Never load external CDN fonts or icon libraries** unless the user explicitly asks; `atelier-css` provides `--font-sans` and `--font-mono` system stacks and works cleanly with inline SVGs.
4. **Respect WCAG AA contrast:** Always pair `--on-accent` with `--accent` backgrounds, and pair `--text` / `--muted` / `--faint` with `--bg` / `--surface` / `--surface-2`.

## Available Themes (`data-theme`)

| `data-theme` | Mode | Best For |
| :--- | :--- | :--- |
| `neo-bento` *(default `:root`)* | Light | Airy modern SaaS, floating white 16px bento islands, indigo `#4F46E5` primary |
| `obsidian-aurora` | Dark | Sleek dark-mode apps, frosted translucent dark glass, subtle indigo/violet aurora glow |
| `cyber-blueprint` | Dark | Engineering HUDs, aerospace navy `#050A18`, luminous cyan `#22D3EE` blueprint grid |
| `arcane-architect` | Dark | Atelier / creative dark mode, velvet obsidian `#110E1B`, burnished antique gold `#E2B765` |
| `hardware-drafting` | Light | Editorial / technical schematics, warm cream `#F6F2EA`, charcoal ink `#1C2127`, terracotta `#E05A33` keycaps |

## Installation & Imports

```bash
npm install atelier-css
```

Choose only the entrypoints the project needs:

| Entrypoint | Purpose |
| :--- | :--- |
| `atelier-css/tokens.css` | All 5 themes + `prefers-reduced-motion` rules (required base) |
| `atelier-css/themes/<id>.css` | Single standalone theme file (if only 1 theme is needed) |
| `atelier-css/surfaces.css` | Opt-in ready-made classes (`.atelier-canvas`, `.atelier-panel`, `.atelier-card`, `.atelier-toolbar`, `.atelier-btn`, `.atelier-btn-primary`, `.atelier-input`, `.atelier-badge`, `.atelier-cat-1..4`) |
| `atelier-css/tailwind.css` | Tailwind CSS v4 `@theme inline` mapping |
| `atelier-css/react-flow.css` | `@xyflow/react` overrides (import **after** `@xyflow/react/dist/style.css`) |
| `atelier-css/theme` | Optional ~1 KB SSR-safe JS/TS helper (`THEMES`, `initTheme`, `setTheme`, `getTheme`, `cycleTheme`) |

## Recipes

### 1. Vanilla CSS / HTML + Opt-in Surface Primitives

```css
@import "atelier-css/tokens.css";
@import "atelier-css/surfaces.css";
```

```html
<html lang="en" data-theme="neo-bento">
  <body class="atelier-canvas">
    <aside class="atelier-panel" style="padding: 16px;">
      <span class="atelier-badge atelier-cat-1">EDGE</span>
      <input class="atelier-input" placeholder="Filter nodes..." />
      <button class="atelier-btn atelier-btn-primary">Deploy</button>
    </aside>
  </body>
</html>
```

### 2. React Flow (`@xyflow/react`) Canvas Editor

Import order matters—place `atelier-css/react-flow.css` **after** React Flow's base stylesheet:

```tsx
import { ReactFlow, Background, BackgroundVariant, MiniMap } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import "atelier-css/tokens.css";
import "atelier-css/react-flow.css";
import { THEMES, initTheme, setTheme, type ThemeId } from "atelier-css/theme";
import { useState } from "react";

export function CanvasApp({ nodes, edges }) {
  const [theme, setThemeState] = useState<ThemeId>(() => initTheme());

  const handleTheme = (id: ThemeId) => {
    setTheme(id);
    setThemeState(id);
  };

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background
          variant={
            theme === "cyber-blueprint"
              ? BackgroundVariant.Lines
              : BackgroundVariant.Dots
          }
          color="var(--grid)"
        />
        <MiniMap nodeColor="var(--accent)" />
      </ReactFlow>
      <div>
        {THEMES.map((t) => (
          <button key={t.id} onClick={() => handleTheme(t.id)}>
            {t.name}
          </button>
        ))}
      </div>
    </div>
  );
}
```

### 3. Tailwind CSS v4

```css
@import "tailwindcss";
@import "atelier-css/tokens.css";
@import "atelier-css/tailwind.css";
```

Available Tailwind color & radius utilities:
- Surfaces: `bg-bg`, `bg-bg-2`, `bg-surface`, `bg-surface-2`
- Borders: `border-line`, `border-line-strong`
- Text: `text-ink`, `text-muted`, `text-faint`
- Accent & status: `bg-accent`, `bg-accent-soft`, `text-on-accent`, `text-ok`, `text-warn`, `text-bad`
- Categories: `bg-cat-1-soft`, `text-cat-1` through `cat-4`
- Geometry: `rounded-panel`, `rounded-control`, `shadow-panel`, `shadow-control`, `shadow-active`

## Semantic Token Reference

- **Surfaces:** `--bg`, `--bg-2`, `--surface`, `--surface-2`
- **Borders:** `--line`, `--line-strong`
- **Typography:** `--text`, `--muted`, `--faint`, `--font-sans`, `--font-mono`
- **Accent & Status:** `--accent`, `--accent-soft`, `--on-accent`, `--ok`, `--warn`, `--bad`
- **Canvas & Shape:** `--grid`, `--grid-size`, `--canvas-backdrop`, `--shadow`, `--shadow-sm`, `--shadow-active`, `--radius`, `--radius-sm`, `--radius-pill`
- **Category Tints (4 semantic groups):** `--cat-1`..`--cat-4` and `--cat-1-soft`..`--cat-4-soft`
- **Theme Extensions:** `--panel-blur`, `--node-border-width`, `--keycap-shadow`, `--motion-fast`, `--motion-base`, `--ease-standard`
