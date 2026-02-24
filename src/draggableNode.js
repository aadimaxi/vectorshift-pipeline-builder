// draggableNode.js — Draggable toolbar node with icon support

export const DraggableNode = ({ type, label, icon, title }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className="draggable-node"
      data-type={type}
      title={title}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      draggable
    >
      {icon && <span className="node-icon">{icon}</span>}
      <span>{label}</span>
    </div>
  );
};