// BaseNode.jsx — Reusable node abstraction with icon, color accent, and handle labels
import React from "react";
import { Handle, Position } from "reactflow";

const BaseNode = ({
  id,
  title,
  icon,
  accentColor = "#6366f1",
  inputs = [],
  outputs = [],
  children,
}) => {
  // Build rows: pair up inputs and outputs so handles sit on the same row
  const maxHandles = Math.max(inputs.length, outputs.length);

  return (
    <div
      className="base-node"
      style={{ "--node-accent": accentColor }}
    >
      {/* Header */}
      <div className="node-header">
        {icon && <div className="node-header-icon">{icon}</div>}
        <div className="node-header-title">{title}</div>
      </div>

      {/* Body — nodrag/nopan/nowheel prevent ReactFlow from hijacking interactions,
           onKeyDown stopPropagation prevents ReactFlow from deleting nodes on Backspace */}
      {children && (
        <div
          className="node-body nodrag nopan nowheel"
          onKeyDown={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      )}

      {/* Handles section — handles are embedded inline so they always align */}
      {maxHandles > 0 && (
        <div className="handles-section">
          {/* Left column (inputs) */}
          <div className="handles-column">
            {inputs.map((input) => (
              <div key={input} className="handle-row">
                <Handle
                  type="target"
                  position={Position.Left}
                  id={`${id}-${input}`}
                  className="handle-inline"
                />
                <span className="handle-label handle-label-left">{input}</span>
              </div>
            ))}
          </div>

          {/* Right column (outputs) */}
          <div className="handles-column handles-column-right">
            {outputs.map((output) => (
              <div key={output} className="handle-row handle-row-right">
                <span className="handle-label handle-label-right">{output}</span>
                <Handle
                  type="source"
                  position={Position.Right}
                  id={`${id}-${output}`}
                  className="handle-inline"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BaseNode;