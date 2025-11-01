import { useCallback } from "react";
import { Connection, addEdge, useReactFlow } from "@xyflow/react";
import { useFlowStore } from "@/store/useFlowStore";
import { nanoid } from "nanoid";

export const useFlowHandlers = () => {
  const { screenToFlowPosition } = useReactFlow();
  const { edges, setEdges, addNode, setNodes } = useFlowStore();

  const onConnect = useCallback(
    (params: Connection) => {
      const newEdges = addEdge(params, edges);
      setEdges(newEdges);
    },
    [edges, setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const nodeType = event.dataTransfer.getData("application/reactflow");
      if (!nodeType) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: nanoid(),
        type: nodeType,
        position,
        data: {
          label: `${nodeType} node`,
          nodeType,
        },
      };

      addNode(newNode);
    },
    [screenToFlowPosition, addNode, setNodes]
  );

  return { onConnect, onDrop, onDragOver };
};
