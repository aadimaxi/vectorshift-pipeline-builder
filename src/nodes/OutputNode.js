// OutputNode.js
import React from "react";
import BaseNode from "./BaseNode";
import { Upload } from "lucide-react";

const OutputNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Output"
      icon={<Upload size={14} strokeWidth={2} />}
      accentColor="var(--accent-emerald)"
      inputs={["input"]}
      outputs={[]}
    >
      <div className="node-field-label">Destination</div>
      <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
        Pipeline exit point
      </div>
    </BaseNode>
  );
};

export default OutputNode;
