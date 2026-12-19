import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { ArchNode } from "../data/initialGraph";
import { NodeIcon } from "./Icons";

export function ArchitectureNode({ data, selected }: NodeProps<ArchNode>) {
  return (
    <div
      className={`arch-node cat-${data.category}${selected ? " is-selected" : ""}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="arch-handle"
        aria-label={`Connect into ${data.label}`}
      />

      <div className="arch-node-top">
        <div className="arch-node-icon">
          <NodeIcon icon={data.icon} size={18} />
        </div>
        <div className="arch-node-meta">
          <span className="arch-node-code">{data.code}</span>
          <span
            className={`status-dot status-${data.status}`}
            title={`Status: ${data.status}`}
          />
        </div>
      </div>

      <div className="arch-node-body">
        <div className="arch-node-title">{data.label}</div>
        <div className="arch-node-subtitle">{data.subtitle}</div>
      </div>

      <div className="arch-node-footer">
        <span className="arch-node-chip">{data.protocol}</span>
        <span className="arch-node-replicas">×{data.replicas}</span>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="arch-handle"
        aria-label={`Connect from ${data.label}`}
      />
    </div>
  );
}
