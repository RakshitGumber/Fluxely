import { useEffect, useRef } from "react";
import WaveSurfer from "wavesurfer.js";
import "./waveform.scss";

interface Props {
  url: string;
}

const WaveformPlayer = ({ url }: Props) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wavesurferRef = useRef<WaveSurfer | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const wavesurfer = WaveSurfer.create({
      container: containerRef.current,
      waveColor: "#2a2a2a",
      progressColor: "#ff4f4f",
      cursorColor: "#333",
      height: 64,
      //   @ts-ignore
      responsive: true,
    });

    wavesurfer.load(url);
    wavesurferRef.current = wavesurfer;

    return () => {
      wavesurfer.destroy();
    };
  }, [url]);

  const togglePlay = () => {
    wavesurferRef.current?.playPause();
  };

  return (
    <div className="waveform-player">
      <div ref={containerRef} />
      <button onClick={togglePlay} className="waveform-player__play-btn">
        Pause
      </button>
    </div>
  );
};

export default WaveformPlayer;
