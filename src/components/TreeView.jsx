import  { useState } from "react";
import {
  FaFolder,
  FaFolderOpen,
  FaFileAlt,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

const TreeView = ({ item, setSelectedFile, onDelete, onRename }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState(item.name);

  const handleItemClick = () => {
    if (item.type === "folder") {
      setIsOpen(!isOpen);
    } else {
      setSelectedFile(item);
    }
  };

  const handleRename = () => {
    if (newName.trim() === "") return alert("Name cannot be empty!");
    onRename(item.id, newName);
    setEditing(false);
  };

  return (
    <div style={{ marginLeft: 20, marginTop: 5 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          cursor: "pointer",
          padding: "4px 8px",
          borderRadius: "5px",
          backgroundColor:
            item.type === "file" ? "#f9f9f9" : "transparent",
          transition: "background-color 0.2s",
        }}
        onClick={handleItemClick}
      >

        {item.type === "folder" ? (
          isOpen ? (
            <FaFolderOpen color="#f4b400" />
          ) : (
            <FaFolder color="#f4b400" />
          )
        ) : (
          <FaFileAlt color="#5f6368" />
        )}

        {editing ? (
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => e.key === "Enter" && handleRename()}
            autoFocus
            style={{
              border: "1px solid #ccc",
              borderRadius: "4px",
              padding: "2px 6px",
              fontSize: "14px",
            }}
          />
        ) : (
          <span style={{ fontWeight: item.type === "folder" ? "bold" : "normal" }}>
            {item.name}
          </span>
        )}

        <div style={{ marginLeft: "auto", display: "flex", gap: "6px" }}>
          <FaEdit
            style={{
              fontSize: "14px",
              cursor: "pointer",
              color: "#555",
            }}
            onClick={(e) => {
              e.stopPropagation();
              setEditing(true);
            }}
          />
          <FaTrash
            style={{
              fontSize: "14px",
              cursor: "pointer",
              color: "red",
            }}
            onClick={(e) => {
              e.stopPropagation();
              onDelete(item.id);
            }}
          />
        </div>
      </div>

      {item.type === "folder" && isOpen && item.Children && item.Children.length > 0 && (
        <div
          style={{
            marginLeft: 15,
            borderLeft: "1px dashed #ccc",
            paddingLeft: 8,
          }}
        >
          {item.Children.map((child) => (
            <TreeView
              key={child.id}
              item={child}
              setSelectedFile={setSelectedFile}
              onDelete={onDelete}
              onRename={onRename}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeView;
