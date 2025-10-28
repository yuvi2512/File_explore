import React, { useState } from "react";

const Panel = ({ fileSystem, setFileSystem }) => {
  const [parentId, setParentId] = useState("");
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [content, setContent] = useState("");

  const getAllFolders = (items, folders = []) => {
    items.forEach((item) => {
      if (item.type === "folder") {
        folders.push({ id: item.id, name: item.name });
        if (item.Children && item.Children.length > 0) {
          getAllFolders(item.Children, folders);
        }
      }
    });
    return folders;
  };

  const handleCreate = () => {
    if (!name || !type) return alert("Please enter a name and select a type.");

    const id = Date.now();
    const newItem = {
      id,
      name,
      type,
      ...(type === "folder" ? { Children: [] } : { content: content }),
    };

    const insert = (items) =>
      items.map((item) => {
        if (item.id === Number(parentId) && item.type === "folder") {
          return { ...item, Children: [...item.Children, newItem] };
        }
        if (item.Children && item.Children.length > 0) {
          return { ...item, Children: insert(item.Children) };
        }
        return item;
      });

    setFileSystem((prev) => {
      if (!parentId) {
        return [...prev, newItem];
      }
      return insert(prev);
    });

    setName("");
    setParentId("");
    setType("");
    setContent("");
  };

  const folderOptions = getAllFolders(fileSystem);

  return (
    <div style={styles.panel}>
      <h3 style={styles.heading}>Add File / Folder</h3>

      <select
        style={styles.select}
        value={parentId}
        onChange={(e) => setParentId(e.target.value)}
      >
        <option value="">Root Directory</option>
        {folderOptions.map((folder) => (
          <option key={folder.id} value={folder.id}>
            {folder.name}
          </option>
        ))}
      </select>

      <input
        style={styles.input}
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
        style={styles.select}
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="" disabled>
          Select type
        </option>
        <option value="file">File</option>
        <option value="folder">Folder</option>
      </select>

      {type === "file" && (
        <input
          style={styles.input}
          placeholder="Enter content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      )}

      <button style={styles.button} onClick={handleCreate}>
        Create
      </button>
    </div>
  );
};

const styles = {
  heading: {
    margin: "0 0 10px",
    fontSize: "18px",
    color: "#333",
    textAlign: "center",
  },
  input: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },
  select: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    backgroundColor: "#fff",
  },
  button: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "#fff",
    cursor: "pointer",
    transition: "background-color 0.2s",
  },
};

export default Panel;
