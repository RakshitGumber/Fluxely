import { Background, ReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import "./canvas.scss";
import { useFlowStore } from "@/store/useFlowStore";
import { useFlowHandlers } from "@/hooks/useFlowHandler";
import { getNodetypes } from "@/registry";

const gridSize = 80;
const proOptions = { hideAttribution: true };
const nodeTypes = Object.fromEntries(getNodetypes());

const Canvas = () => {
  const { nodes, edges, onNodesChange, onEdgesChange } = useFlowStore();
  const { onConnect, onDrop, onDragOver } = useFlowHandlers();

  return (
    <div className="canvas-container">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
      >
        <Background gap={gridSize} color="#7B7B7B" />
      </ReactFlow>
    </div>
  );
};

export default Canvas;
