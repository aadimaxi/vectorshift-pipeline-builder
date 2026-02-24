// LLMNode.js
import React from "react";
import BaseNode from "./BaseNode";
import { Bot } from "lucide-react";

const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      icon={<Bot size={14} strokeWidth={2} />}
      accentColor="var(--accent-violet)"
      inputs={["prompt", "context"]}
      outputs={["response"]}
    >
      <div className="node-field-label">Model</div>
      <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
        GPT-4 · Language Model
      </div>
    </BaseNode>
  );
};

export default LLMNode;
