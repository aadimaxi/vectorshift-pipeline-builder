import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from "reactflow";

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  history: [],
  future: [],
  nodeIDs: {},

  /**
   * Push a snapshot to history. Throttled so that rapid-fire calls
   * (e.g. dragging a node dozens of frames) only save one snapshot
   * per meaningful "batch" — we skip if the last push was < 300ms ago.
   */
  _lastPush: 0,

  pushHistory: (force = false) => {
    const now = Date.now();
    const last = get()._lastPush;

    // Throttle: skip if <300ms since last push (unless forced)
    if (!force && now - last < 300) return;

    const { nodes, edges, history } = get();
    // Cap history to 50 entries to avoid memory bloat
    const trimmed = history.length >= 50 ? history.slice(-49) : history;
    set({
      history: [...trimmed, { nodes, edges }],
      future: [],
      _lastPush: now,
    });
  },

  undo: () => {
    const { history, future, nodes, edges } = get();
    if (!history.length) return;

    const prev = history[history.length - 1];
    set({
      nodes: prev.nodes,
      edges: prev.edges,
      history: history.slice(0, -1),
      future: [{ nodes, edges }, ...future],
    });
  },

  redo: () => {
    const { history, future, nodes, edges } = get();
    if (!future.length) return;

    const next = future[0];
    set({
      nodes: next.nodes,
      edges: next.edges,
      history: [...history, { nodes, edges }],
      future: future.slice(1),
    });
  },

  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    newIDs[type] = (newIDs[type] || 0) + 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },

  addNode: (node) => {
    get().pushHistory(true); // force — discrete action
    set({ nodes: [...get().nodes, node] });
  },

  onNodesChange: (changes) => {
    // Throttled — dragging fires many times per second
    get().pushHistory(false);
    set({ nodes: applyNodeChanges(changes, get().nodes) });
  },

  onEdgesChange: (changes) => {
    get().pushHistory(false);
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },

  onConnect: (connection) => {
    get().pushHistory(true); // force — discrete action
    set({
      edges: addEdge(
        {
          ...connection,
          type: "default",
          animated: true,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 16,
            height: 16,
            color: "#22d3ee",
          },
        },
        get().edges
      ),
    });
  },

  updateNodeField: (nodeId, fieldName, fieldValue) => {
    get().pushHistory(false); // throttled — typing fires per keystroke
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: { ...node.data, [fieldName]: fieldValue },
          };
        }
        return node;
      }),
    });
  },
}));
