#!/usr/bin/env node
/**
 * Automated WCAG 2.1 AA contrast verifier for atelier-css.
 *
 * Parses packages/themes/tokens.css directly, composites alpha-channel
 * surfaces over --bg, and verifies:
 *   - Text contrast >= 4.5:1 (--text, --muted, --faint on --bg, --surface, --surface-2;
 *     --on-accent on --accent)
 *   - UI / border / category contrast >= 3.0:1 (--line-strong, --accent, --ok, --warn,
 *     --bad, --cat-1..4 against --surface and --bg)
 *   - Token parity between tokens.css and packages/themes/themes/<id>.css
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const tokensPath = path.join(rootDir, "packages", "themes", "tokens.css");
const themesDir = path.join(rootDir, "packages", "themes", "themes");

const THEMES = [
  "neo-bento",
  "obsidian-aurora",
  "cyber-blueprint",
  "arcane-architect",
  "hardware-drafting",
];

const REQUIRED_TOKENS = [
  "--bg",
  "--bg-2",
  "--surface",
  "--surface-2",
  "--line",
  "--line-strong",
  "--text",
  "--muted",
  "--faint",
  "--accent",
  "--accent-soft",
  "--on-accent",
  "--ok",
  "--warn",
  "--bad",
  "--grid",
  "--shadow",
  "--radius",
  "--cat-1",
  "--cat-1-soft",
  "--cat-2",
  "--cat-2-soft",
  "--cat-3",
  "--cat-3-soft",
  "--cat-4",
  "--cat-4-soft",
];

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function parseThemeBlock(css, themeId) {
  const clean = stripComments(css);
  const escaped = themeId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(
    `\\[data-theme="${escaped}"\\]\\s*\\{([^}]*)\\}`,
    "g"
  );
  const tokens = {};
  let match;
  while ((match = regex.exec(clean)) !== null) {
    const body = match[1];
    const declRegex = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
    let decl;
    while ((decl = declRegex.exec(body)) !== null) {
      tokens[decl[1].trim()] = decl[2].trim().replace(/\s+/g, " ");
    }
  }
  return tokens;
}

function parseColor(str) {
  const hexMatch = str.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
      a: 1,
    };
  }

  const rgbaMatch = str.match(
    /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i
  );
  if (rgbaMatch) {
    return {
      r: Number(rgbaMatch[1]),
      g: Number(rgbaMatch[2]),
      b: Number(rgbaMatch[3]),
      a: rgbaMatch[4] !== undefined ? Number(rgbaMatch[4]) : 1,
    };
  }

  throw new Error(`Unsupported color format: "${str}"`);
}

function composite(fg, bg) {
  const a = fg.a;
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  };
}

function relativeLuminance({ r, g, b }) {
  const toLinear = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(c1, c2) {
  const l1 = relativeLuminance(c1);
  const l2 = relativeLuminance(c2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function fmt(n) {
  return `${n.toFixed(2)}:1`;
}

const tokensCss = fs.readFileSync(tokensPath, "utf8");
let failures = 0;
let totalChecks = 0;

for (const themeId of THEMES) {
  const tokens = parseThemeBlock(tokensCss, themeId);
  console.log(`\n=== Theme: ${themeId} ===`);

  // 1. Check required token presence
  for (const req of REQUIRED_TOKENS) {
    if (!(req in tokens)) {
      console.error(`  [FAIL] Missing required token ${req}`);
      failures++;
    }
  }

  // 2. Check standalone theme file parity
  const standalonePath = path.join(themesDir, `${themeId}.css`);
  if (!fs.existsSync(standalonePath)) {
    console.error(`  [FAIL] Missing standalone file ${standalonePath}`);
    failures++;
  } else {
    const standaloneTokens = parseThemeBlock(
      fs.readFileSync(standalonePath, "utf8"),
      themeId
    );
    for (const req of REQUIRED_TOKENS) {
      if (standaloneTokens[req] !== tokens[req]) {
        console.error(
          `  [FAIL] Token mismatch in themes/${themeId}.css for ${req}: "${standaloneTokens[req]}" !== "${tokens[req]}"`
        );
        failures++;
      }
    }
  }

  const bg = parseColor(tokens["--bg"]);
  const surface = composite(parseColor(tokens["--surface"]), bg);
  const surface2 = composite(parseColor(tokens["--surface-2"]), bg);
  const accent = composite(parseColor(tokens["--accent"]), surface);

  const textChecks = [
    ["--text on --bg", parseColor(tokens["--text"]), bg, 4.5],
    ["--text on --surface", parseColor(tokens["--text"]), surface, 4.5],
    ["--text on --surface-2", parseColor(tokens["--text"]), surface2, 4.5],
    ["--muted on --bg", parseColor(tokens["--muted"]), bg, 4.5],
    ["--muted on --surface", parseColor(tokens["--muted"]), surface, 4.5],
    ["--muted on --surface-2", parseColor(tokens["--muted"]), surface2, 4.5],
    ["--faint on --bg", parseColor(tokens["--faint"]), bg, 4.5],
    ["--faint on --surface", parseColor(tokens["--faint"]), surface, 4.5],
    ["--on-accent on --accent", parseColor(tokens["--on-accent"]), accent, 4.5],
  ];

  const uiChecks = [
    [
      "--line-strong on --surface",
      composite(parseColor(tokens["--line-strong"]), surface),
      surface,
      3.0,
    ],
    [
      "--line-strong on --bg",
      composite(parseColor(tokens["--line-strong"]), bg),
      bg,
      3.0,
    ],
    ["--accent on --surface", accent, surface, 3.0],
    ["--accent on --bg", composite(parseColor(tokens["--accent"]), bg), bg, 3.0],
    ["--ok on --surface", parseColor(tokens["--ok"]), surface, 3.0],
    ["--warn on --surface", parseColor(tokens["--warn"]), surface, 3.0],
    ["--bad on --surface", parseColor(tokens["--bad"]), surface, 3.0],
    ["--cat-1 on --surface", parseColor(tokens["--cat-1"]), surface, 3.0],
    ["--cat-2 on --surface", parseColor(tokens["--cat-2"]), surface, 3.0],
    ["--cat-3 on --surface", parseColor(tokens["--cat-3"]), surface, 3.0],
    ["--cat-4 on --surface", parseColor(tokens["--cat-4"]), surface, 3.0],
  ];

  for (const [label, fgColor, bgColor, minRatio] of [
    ...textChecks,
    ...uiChecks,
  ]) {
    totalChecks++;
    const resolvedFg = fgColor.a < 1 ? composite(fgColor, bgColor) : fgColor;
    const ratio = contrastRatio(resolvedFg, bgColor);
    const ok = ratio >= minRatio;
    const status = ok ? "PASS" : "FAIL";
    console.log(
      `  [${status}] ${label.padEnd(28)} ${fmt(ratio).padStart(7)}  (min ${minRatio.toFixed(1)}:1)`
    );
    if (!ok) failures++;
  }
}

console.log(
  `\nSummary: ${totalChecks - failures}/${totalChecks} contrast checks passed across ${THEMES.length} themes.`
);

if (failures > 0) {
  console.error(`\nWCAG contrast audit failed with ${failures} issue(s).`);
  process.exit(1);
}
console.log("All WCAG AA contrast & token parity checks passed!");
