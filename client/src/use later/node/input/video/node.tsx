import { uploadFile } from "@/api";
import { NodeTemplate } from "@/components/base";
import { useReactFlow } from "@xyflow/react";
import { useState } from "react";
import "./videoinputnode.scss";

const VideoInputNode = ({ id }: { id: string }) => {
  const { updateNodeData } = useReactFlow();
  const [videoURL, setVideoURL] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleVideo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const res = await uploadFile(file);
      const data = res.data;
      const url = `/uploads/${data.filename}`;
      setVideoURL(url);
      updateNodeData(id, { videoUrl: url, fileName: data.filename });
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <NodeTemplate
      title="Video Input"
      source={[{ id: `${id}-video` }]}
      content={
        <div className="video-node">
          <label className="video-node__upload">
            Upload Video
            <input
              type="file"
              accept="video/*"
              onChange={handleVideo}
              disabled={uploading}
              className="video-node__input"
            />
          </label>

          {uploading && <p className="video-node__status">Uploading...</p>}

          {videoURL && (
            <div className="video-node__preview">
              <video controls className="video-node__player">
                <source src={import.meta.env.VITE_BACKEND_URL + videoURL} />
              </video>
            </div>
          )}
        </div>
      }
    />
  );
};

export default VideoInputNode;
