import { NodeTemplate } from "@/components/base";
import { Icon } from "@iconify/react";
import toast from "react-hot-toast";
import {
  useHandleConnections,
  useNodesData,
  useReactFlow,
} from "@xyflow/react";
import { transcribeFromUrl } from "@/api";

const TranscribeNode = ({ id }: { id: string }) => {
  const audioConnections = useHandleConnections({
    type: "target",
    id: `${id}-input`,
  });

  const audioNode = useNodesData(audioConnections?.[0]?.source);
  const { updateNodeData } = useReactFlow();

  const runTranscription = async () => {
    const fileUrl = audioNode?.data?.fileUrl;
    if (!fileUrl) throw new Error("No audio/video file connected");
    const response = await transcribeFromUrl(
      import.meta.env.VITE_BACKEND_URL + fileUrl
    );
    const text = response.data.transcript;

    updateNodeData(id, { transcript: text });
  };

  const handleTranscribeClick = async () => {
    await toast.promise(runTranscription(), {
      loading: "Transcribing...",
      success: "Transcription complete",
      error: "Transcription failed",
    });
  };

  return (
    <NodeTemplate
      className="w-fit"
      title="Transcribe"
      source={[{ id: `${id}-output` }]}
      target={[{ id: `${id}-input` }]}
      content={
        <TranscribeAction
          handleTranscribeClick={handleTranscribeClick}
          transcript={audioNode?.data?.transcript as any}
        />
      }
    />
  );
};

const TranscribeAction = ({
  handleTranscribeClick,
  transcript,
}: {
  handleTranscribeClick: () => void;
  transcript?: string;
}) => {
  return (
    <div className="flex flex-col items-center gap-2 max-w-[240px] text-sm">
      <button onClick={handleTranscribeClick} className="hover:opacity-80">
        <Icon icon="ic:baseline-audiotrack" className="text-xl" />
      </button>
      {transcript && (
        <p className="bg-gray-100 p-2 rounded text-xs text-left max-h-[120px] overflow-auto w-full">
          {transcript}
        </p>
      )}
    </div>
  );
};

export default TranscribeNode;
