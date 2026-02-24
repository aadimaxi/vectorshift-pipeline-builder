// MathNode.js — Interactive math operation with select dropdown
import React, { useState } from "react";
import BaseNode from "./BaseNode";
import { Calculator } from "lucide-react";

const MathNode = ({ id }) => {
  const [operation, setOperation] = useState("add");

  return (
    <BaseNode
      id={id}
      title="Math"
      icon={<Calculator size={14} strokeWidth={2} />}
      accentColor="#f59e0b"
      inputs={["a", "b"]}
      outputs={["result"]}
    >
      <div className="node-field-label">Operation</div>
      <select
        className="node-select"
        value={operation}
        onChange={(e) => setOperation(e.target.value)}
      >
        <option value="add">Add (+)</option>
        <option value="subtract">Subtract (−)</option>
        <option value="multiply">Multiply (×)</option>
        <option value="divide">Divide (÷)</option>
      </select>
    </BaseNode>
  );
};

export default MathNode;