// ui.js — Pipeline canvas with ReactFlow
import { useState, useRef, useCallback, useEffect } from "react";
import ReactFlow, { Controls, Background, MiniMap } from "reactflow";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";

import InputNode from "./nodes/InputNode";
import LLMNode from "./nodes/LLMNode";
import OutputNode from "./nodes/OutputNode";
import TextNode from "./nodes/TextNode";
import MathNode from "./nodes/MathNode";
import TimerNode from "./nodes/TimerNode";
import LoggerNode from "./nodes/LoggerNode";
import ConditionNode from "./nodes/ConditionNode";
import FormatterNode from "./nodes/FormatterNode";
import APINode from "./nodes/APINode";

import "reactflow/dist/style.css";

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  math: MathNode,
  timer: TimerNode,
  logger: LoggerNode,
  condition: ConditionNode,
  formatter: FormatterNode,
  api: APINode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  undo: state.undo,
  redo: state.redo,
});

// Helper to read CSS variable from root
const getCSSVar = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [themeColors, setThemeColors] = useState({
    grid: "#1e293b",
    minimapBg: "rgba(17, 24, 39, 0.85)",
    minimapMask: "rgba(10, 14, 26, 0.8)",
    minimapNode: "#6366f1",
  });

  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    undo,
    redo,
  } = useStore(selector, shallow);

  // Watch for theme changes and update dynamic colors
  useEffect(() => {
    const updateColors = () => {
      setThemeColors({
        grid: getCSSVar("--canvas-grid") || "#1e293b",
        minimapBg: getCSSVar("--minimap-bg") || "rgba(17, 24, 39, 0.85)",
        minimapMask: getCSSVar("--minimap-mask") || "rgba(10, 14, 26, 0.8)",
        minimapNode: getCSSVar("--minimap-node") || "#6366f1",
      });
    };

    updateColors();

    // Observe theme attribute changes on <html>
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === "data-theme") {
          // Small delay to let CSS apply
          setTimeout(updateColors, 50);
        }
      }
    });
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  // Undo / Redo keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === "z" && !e.shiftKey) {
          e.preventDefault();
          undo();
        }
        if (e.key === "y" || (e.shiftKey && e.key === "Z")) {
          e.preventDefault();
          redo();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [undo, redo]);

  const getInitNodeData = (nodeID, type) => {
    return { id: nodeID, nodeType: type };
  };

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const data = event.dataTransfer.getData("application/reactflow");

      if (!data) return;

      const parsed = JSON.parse(data);
      const type = parsed?.nodeType;

      if (!type) return;

      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const nodeID = getNodeID(type);

      addNode({
        id: nodeID,
        type,
        position,
        data: getInitNodeData(nodeID, type),
      });
    },
    [reactFlowInstance, getNodeID, addNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  return (
    <div ref={reactFlowWrapper} className="canvas-wrapper">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        connectionLineType="default"
        fitView
      >
        <Background color={themeColors.grid} gap={gridSize} />
        <MiniMap
          nodeColor={themeColors.minimapNode}
          nodeStrokeColor={themeColors.minimapNode}
          nodeBorderRadius={6}
          maskColor={themeColors.minimapMask}
          style={{
            backgroundColor: themeColors.minimapBg,
            borderRadius: 12,
            border: '1px solid rgba(255,255,255,0.06)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          }}
          pannable
          zoomable
        />
      </ReactFlow>
    </div>
  );
};
