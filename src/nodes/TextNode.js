// TextNode.js — Auto-resizing textarea with {{variable}} detection
import React, { useEffect, useRef, useMemo } from "react";
import { Handle, Position } from "reactflow";
import { useStore } from "../store";
import { FileText } from "lucide-react";

/**
 * Regex to match valid JS variable names inside {{ }}
 * Supports: letters, digits, underscore, $
 * Must start with letter, underscore, or $
 */
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const text = data?.text || "";
  const textareaRef = useRef(null);

  // Auto-resize the textarea to fit content
  const autoResize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
    // Also expand width based on longest line
    const lines = el.value.split("\n");
    const longestLine = Math.max(...lines.map((l) => l.length));
    const newWidth = Math.max(180, Math.min(400, longestLine * 7.5 + 30));
    el.style.width = `${newWidth}px`;
  };

  useEffect(() => {
    autoResize();
  }, [text]);

  // Extract unique valid variable names from text
  const variables = useMemo(() => {
    const matches = [];
    let match;
    VARIABLE_REGEX.lastIndex = 0;
    while ((match = VARIABLE_REGEX.exec(text)) !== null) {
      const varName = match[1];
      if (!matches.includes(varName)) {
        matches.push(varName);
      }
    }
    return matches;
  }, [text]);

  const handleChange = (e) => {
    updateNodeField(id, "text", e.target.value);
  };

  const accentColor = "#38bdf8";

  return (
    <div
      className="base-node"
      style={{ "--node-accent": accentColor, minWidth: 220 }}
    >
      {/* Header */}
      <div className="node-header">
        <div className="node-header-icon"><FileText size={14} strokeWidth={2} /></div>
        <div className="node-header-title">Text</div>
      </div>

      {/* Body */}
      <div
        className="node-body nodrag nopan nowheel"
        onKeyDown={(e) => e.stopPropagation()}
      >
        <textarea
          ref={textareaRef}
          className="node-textarea"
          value={text}
          onChange={handleChange}
          placeholder="Type text... use {{variable}} for inputs"
          rows={1}
        />

        {/* Variable badges */}
        {variables.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 6 }}>
            {variables.map((v) => (
              <span key={v} className="variable-tag">
                {`{{ ${v} }}`}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Handles section — inline handles */}
      <div className="handles-section">
        <div className="handles-column">
          {variables.map((varName) => (
            <div key={varName} className="handle-row">
              <Handle
                type="target"
                position={Position.Left}
                id={`${id}-${varName}`}
                className="handle-inline"
              />
              <span className="handle-label handle-label-left">{varName}</span>
            </div>
          ))}
        </div>
        <div className="handles-column handles-column-right">
          <div className="handle-row handle-row-right">
            <span className="handle-label handle-label-right">output</span>
            <Handle
              type="source"
              position={Position.Right}
              id={`${id}-output`}
              className="handle-inline"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextNode;