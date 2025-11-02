import { useFlowStore } from "@/store/useFlowStore";
// import { useReactFlow } from "@xyflow/react";

const SaveButton = () => {
  const { nodes, edges } = useFlowStore();

  const handleSave = () => {
    const flow = {
      nodes,
      edges,
      timestamp: new Date().toISOString(),
    };

    console.log("💾 Flow saved:", JSON.stringify(flow, null, 2));
  };

  return <button onClick={handleSave}>Save Flow</button>;
};

export default SaveButton;
