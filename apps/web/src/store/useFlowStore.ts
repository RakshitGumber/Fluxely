import { create } from "zustand";
import {
  applyNodeChanges,
  applyEdgeChanges,
  Edge,
  EdgeChange,
  NodeChange,
  Node,
} from "@xyflow/react";
import { nanoid } from "nanoid";

type NodeData = Record<string, any>;

interface FlowState {
  nodes: Node<NodeData>[];
  edges: Edge[];

  setNodes: (nodes: Node<NodeData>[]) => void;
  setEdges: (edges: Edge[]) => void;

  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  // onConnect: (connection: Connection) => void;

  addEdge: (data: Omit<Edge, "id">) => void;
  addNode: (node: Node<NodeData>) => void;
  updateNode: (id: string, data: Partial<NodeData>) => void;

  // createFlow: (name: string) => Promise<any>;
  // loadFlow: (id: any) => Promise<void>;
  // updateFlow: (id: string, name?: string) => Promise<void>;
}

export const useFlowStore = create<FlowState>((set, get) => ({
  nodes: [],
  edges: [],

  setNodes: (nodes) => set({ nodes }),

  setEdges: (edges) => set({ edges }),

  onNodesChange: (changes) =>
    set({ nodes: applyNodeChanges(changes, get().nodes) }),

  onEdgesChange: (changes) =>
    set({ edges: applyEdgeChanges(changes, get().edges) }),

  // onConnect: (connection) => {
  //   const newEdge: Edge = {
  //     ...connection,
  //     id: nanoid(),
  //     type: "smoothstep",
  //     animated: true,
  //     markerEnd: { type: MarkerType.Arrow, height: 20, width: 20 },
  //   };
  //   set({ edges: addEdge(newEdge, get().edges) });
  // },

  addEdge: (data) => {
    const edge: Edge = { id: nanoid(), ...data };
    set((state) => ({ edges: [...state.edges, edge] }));
  },

  addNode: (node) => {
    set((state) => ({ nodes: [...state.nodes, node] }));
  },

  updateNode: (id, data) => {
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, ...data } } : node
      ),
    }));
  },

  // createFlow: async (name) => {
  //   const { nodes, edges } = get();

  //   if (!nodes.length) {
  //   }

  //   const user = JSON.parse(localStorage.getItem("user") || "null");
  //   const user_id = user?.user_id;

  //   try {
  //     const data = await api.createFlow({
  //       name,
  //       nodes: "[]",
  //       edges: "[]",
  //       user_id,
  //     });
  //     return data;
  //   } catch (error) {}
  // },
  // loadFlow: async (id: number) => {
  //   try {
  //     const res = await api.getFlow(id);
  //     sessionStorage.setItem("name", res.data.name);
  //     set({
  //       nodes: JSON.parse(res.data.nodes || "[]"),
  //       edges: JSON.parse(res.data.edges || "[]"),
  //     });
  //   } catch (err) {}
  // },
  // updateFlow: async (id: string, name?: string) => {
  //   const { nodes, edges } = get();
  //   const payload = {
  //     name,
  //     nodes: JSON.stringify(nodes),
  //     edges: JSON.stringify(edges),
  //   };

  //   try {
  //     await api.updateFlow(id, payload);
  //   } catch (err) {}
  // },
}));
