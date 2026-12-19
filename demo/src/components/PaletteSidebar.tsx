import { useState, type DragEvent } from "react";
import { PALETTE_GROUPS, type PaletteItem } from "../data/initialGraph";
import { NodeIcon } from "./Icons";

interface PaletteSidebarProps {
  onAddNode: (item: PaletteItem) => void;
}

export function PaletteSidebar({ onAddNode }: PaletteSidebarProps) {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  const handleDragStart = (event: DragEvent<HTMLButtonElement>, item: PaletteItem) => {
    event.dataTransfer.setData("application/atelier-node", JSON.stringify(item));
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="sidebar sidebar-left" aria-label="Components palette">
      <div className="sidebar-header">
        <div>
          <h2 className="sidebar-title">Components</h2>
          <p className="sidebar-subtitle">Click or drag onto canvas</p>
        </div>
      </div>

      <div className="search-wrap">
        <input
          type="search"
          className="field-input"
          placeholder="Filter components..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Filter components"
        />
      </div>

      <div className="palette-scroll">
        {PALETTE_GROUPS.map((group) => {
          const items = normalized
            ? group.items.filter(
                (i) =>
                  i.label.toLowerCase().includes(normalized) ||
                  i.subtitle.toLowerCase().includes(normalized) ||
                  group.title.toLowerCase().includes(normalized)
              )
            : group.items;

          if (items.length === 0) return null;

          return (
            <section key={group.title} className="palette-group">
              <h3 className="palette-group-title">{group.title}</h3>
              <div className="palette-grid">
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    draggable
                    onDragStart={(e) => handleDragStart(e, item)}
                    onClick={() => onAddNode(item)}
                    className={`palette-card cat-${item.category}`}
                    title={`Add ${item.label} node`}
                  >
                    <span className="palette-card-code">{item.code}</span>
                    <span className="palette-card-icon">
                      <NodeIcon icon={item.icon} size={18} />
                    </span>
                    <span className="palette-card-label">{item.label}</span>
                    <span className="palette-card-sub">{item.subtitle}</span>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </aside>
  );
}
