import { NodeTemplate } from "@/components/base";
import { useState } from "react";
import { useReactFlow } from "@xyflow/react";
import { uploadFile } from "@/api";
import "./AudioInputNode.scss";
import { Icon } from "@iconify/react/dist/iconify.js";

const AudioInputNode = ({ id }: { id: string }) => {
  const { updateNodeData } = useReactFlow();
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("audio/")) {
      setError("Please upload a valid audio file.");
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const res = await uploadFile(file);
      const data = res.data;
      const url = `/uploads/${data.filename}`;

      setAudioURL(url);
      console.log(url);
      setFileName(data.filename);
      updateNodeData(id, {
        fileUrl: url,
        fileName: data.filename,
        uploaded: true,
        fileType: file.type,
      });
    } catch (err) {
      setError("Upload failed. Try again.");
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <NodeTemplate
      title="Audio Input"
      source={[{ id: `${id}-out` }]}
      content={
        <div className="audio-node">
          {!audioURL && (
            <input
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              disabled={uploading}
              className="audio-node__input"
            />
          )}

          {uploading && <div className="audio-node__status">Uploading...</div>}

          {error && <div className="audio-node__error">{error}</div>}

          {audioURL && (
            <div className="audio-node__preview">
              <audio
                controls
                src={import.meta.env.VITE_BACKEND_URL + audioURL}
                className="audio-node__player"
              />
              <div className="audio-node__filename">
                <Icon icon="fa:quote-right" />
                {fileName}
              </div>
            </div>
          )}
        </div>
      }
    />
  );
};

export default AudioInputNode;
