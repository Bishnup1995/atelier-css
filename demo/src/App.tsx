import {
  addEdge,
  Background,
  BackgroundVariant,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Connection,
  type Edge,
} from "@xyflow/react";
import { initTheme, setTheme as applyTheme, type ThemeId } from "atelier-css/theme";
import { useCallback, useMemo, useRef, useState, type DragEvent } from "react";
import { ArchitectureNode } from "./components/ArchitectureNode";
import { FloatingToolbar } from "./components/FloatingToolbar";
import { InspectorSidebar } from "./components/InspectorSidebar";
import { PaletteSidebar } from "./components/PaletteSidebar";
import { TopBar } from "./components/TopBar";
import {
  INITIAL_EDGES,
  INITIAL_NODES,
  THEMES,
  type ArchNode,
  type ArchNodeData,
  type PaletteItem,
} from "./data/initialGraph";

interface Snapshot {
  nodes: ArchNode[];
  edges: Edge[];
}

function CanvasPlayground() {
  const [theme, setThemeState] = useState<ThemeId>(() =>
    initTheme({ respectSystemColorScheme: false })
  );
  const [nodes, setNodes, onNodesChange] = useNodesState<ArchNode>(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(INITIAL_EDGES);
  const [mode, setMode] = useState<"select" | "pan">("select");
  const [zoom, setZoom] = useState(1);

  const [past, setPast] = useState<Snapshot[]>([]);
  const [future, setFuture] = useState<Snapshot[]>([]);
  const idCounter = useRef(1);

  const reactFlow = useReactFlow<ArchNode, Edge>();
  const nodeTypes = useMemo(() => ({ arch: ArchitectureNode }), []);

  const handleThemeChange = useCallback((nextTheme: ThemeId) => {
    applyTheme(nextTheme);
    setThemeState(nextTheme);
  }, []);

  const activeThemeMeta = useMemo(
    () => THEMES.find((t) => t.id === theme) ?? THEMES[0],
    [theme]
  );

  const selectedNode = useMemo(
    () => nodes.find((n) => n.selected) ?? null,
    [nodes]
  );

  const pushHistory = useCallback(() => {
    setPast((prev) => [...prev.slice(-24), { nodes, edges }]);
    setFuture([]);
  }, [nodes, edges]);

  const onConnect = useCallback(
    (connection: Connection) => {
      pushHistory();
      setEdges((eds) =>
        addEdge(
          {
            ...connection,
            type: "smoothstep",
            label: "link",
          },
          eds
        )
      );
    },
    [pushHistory, setEdges]
  );

  const createNodeFromPalette = useCallback(
    (item: PaletteItem, position?: { x: number; y: number }) => {
      pushHistory();
      const idx = idCounter.current++;
      const newNode: ArchNode = {
        id: `node-${item.id}-${idx}`,
        type: "arch",
        selected: true,
        position: position ?? {
          x: 340 + (idx % 4) * 55,
          y: 120 + (idx % 3) * 70,
        },
        data: {
          label: `${item.label} ${idx}`,
          subtitle: item.subtitle,
          code: item.code,
          category: item.category,
          icon: item.icon,
          role: item.role,
          protocol: item.protocol,
          replicas: 2,
          timeoutMs: 180,
          autoscale: true,
          throughput: "4.5k req/s",
          status: "ok",
        },
      };

      setNodes((nds) => [
        ...nds.map((n) => ({ ...n, selected: false })),
        newNode,
      ]);
    },
    [pushHistory, setNodes]
  );

  const onDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      const raw = event.dataTransfer.getData("application/atelier-node");
      if (!raw) return;
      try {
        const item = JSON.parse(raw) as PaletteItem;
        const pos = reactFlow.screenToFlowPosition({
          x: event.clientX,
          y: event.clientY,
        });
        createNodeFromPalette(item, pos);
      } catch {
        // Ignore malformed payloads
      }
    },
    [createNodeFromPalette, reactFlow]
  );

  const handleUpdateNode = useCallback(
    (id: string, patch: Partial<ArchNodeData>) => {
      setNodes((nds) =>
        nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, ...patch } } : n))
      );
    },
    [setNodes]
  );

  const handleDeleteNode = useCallback(
    (id: string) => {
      pushHistory();
      setNodes((nds) => nds.filter((n) => n.id !== id));
      setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
    },
    [pushHistory, setNodes, setEdges]
  );

  const handleUndo = useCallback(() => {
    setPast((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setFuture((f) => [{ nodes, edges }, ...f]);
      setNodes(last.nodes);
      setEdges(last.edges);
      return prev.slice(0, -1);
    });
  }, [nodes, edges, setNodes, setEdges]);

  const handleRedo = useCallback(() => {
    setFuture((prev) => {
      if (prev.length === 0) return prev;
      const [next, ...rest] = prev;
      setPast((p) => [...p, { nodes, edges }]);
      setNodes(next.nodes);
      setEdges(next.edges);
      return rest;
    });
  }, [nodes, edges, setNodes, setEdges]);

  const handleResetCanvas = useCallback(() => {
    pushHistory();
    setNodes(INITIAL_NODES);
    setEdges(INITIAL_EDGES);
    window.requestAnimationFrame(() => {
      reactFlow.fitView({ padding: 0.22, duration: 240 });
    });
  }, [pushHistory, setNodes, setEdges, reactFlow]);

  return (
    <div className="app-shell">
      <TopBar
        theme={theme}
        onThemeChange={handleThemeChange}
        onResetCanvas={handleResetCanvas}
      />

      <main className="workspace">
        <PaletteSidebar onAddNode={(item) => createNodeFromPalette(item)} />

        <div
          className="canvas-stage"
          onDragOver={onDragOver}
          onDrop={onDrop}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onMove={(_, viewport) => setZoom(viewport.zoom)}
            panOnDrag={mode === "pan" ? true : [1, 2]}
            selectionOnDrag={mode === "select"}
            fitView
            fitViewOptions={{ padding: 0.22 }}
            minZoom={0.4}
            maxZoom={1.8}
          >
            <Background
              variant={
                activeThemeMeta.gridVariant === "lines"
                  ? BackgroundVariant.Lines
                  : BackgroundVariant.Dots
              }
              gap={activeThemeMeta.gridVariant === "lines" ? 28 : 22}
              size={activeThemeMeta.gridVariant === "lines" ? 1 : 1.5}
              color="var(--grid)"
            />
            <MiniMap
              pannable
              zoomable
              nodeColor={(n) => {
                const cat = (n.data as ArchNodeData | undefined)?.category ?? 1;
                return `var(--cat-${cat})`;
              }}
              nodeStrokeWidth={2}
              position="bottom-right"
            />
          </ReactFlow>

          <FloatingToolbar
            mode={mode}
            zoom={zoom}
            canUndo={past.length > 0}
            canRedo={future.length > 0}
            onModeChange={setMode}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onZoomIn={() => reactFlow.zoomIn({ duration: 160 })}
            onZoomOut={() => reactFlow.zoomOut({ duration: 160 })}
            onFitView={() => reactFlow.fitView({ padding: 0.22, duration: 220 })}
          />
        </div>

        <InspectorSidebar
          selectedNode={selectedNode}
          theme={theme}
          onUpdateNode={handleUpdateNode}
          onDeleteNode={handleDeleteNode}
        />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <CanvasPlayground />
    </ReactFlowProvider>
  );
}
