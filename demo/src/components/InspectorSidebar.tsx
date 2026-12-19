import { useState } from "react";
import type { ArchNode, ArchNodeData, NodeCategory, ThemeId } from "../data/initialGraph";
import { NodeIcon } from "./Icons";

interface InspectorSidebarProps {
  selectedNode: ArchNode | null;
  theme: ThemeId;
  onUpdateNode: (id: string, patch: Partial<ArchNodeData>) => void;
  onDeleteNode: (id: string) => void;
}

const TOKEN_SWATCHES = [
  { name: "--bg", label: "Canvas" },
  { name: "--surface", label: "Surface" },
  { name: "--surface-2", label: "Elevated" },
  { name: "--line-strong", label: "Border" },
  { name: "--text", label: "Primary Text" },
  { name: "--muted", label: "Muted Text" },
  { name: "--accent", label: "Accent" },
  { name: "--ok", label: "OK" },
  { name: "--warn", label: "Warn" },
  { name: "--bad", label: "Bad" },
  { name: "--cat-1", label: "Category 1" },
  { name: "--cat-2", label: "Category 2" },
  { name: "--cat-3", label: "Category 3" },
  { name: "--cat-4", label: "Category 4" },
];

const PROTOCOLS = ["HTTPS", "HTTP/2", "HTTP / REST", "gRPC", "RESP", "TCP / SQL", "AMQP", "Binary Log"];

export function InspectorSidebar({
  selectedNode,
  theme,
  onUpdateNode,
  onDeleteNode,
}: InspectorSidebarProps) {
  const [tab, setTab] = useState<"properties" | "tokens">("properties");
  const [copied, setCopied] = useState(false);

  const handleCopySnippet = async () => {
    const snippet = `<html data-theme="${theme}">\n  <link rel="stylesheet" href="atelier-css/tokens.css" />\n</html>`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <aside className="sidebar sidebar-right" aria-label="Node inspector">
      <div className="inspector-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "properties"}
          className={`inspector-tab${tab === "properties" ? " is-active" : ""}`}
          onClick={() => setTab("properties")}
        >
          Properties
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "tokens"}
          className={`inspector-tab${tab === "tokens" ? " is-active" : ""}`}
          onClick={() => setTab("tokens")}
        >
          Tokens
        </button>
      </div>

      {tab === "properties" ? (
        selectedNode ? (
          <div className="inspector-body">
            <div className={`inspector-hero cat-${selectedNode.data.category}`}>
              <div className="inspector-hero-icon">
                <NodeIcon icon={selectedNode.data.icon} size={20} />
              </div>
              <div className="inspector-hero-copy">
                <div className="inspector-hero-title">{selectedNode.data.label}</div>
                <div className="inspector-hero-id">
                  ID: {selectedNode.id} · {selectedNode.data.role}
                </div>
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="node-label">
                Component Name
              </label>
              <input
                id="node-label"
                className="field-input"
                value={selectedNode.data.label}
                onChange={(e) =>
                  onUpdateNode(selectedNode.id, { label: e.target.value })
                }
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="node-subtitle">
                Subtitle / Runtime
              </label>
              <input
                id="node-subtitle"
                className="field-input"
                value={selectedNode.data.subtitle}
                onChange={(e) =>
                  onUpdateNode(selectedNode.id, { subtitle: e.target.value })
                }
              />
            </div>

            <div className="field">
              <span className="field-label">Category Tint</span>
              <div className="cat-picker">
                {([1, 2, 3, 4] as NodeCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`cat-chip cat-${cat}${
                      selectedNode.data.category === cat ? " is-active" : ""
                    }`}
                    onClick={() => onUpdateNode(selectedNode.id, { category: cat })}
                  >
                    Cat {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="field-row">
              <span className="field-label">Replicas</span>
              <div className="stepper">
                <button
                  type="button"
                  className="stepper-btn"
                  aria-label="Decrease replicas"
                  onClick={() =>
                    onUpdateNode(selectedNode.id, {
                      replicas: Math.max(1, selectedNode.data.replicas - 1),
                    })
                  }
                >
                  −
                </button>
                <span className="stepper-val">{selectedNode.data.replicas}</span>
                <button
                  type="button"
                  className="stepper-btn"
                  aria-label="Increase replicas"
                  onClick={() =>
                    onUpdateNode(selectedNode.id, {
                      replicas: Math.min(32, selectedNode.data.replicas + 1),
                    })
                  }
                >
                  +
                </button>
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="node-protocol">
                Protocol
              </label>
              <select
                id="node-protocol"
                className="field-input"
                value={selectedNode.data.protocol}
                onChange={(e) =>
                  onUpdateNode(selectedNode.id, { protocol: e.target.value })
                }
              >
                {PROTOCOLS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <div className="field-row-tight">
                <label className="field-label" htmlFor="node-timeout">
                  Timeout
                </label>
                <span className="mono-val">{selectedNode.data.timeoutMs} ms</span>
              </div>
              <input
                id="node-timeout"
                type="range"
                min={10}
                max={3000}
                step={10}
                className="field-range"
                value={selectedNode.data.timeoutMs}
                onChange={(e) =>
                  onUpdateNode(selectedNode.id, {
                    timeoutMs: Number(e.target.value),
                  })
                }
              />
            </div>

            <div className="field-row">
              <span className="field-label">Autoscaling</span>
              <button
                type="button"
                role="switch"
                aria-checked={selectedNode.data.autoscale}
                className={`toggle${selectedNode.data.autoscale ? " is-on" : ""}`}
                onClick={() =>
                  onUpdateNode(selectedNode.id, {
                    autoscale: !selectedNode.data.autoscale,
                  })
                }
              >
                <span className="toggle-thumb" />
              </button>
            </div>

            <div className="metrics-box">
              <div className="metrics-row">
                <span className="metrics-label">Throughput</span>
                <span className="mono-val">{selectedNode.data.throughput}</span>
              </div>
              <div className="metrics-row">
                <span className="metrics-label">Health</span>
                <span className={`health-badge health-${selectedNode.data.status}`}>
                  <span className={`status-dot status-${selectedNode.data.status}`} />
                  {selectedNode.data.status === "ok"
                    ? "Healthy"
                    : selectedNode.data.status === "warn"
                      ? "Elevated"
                      : "Degraded"}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="btn-danger-ghost"
              onClick={() => onDeleteNode(selectedNode.id)}
            >
              Remove Node
            </button>
          </div>
        ) : (
          <div className="inspector-empty">
            <p className="inspector-empty-title">No node selected</p>
            <p className="inspector-empty-copy">
              Click any node on the canvas to inspect its properties, or drag a
              component from the left palette.
            </p>
          </div>
        )
      ) : (
        <div className="inspector-body">
          <div className="token-banner">
            <span className="token-banner-label">Active attribute</span>
            <code className="token-banner-code">data-theme="{theme}"</code>
            <button
              type="button"
              className="btn-subtle"
              onClick={handleCopySnippet}
            >
              {copied ? "Copied!" : "Copy snippet"}
            </button>
          </div>

          <div className="token-list">
            {TOKEN_SWATCHES.map((t) => (
              <div key={t.name} className="token-row">
                <span
                  className="token-dot"
                  style={{ background: `var(${t.name})` }}
                />
                <code className="token-name">{t.name}</code>
                <span className="token-label">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
