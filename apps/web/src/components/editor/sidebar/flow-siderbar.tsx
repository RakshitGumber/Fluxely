import { getAllKeys, getRegistration } from "@/registry";
import "./flow-sidebar.scss";

const Sidebar = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className={`toolbar-sidebar`}>
      <div className="toolbar-content">
        {getAllKeys().map((key) => {
          const registration = getRegistration(key)!;
          return (
            <div
              key={key}
              className="toolbar-card"
              draggable
              onDragStart={(e) => onDragStart(e, registration.nodeType)}
            >
              {registration.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;

// https://chatgpt.com/c/69068ed4-4058-8320-9d85-4539f7cf023e
