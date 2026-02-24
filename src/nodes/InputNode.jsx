import React from "react";
import BaseNode from "./BaseNode";
import { useStore } from "../store";
import { Download } from "lucide-react";

const InputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const inputValue = data?.inputValue || "";

  return (
    <BaseNode
      id={id}
      title="Input"
      icon={<Download size={14} strokeWidth={2} />}
      accentColor="var(--accent-cyan)"
      inputs={[]}
      outputs={["output"]}
    >
      <div className="node-field-label">Text</div>
      <input
        type="text"
        className="node-input"
        placeholder="Enter input value..."
        value={inputValue}
        onChange={(e) => updateNodeField(id, "inputValue", e.target.value)}
      />
    </BaseNode>
  );
};

export default InputNode;
