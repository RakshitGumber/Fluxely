import { NodeTemplate } from "@/components/base";
import { useState } from "react";
import { useReactFlow } from "@xyflow/react";
import { uploadFile } from "@/api";
import { Icon } from "@iconify/react/dist/iconify.js";
import "./fileuploadnode.scss";

const FileUploadNode = ({ id }: { id: string }) => {
  const { updateNodeData } = useReactFlow();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewURL, setPreviewURL] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewURL(URL.createObjectURL(file));
    }
  };

  const handleUploadConfirm = async () => {
    if (!selectedFile) return;
    setUploading(true);

    try {
      const res = await uploadFile(selectedFile);
      const data = res.data;
      setUploaded(true);
      setFileName(data.filename);

      updateNodeData(id, {
        fileUrl: `/uploads/${data.filename}`,
        fileName: data.filename,
        uploaded: true,
        fileType: selectedFile.type,
      });
    } catch (err) {
      console.error("Error uploading file", err);
    } finally {
      setUploading(false);
    }
  };

  const handleReject = () => {
    setSelectedFile(null);
    setPreviewURL(null);
    setUploaded(false);
    setFileName("");
  };

  const renderPreview = () => {
    if (!selectedFile || !previewURL) return null;

    const mime = selectedFile.type;

    if (mime.startsWith("image/")) {
      return (
        <img src={previewURL} alt="preview" className="file-preview__image" />
      );
    } else if (mime.startsWith("audio/")) {
      return (
        <audio controls src={previewURL} className="file-preview__audio" />
      );
    } else if (mime === "application/pdf") {
      return (
        <iframe
          src={previewURL}
          title="PDF Preview"
          className="file-preview__pdf"
        />
      );
    } else if (
      mime ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      mime === "application/msword"
    ) {
      return (
        <div className="file-preview__doc">
          <span>{selectedFile.name}</span>
        </div>
      );
    } else {
      return (
        <div className="file-preview__unsupported">Unsupported file type</div>
      );
    }
  };

  return (
    <NodeTemplate
      title="File Upload"
      source={[{ id: `${id}-upload` }]}
      content={
        <div className="file-preview">
          {previewURL && !uploaded && (
            <div className="file-preview__actions">
              <button onClick={handleUploadConfirm} disabled={uploading}>
                <Icon icon="icon-park-outline:correct" />
              </button>
              <button onClick={handleReject} disabled={uploading}>
                <Icon icon="icon-park-outline:close" />
              </button>
            </div>
          )}

          {!previewURL && (
            <input
              type="file"
              onChange={handleFileChange}
              disabled={uploading}
              className="node-image"
            />
          )}

          {previewURL && renderPreview()}

          {uploading && (
            <p className="file-preview__status uploading">Uploading...</p>
          )}
          {uploaded && (
            <p className="file-preview__status success">Uploaded: {fileName}</p>
          )}
        </div>
      }
    />
  );
};

export default FileUploadNode;
