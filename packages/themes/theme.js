/*
 * atelier-css — Zero-dependency runtime theme helper (SSR-safe ESM)
 * License: MIT
 */

export const DEFAULT_STORAGE_KEY = "atelier-css-theme";

export const THEMES = Object.freeze([
  Object.freeze({
    id: "neo-bento",
    name: "Neo-Tactile Bento",
    mode: "light",
    bg: "#F3F5F9",
    accent: "#4F46E5",
  }),
  Object.freeze({
    id: "obsidian-aurora",
    name: "Obsidian Aurora",
    mode: "dark",
    bg: "#09090B",
    accent: "#5654EC",
  }),
  Object.freeze({
    id: "cyber-blueprint",
    name: "Cyber-Blueprint",
    mode: "dark",
    bg: "#050A18",
    accent: "#22D3EE",
  }),
  Object.freeze({
    id: "arcane-architect",
    name: "Arcane Architect",
    mode: "dark",
    bg: "#110E1B",
    accent: "#E2B765",
  }),
  Object.freeze({
    id: "hardware-drafting",
    name: "Hardware Drafting",
    mode: "light",
    bg: "#F6F2EA",
    accent: "#E05A33",
  }),
]);

export const THEME_IDS = Object.freeze(THEMES.map((t) => t.id));

export function isThemeId(value) {
  return typeof value === "string" && THEME_IDS.includes(value);
}

function resolveTarget(target) {
  if (target) return target;
  if (typeof document !== "undefined") return document.documentElement;
  return null;
}

export function getTheme(target) {
  const el = resolveTarget(target);
  const current = el?.getAttribute("data-theme");
  return isThemeId(current) ? current : "neo-bento";
}

export function setTheme(themeId, options = {}) {
  if (!isThemeId(themeId)) {
    throw new Error(
      `[atelier-css] Unknown theme "${String(themeId)}". Expected one of: ${THEME_IDS.join(", ")}`
    );
  }

  const {
    target,
    persist = true,
    storageKey = DEFAULT_STORAGE_KEY,
  } = options;

  const el = resolveTarget(target);
  if (el) {
    el.setAttribute("data-theme", themeId);
  }

  if (persist && typeof window !== "undefined") {
    try {
      window.localStorage.setItem(storageKey, themeId);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  return themeId;
}

export function initTheme(options = {}) {
  const {
    defaultLight = "neo-bento",
    defaultDark = "obsidian-aurora",
    storageKey = DEFAULT_STORAGE_KEY,
    queryParam = "theme",
    respectSystemColorScheme = true,
    target,
    persist = true,
  } = options;

  let chosen = null;

  if (typeof window !== "undefined") {
    if (queryParam) {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get(queryParam);
      if (isThemeId(fromUrl)) {
        chosen = fromUrl;
      }
    }

    if (!chosen && storageKey) {
      try {
        const stored = window.localStorage.getItem(storageKey);
        if (isThemeId(stored)) {
          chosen = stored;
        }
      } catch {
        // Ignore storage errors
      }
    }

    if (!chosen && respectSystemColorScheme && window.matchMedia) {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      chosen = prefersDark ? defaultDark : defaultLight;
    }
  }

  const finalTheme = isThemeId(chosen) ? chosen : defaultLight;
  return setTheme(finalTheme, { target, persist, storageKey });
}

export function cycleTheme(options = {}) {
  const current = getTheme(options.target);
  const index = THEME_IDS.indexOf(current);
  const next = THEME_IDS[(index + 1) % THEME_IDS.length];
  return setTheme(next, options);
}
