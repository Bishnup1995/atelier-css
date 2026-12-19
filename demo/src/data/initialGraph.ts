import type { Edge, Node } from "@xyflow/react";

export type ThemeId =
  | "neo-bento"
  | "obsidian-aurora"
  | "cyber-blueprint"
  | "arcane-architect"
  | "hardware-drafting";

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  shortName: string;
  mode: "light" | "dark";
  swatch: string;
  accent: string;
  gridVariant: "dots" | "lines";
}

export const THEMES: ThemeMeta[] = [
  {
    id: "neo-bento",
    name: "Neo-Tactile Bento",
    shortName: "Neo-Bento",
    mode: "light",
    swatch: "#F3F5F9",
    accent: "#4F46E5",
    gridVariant: "dots",
  },
  {
    id: "obsidian-aurora",
    name: "Obsidian Aurora",
    shortName: "Obsidian",
    mode: "dark",
    swatch: "#09090B",
    accent: "#5654EC",
    gridVariant: "dots",
  },
  {
    id: "cyber-blueprint",
    name: "Cyber-Blueprint",
    shortName: "Blueprint",
    mode: "dark",
    swatch: "#050A18",
    accent: "#22D3EE",
    gridVariant: "lines",
  },
  {
    id: "arcane-architect",
    name: "Arcane Architect",
    shortName: "Arcane",
    mode: "dark",
    swatch: "#110E1B",
    accent: "#E2B765",
    gridVariant: "dots",
  },
  {
    id: "hardware-drafting",
    name: "Hardware Drafting",
    shortName: "Drafting",
    mode: "light",
    swatch: "#F6F2EA",
    accent: "#E05A33",
    gridVariant: "dots",
  },
];

export type NodeCategory = 1 | 2 | 3 | 4;

export type NodeIconKey =
  | "client"
  | "gateway"
  | "service"
  | "worker"
  | "cache"
  | "database"
  | "queue"
  | "stream";

export interface ArchNodeData extends Record<string, unknown> {
  label: string;
  subtitle: string;
  code: string;
  category: NodeCategory;
  icon: NodeIconKey;
  role: string;
  protocol: string;
  replicas: number;
  timeoutMs: number;
  autoscale: boolean;
  throughput: string;
  status: "ok" | "warn" | "bad";
}

export type ArchNode = Node<ArchNodeData, "arch">;

export interface PaletteItem {
  id: string;
  label: string;
  subtitle: string;
  code: string;
  category: NodeCategory;
  categoryName: string;
  icon: NodeIconKey;
  protocol: string;
  role: string;
}

export const PALETTE_GROUPS: {
  category: NodeCategory;
  title: string;
  items: PaletteItem[];
}[] = [
  {
    category: 1,
    title: "Edge & Ingress",
    items: [
      {
        id: "client",
        label: "Client",
        subtitle: "Web / Mobile",
        code: "CLI",
        category: 1,
        categoryName: "Edge",
        icon: "client",
        protocol: "HTTPS",
        role: "Ingress",
      },
      {
        id: "gateway",
        label: "Gateway",
        subtitle: "L7 Load Balancer",
        code: "GW",
        category: 1,
        categoryName: "Edge",
        icon: "gateway",
        protocol: "HTTP/2",
        role: "Routing",
      },
    ],
  },
  {
    category: 2,
    title: "Compute",
    items: [
      {
        id: "service",
        label: "Service",
        subtitle: "Stateless API",
        code: "API",
        category: 2,
        categoryName: "Compute",
        icon: "service",
        protocol: "HTTP / REST",
        role: "Write Path",
      },
      {
        id: "worker",
        label: "Worker",
        subtitle: "Async Consumer",
        code: "WRK",
        category: 2,
        categoryName: "Compute",
        icon: "worker",
        protocol: "gRPC",
        role: "Background",
      },
    ],
  },
  {
    category: 3,
    title: "Data & State",
    items: [
      {
        id: "cache",
        label: "Cache",
        subtitle: "In-Memory Store",
        code: "MEM",
        category: 3,
        categoryName: "Data",
        icon: "cache",
        protocol: "RESP",
        role: "Hot Read",
      },
      {
        id: "database",
        label: "Database",
        subtitle: "Relational SQL",
        code: "SQL",
        category: 3,
        categoryName: "Data",
        icon: "database",
        protocol: "TCP / SQL",
        role: "Primary Store",
      },
    ],
  },
  {
    category: 4,
    title: "Messaging",
    items: [
      {
        id: "queue",
        label: "Queue",
        subtitle: "Durable Broker",
        code: "MSG",
        category: 4,
        categoryName: "Messaging",
        icon: "queue",
        protocol: "AMQP",
        role: "Buffering",
      },
      {
        id: "stream",
        label: "Event Stream",
        subtitle: "Append-Only Log",
        code: "STR",
        category: 4,
        categoryName: "Messaging",
        icon: "stream",
        protocol: "Binary Log",
        role: "Pub / Sub",
      },
    ],
  },
];

