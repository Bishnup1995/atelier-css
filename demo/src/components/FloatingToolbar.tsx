import { FitIcon, HandIcon, PointerIcon, RedoIcon, UndoIcon } from "./Icons";

interface FloatingToolbarProps {
  mode: "select" | "pan";
  zoom: number;
  canUndo: boolean;
  canRedo: boolean;
  onModeChange: (mode: "select" | "pan") => void;
  onUndo: () => void;
  onRedo: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitView: () => void;
}

export function FloatingToolbar({
  mode,
  zoom,
  canUndo,
  canRedo,
  onModeChange,
  onUndo,
  onRedo,
  onZoomIn,
  onZoomOut,
  onFitView,
}: FloatingToolbarProps) {
  return (
    <div className="floating-toolbar" role="toolbar" aria-label="Canvas controls">
      <button
        type="button"
        className={`tool-btn${mode === "select" ? " is-active" : ""}`}
        aria-pressed={mode === "select"}
        onClick={() => onModeChange("select")}
        title="Select mode"
      >
        <PointerIcon />
        <span>Select</span>
      </button>
      <button
        type="button"
        className={`tool-btn${mode === "pan" ? " is-active" : ""}`}
        aria-pressed={mode === "pan"}
        onClick={() => onModeChange("pan")}
        title="Pan canvas"
      >
        <HandIcon />
        <span>Pan</span>
      </button>

      <span className="tool-divider" aria-hidden="true" />

      <button
        type="button"
        className="tool-btn"
        disabled={!canUndo}
        onClick={onUndo}
        title="Undo"
      >
        <UndoIcon />
      </button>
      <button
        type="button"
        className="tool-btn"
        disabled={!canRedo}
        onClick={onRedo}
        title="Redo"
      >
        <RedoIcon />
      </button>

      <span className="tool-divider" aria-hidden="true" />

      <button
        type="button"
        className="tool-btn"
        onClick={onZoomOut}
        title="Zoom out"
        aria-label="Zoom out"
      >
        −
      </button>
      <span className="tool-zoom" aria-live="polite">
        {Math.round(zoom * 100)}%
      </span>
      <button
        type="button"
        className="tool-btn"
        onClick={onZoomIn}
        title="Zoom in"
        aria-label="Zoom in"
      >
        +
      </button>

      <span className="tool-divider" aria-hidden="true" />

      <button
        type="button"
        className="tool-btn"
        onClick={onFitView}
        title="Fit graph to view"
      >
        <FitIcon />
        <span>Fit</span>
      </button>
    </div>
  );
}
