// ConditionNode.js — Branching node with condition type selector
import React, { useState } from "react";
import BaseNode from "./BaseNode";
import { GitBranch } from "lucide-react";

const ConditionNode = ({ id }) => {
  const [conditionType, setConditionType] = useState("equals");

  return (
    <BaseNode
      id={id}
      title="Condition"
      icon={<GitBranch size={14} strokeWidth={2} />}
      accentColor="#f43f5e"
      inputs={["value"]}
      outputs={["true", "false"]}
    >
      <div className="node-field-label">Condition</div>
      <select
        className="node-select"
        value={conditionType}
        onChange={(e) => setConditionType(e.target.value)}
      >
        <option value="equals">Equals</option>
        <option value="not_equals">Not Equals</option>
        <option value="greater_than">Greater Than</option>
        <option value="less_than">Less Than</option>
        <option value="contains">Contains</option>
        <option value="is_empty">Is Empty</option>
      </select>
    </BaseNode>
  );
};

export default ConditionNode;
