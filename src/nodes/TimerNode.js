// TimerNode.js — Delay node with duration input
import React, { useState } from "react";
import BaseNode from "./BaseNode";
import { Timer } from "lucide-react";

const TimerNode = ({ id }) => {
  const [duration, setDuration] = useState("1000");

  return (
    <BaseNode
      id={id}
      title="Delay"
      icon={<Timer size={14} strokeWidth={2} />}
      accentColor="#ec4899"
      inputs={["trigger"]}
      outputs={["done"]}
    >
      <div className="node-field-label">Duration (ms)</div>
      <input
        className="node-input"
        type="number"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        placeholder="1000"
        min="0"
        step="100"
      />
    </BaseNode>
  );
};

export default TimerNode;
