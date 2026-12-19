import { THEMES, type ThemeId } from "../data/initialGraph";
import { BrandMark } from "./Icons";

interface TopBarProps {
  theme: ThemeId;
  onThemeChange: (id: ThemeId) => void;
  onResetCanvas: () => void;
}

export function TopBar({ theme, onThemeChange, onResetCanvas }: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar-island topbar-brand">
        <span className="brand-badge">
          <BrandMark size={17} />
        </span>
        <div className="brand-copy">
          <span className="brand-name">atelier-css</span>
          <span className="brand-tag">5-Theme Canvas Pack</span>
        </div>
      </div>

      <nav
        className="topbar-island theme-switcher"
        aria-label="Theme switcher"
      >
        {THEMES.map((item) => {
          const active = item.id === theme;
          return (
            <button
              key={item.id}
              type="button"
              className={`theme-pill${active ? " is-active" : ""}`}
              aria-pressed={active}
              onClick={() => onThemeChange(item.id)}
              title={`${item.name} (${item.mode})`}
            >
              <span
                className="theme-swatch"
                style={{
                  background: item.swatch,
                  borderColor: item.accent,
                }}
              >
                <span
                  className="theme-swatch-dot"
                  style={{ background: item.accent }}
                />
              </span>
              <span className="theme-pill-label">{item.shortName}</span>
            </button>
          );
        })}
      </nav>

      <div className="topbar-island topbar-actions">
        <span className="status-pill" title="Verified >= 4.5:1 text & >= 3:1 UI">
          <span className="status-dot status-ok" />
          WCAG AA
        </span>
        <button
          type="button"
          className="btn-primary"
          onClick={onResetCanvas}
        >
          Reset Graph
        </button>
      </div>
    </header>
  );
}
