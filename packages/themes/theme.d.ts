export type ThemeId =
  | "neo-bento"
  | "obsidian-aurora"
  | "cyber-blueprint"
  | "arcane-architect"
  | "hardware-drafting";

export interface ThemeInfo {
  readonly id: ThemeId;
  readonly name: string;
  readonly mode: "light" | "dark";
  readonly bg: string;
  readonly accent: string;
}

export interface SetThemeOptions {
  /** Element to receive data-theme (defaults to document.documentElement) */
  target?: HTMLElement | null;
  /** Save selection in localStorage (default: true) */
  persist?: boolean;
  /** localStorage key (default: "atelier-css-theme") */
  storageKey?: string;
}

export interface InitThemeOptions extends SetThemeOptions {
  /** Fallback light theme when no preference is stored (default: "neo-bento") */
  defaultLight?: ThemeId;
  /** Fallback dark theme when system prefers dark (default: "obsidian-aurora") */
  defaultDark?: ThemeId;
  /** Optional URL query parameter name to read (default: "theme", set null to disable) */
  queryParam?: string | null;
  /** Use prefers-color-scheme when no stored theme exists (default: true) */
  respectSystemColorScheme?: boolean;
}

export declare const DEFAULT_STORAGE_KEY: string;
export declare const THEMES: readonly ThemeInfo[];
export declare const THEME_IDS: readonly ThemeId[];

export declare function isThemeId(value: unknown): value is ThemeId;
export declare function getTheme(target?: HTMLElement | null): ThemeId;
export declare function setTheme(
  themeId: ThemeId,
  options?: SetThemeOptions
): ThemeId;
export declare function initTheme(options?: InitThemeOptions): ThemeId;
export declare function cycleTheme(options?: SetThemeOptions): ThemeId;
