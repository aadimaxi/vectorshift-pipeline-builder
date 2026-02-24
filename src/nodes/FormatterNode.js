// FormatterNode.js — Text formatter with format type selector
import React, { useState } from "react";
import BaseNode from "./BaseNode";
import { PenLine } from "lucide-react";

const FormatterNode = ({ id }) => {
  const [format, setFormat] = useState("uppercase");

  return (
    <BaseNode
      id={id}
      title="Formatter"
      icon={<PenLine size={14} strokeWidth={2} />}
      accentColor="#6366f1"
      inputs={["text"]}
      outputs={["formatted"]}
    >
      <div className="node-field-label">Format</div>
      <select
        className="node-select"
        value={format}
        onChange={(e) => setFormat(e.target.value)}
      >
        <option value="uppercase">UPPERCASE</option>
        <option value="lowercase">lowercase</option>
        <option value="capitalize">Capitalize</option>
        <option value="trim">Trim Whitespace</option>
        <option value="slug">slug-case</option>
      </select>
    </BaseNode>
  );
};

export default FormatterNode;
