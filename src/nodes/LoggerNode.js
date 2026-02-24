// LoggerNode.js — Logging node with level selector and color indicator
import React, { useState } from "react";
import BaseNode from "./BaseNode";
import { ClipboardList } from "lucide-react";

const levelColors = {
  info: "#38bdf8",
  warn: "#f59e0b",
  error: "#f43f5e",
};

const LoggerNode = ({ id }) => {
  const [level, setLevel] = useState("info");

  return (
    <BaseNode
      id={id}
      title="Logger"
      icon={<ClipboardList size={14} strokeWidth={2} />}
      accentColor="#fb923c"
      inputs={["message"]}
      outputs={[]}
    >
      <div className="node-field-label">Log Level</div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: levelColors[level],
            flexShrink: 0,
          }}
        />
        <select
          className="node-select"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="info">Info</option>
          <option value="warn">Warning</option>
          <option value="error">Error</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default LoggerNode;
