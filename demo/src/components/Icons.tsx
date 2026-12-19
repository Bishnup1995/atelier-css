import type { NodeIconKey } from "../data/initialGraph";

interface IconProps {
  size?: number;
  className?: string;
}

export function NodeIcon({
  icon,
  size = 18,
}: {
  icon: NodeIconKey;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.85,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (icon) {
    case "client":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8" />
          <path d="M12 16v4" />
        </svg>
      );
    case "gateway":
      return (
        <svg {...common}>
          <path d="M4 12h6" />
          <path d="M14 6h6" />
          <path d="M14 18h6" />
          <path d="M10 12l4-6" />
          <path d="M10 12l4 6" />
          <circle cx="4" cy="12" r="1.5" fill="currentColor" />
          <circle cx="20" cy="6" r="1.5" fill="currentColor" />
          <circle cx="20" cy="18" r="1.5" fill="currentColor" />
        </svg>
      );
    case "service":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M9 9l-2 3 2 3" />
          <path d="M15 9l2 3-2 3" />
          <path d="M13 8l-2 8" />
        </svg>
      );
    case "worker":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" />
        </svg>
      );
    case "cache":
      return (
        <svg {...common}>
          <polygon points="12 3 21 8 12 13 3 8 12 3" />
          <polyline points="3 12.5 12 17.5 21 12.5" />
          <polyline points="3 16.5 12 21.5 21 16.5" />
        </svg>
      );
    case "database":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" />
          <path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
          <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
        </svg>
      );
    case "queue":
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="12" rx="2.5" />
          <path d="M8 6v12" />
          <path d="M12 6v12" />
          <path d="M16 6v12" />
        </svg>
      );
    case "stream":
      return (
        <svg {...common}>
          <path d="M3 8c2.5-2.5 5.5-2.5 8 0s5.5 2.5 8 0" />
          <path d="M3 13c2.5-2.5 5.5-2.5 8 0s5.5 2.5 8 0" />
          <path d="M3 18c2.5-2.5 5.5-2.5 8 0s5.5 2.5 8 0" />
        </svg>
      );
  }
}

export function BrandMark({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
      <path d="M6.75 10.5V16a1.5 1.5 0 0 0 1.5 1.5H13.5" />
    </svg>
  );
}

export function PointerIcon({ size = 15 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 3l14 8-6 2-2 6-6-16z" />
    </svg>
  );
}

export function HandIcon({ size = 15 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 11V6a1.5 1.5 0 0 0-3 0v3" />
      <path d="M15 9V5a1.5 1.5 0 0 0-3 0v5" />
      <path d="M12 10V6a1.5 1.5 0 0 0-3 0v7" />
      <path d="M9 13l-1.8-1.8a1.5 1.5 0 0 0-2.1 2.1l4.4 5.7A5 5 0 0 0 13.5 21H15a5 5 0 0 0 5-5v-5a1.5 1.5 0 0 0-3 0" />
    </svg>
  );
}

export function UndoIcon({ size = 15 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 14L4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
    </svg>
  );
}

export function RedoIcon({ size = 15 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 14l5-5-5-5" />
      <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13" />
    </svg>
  );
}

export function FitIcon({ size = 15 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 9V5a1 1 0 0 1 1-1h4" />
      <path d="M20 9V5a1 1 0 0 0-1-1h-4" />
      <path d="M4 15v4a1 1 0 0 0 1 1h4" />
      <path d="M20 15v4a1 1 0 0 1-1 1h-4" />
    </svg>
  );
}