export const INITIAL_NODES: ArchNode[] = [
  {
    id: "node-client",
    type: "arch",
    position: { x: 40, y: 185 },
    data: {
      label: "Client",
      subtitle: "Web & Mobile",
      code: "CLI",
      category: 1,
      icon: "client",
      role: "Ingress",
      protocol: "HTTPS",
      replicas: 1,
      timeoutMs: 3000,
      autoscale: false,
      throughput: "12k req/s",
      status: "ok",
    },
  },
  {
    id: "node-gateway",
    type: "arch",
    position: { x: 255, y: 185 },
    data: {
      label: "Gateway",
      subtitle: "L7 Load Balancer",
      code: "GW",
      category: 1,
      icon: "gateway",
      role: "Routing",
      protocol: "HTTP/2",
      replicas: 3,
      timeoutMs: 120,
      autoscale: true,
      throughput: "18k req/s",
      status: "ok",
    },
  },
  {
    id: "node-service",
    type: "arch",
    position: { x: 485, y: 185 },
    selected: true,
    data: {
      label: "Core Service",
      subtitle: "Stateless API",
      code: "API",
      category: 2,
      icon: "service",
      role: "Write Path",
      protocol: "HTTP / REST",
      replicas: 4,
      timeoutMs: 250,
      autoscale: true,
      throughput: "14k req/s",
      status: "ok",
    },
  },
  {
    id: "node-cache",
    type: "arch",
    position: { x: 745, y: 40 },
    data: {
      label: "Cache",
      subtitle: "In-Memory Cluster",
      code: "MEM",
      category: 3,
      icon: "cache",
      role: "Hot Read",
      protocol: "RESP",
      replicas: 2,
      timeoutMs: 15,
      autoscale: false,
      throughput: "42k ops/s",
      status: "ok",
    },
  },
  {
    id: "node-database",
    type: "arch",
    position: { x: 745, y: 185 },
    data: {
      label: "Database",
      subtitle: "Relational SQL",
      code: "SQL",
      category: 3,
      icon: "database",
      role: "Primary Store",
      protocol: "TCP / SQL",
      replicas: 2,
      timeoutMs: 80,
      autoscale: false,
      throughput: "6.5k qps",
      status: "warn",
    },
  },
  {
    id: "node-queue",
    type: "arch",
    position: { x: 745, y: 330 },
    data: {
      label: "Queue",
      subtitle: "Message Broker",
      code: "MSG",
      category: 4,
      icon: "queue",
      role: "Buffering",
      protocol: "AMQP",
      replicas: 3,
      timeoutMs: 40,
      autoscale: true,
      throughput: "9.2k msg/s",
      status: "ok",
    },
  },
  {
    id: "node-worker",
    type: "arch",
    position: { x: 985, y: 330 },
    data: {
      label: "Worker",
      subtitle: "Async Consumer",
      code: "WRK",
      category: 2,
      icon: "worker",
      role: "Background",
      protocol: "gRPC",
      replicas: 6,
      timeoutMs: 500,
      autoscale: true,
      throughput: "8.8k jobs/s",
      status: "ok",
    },
  },
];

export const INITIAL_EDGES: Edge[] = [
  {
    id: "e-client-gateway",
    source: "node-client",
    target: "node-gateway",
    label: "HTTPS",
    type: "smoothstep",
  },
  {
    id: "e-gateway-service",
    source: "node-gateway",
    target: "node-service",
    label: "route · HTTP",
    type: "smoothstep",
  },
  {
    id: "e-service-cache",
    source: "node-service",
    target: "node-cache",
    label: "read · cache",
    type: "smoothstep",
  },
  {
    id: "e-service-db",
    source: "node-service",
    target: "node-database",
    label: "write · SQL",
    type: "smoothstep",
  },
  {
    id: "e-service-queue",
    source: "node-service",
    target: "node-queue",
    label: "async · event",
    type: "smoothstep",
    animated: true,
  },
  {
    id: "e-queue-worker",
    source: "node-queue",
    target: "node-worker",
    label: "consume",
    type: "smoothstep",
    animated: true,
  },
];
