import { ReactFlowProvider } from "@xyflow/react";
import FlowHeader from "./header/flow-header";
import "./editor.scss";
import Sidebar from "./sidebar/flow-siderbar";
import Canvas from "./canvas/canvas";
import Toolbar from "./toolbar/flow-toolbar";

const FlowEditor = () => {
  return (
    <div className="flow-editor">
      <FlowHeader />
      <ReactFlowProvider>
        <div className="flow-container">
          <Sidebar />
          <div className="canvas-container">
            <Toolbar />
            <Canvas />
          </div>
        </div>
      </ReactFlowProvider>
    </div>
  );
};
export default FlowEditor;
