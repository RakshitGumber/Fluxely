import "./flow-header.scss";
// import { useRef, useState } from "react";
// import { useOnClickOutside } from "usehooks-ts";
import SaveButton from "../../saveButton/SaveButton";

const FlowHeader = () => {
  // const [flowName, _] = useState(() => {});

  // const [editName, setEditName] = useState(false);

  // const ref = useRef(null);

  // useOnClickOutside(ref, () => {
  //   if (editName) {
  //     setEditName(false);
  //     // @ts-ignore
  //     updateFlow(flowId, flowName);
  //   }
  // });

  return (
    <header className="flow-header">
      <div className="flux-actions">
        <SaveButton></SaveButton>
        {/* <div
          onClick={() => {
            setEditName(true);
          }}
          ref={ref}
          className="edit-name"
        >
          {!editName ? (
            <h1>{flowName}</h1>
          ) : (
            <input
              value={flowName}
              onChange={(e) => setFlowName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setEditName(false);
                  // @ts-ignore
                  updateFlow(flowId, flowName);
                }
              }}
            />
          )}
        </div>
        {!editName && (
          <>
            <button onClick={() => setEditName(!editName)}>
              <Icon icon="hugeicons:edit-02" />
            </button>
            <button
              onClick={() => {
                updateFlow(flowId);
              }}
            >
              <Icon icon="qlementine-icons:save-24" />
            </button>
          </>
        )} */}
      </div>
      <div className="action-buttons">
        <button className="create-button">Create New</button>
      </div>
    </header>
  );
};
export default FlowHeader;
