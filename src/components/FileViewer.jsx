import { Card, CardHeader, CardContent } from "@mui/material";

const FileViewer = ({ selectedFile }) => {
  return (
    <div className="file-viewer">
      <Card
        sx={{
          width: "100%",
          padding: 2,
          borderRadius: 3,
          boxShadow: "0px 8px 24px rgba(0, 0, 0, 0.15)",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          "&:hover": {
            transform: "translateY(-5px)",
            boxShadow: "0px 12px 30px rgba(0, 0, 0, 0.2)",
          },
        }}
        elevation={6}
      >
        <CardHeader
          title={selectedFile ? selectedFile.name : "File Viewer"}
          subheader={
            selectedFile
              ? selectedFile.type === "folder"
                ? "Folder"
                : "File"
              : "Select an item to view"
          }
        />

        <CardContent>
          {!selectedFile ? (
            <p>Select a file or folder to view</p>
          ) : selectedFile.type === "folder" ? (
            selectedFile.Children && selectedFile.Children.length > 0 ? (
              selectedFile.Children.map((child) => (
                <div
                  key={child.id}
                  style={{
                    marginBottom: "10px",
                    padding: "8px",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <strong>{child.name}</strong>
                  <p style={{ margin: "4px 0", color: "#666" }}>
                    {child.type === "file"
                      ? child.content || "No content"
                      : "Folder"}
                  </p>
                </div>
              ))
            ) : (
              <p>This folder is empty.</p>
            )
          ) : (
            <div>
              <h3>File Name: {selectedFile.name}</h3>
              <p>
                <strong>Content:</strong>{" "}
                {selectedFile.content || selectedFile.context || "No content"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default FileViewer;
