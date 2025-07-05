'use client'; // Only for App Router

import React, { useRef, useState } from 'react';
import ReactPlayer from 'react-player';

interface Props {
  videoUrl: string;
}

const CustomVideoPlayer: React.FC<Props> = ({ videoUrl }) => {
  const playerRef = useRef<InstanceType<typeof ReactPlayer> | null>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [loop, setLoop] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [progress, setProgress] = useState(0);

  const handleProgress = (progress: any) => {
    console.log('Progress:', progress);
    setProgress(progress.played);
  };

  return (
    <div style={{ position: 'relative', paddingTop: '56.25%', borderRadius: '20px', overflow: 'hidden' }}>
      <ReactPlayer
        ref={playerRef}
        url={videoUrl}
        playing={playing}
        muted={muted}
        volume={volume}
        loop={loop}
        controls={false}
        playbackRate={playbackRate}
        width="100%"
        height="100%"
        onProgress={handleProgress}
        config={{
          file: {
            attributes: {
              crossorigin: 'anonymous',
            },
          },
        }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          borderRadius: '20px',
        }}
      />

      {/* Custom Controls */}
      <div style={{ position: 'absolute', bottom: 10, left: 10, zIndex: 10, background: 'rgba(0,0,0,0.5)', padding: 10, borderRadius: 10 }}>
        <button onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
        <button onClick={() => setMuted(!muted)}>{muted ? 'Unmute' : 'Mute'}</button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
        />
        <select value={playbackRate} onChange={(e) => setPlaybackRate(parseFloat(e.target.value))}>
          <option value={0.5}>0.5x</option>
          <option value={1}>1x</option>
          <option value={1.5}>1.5x</option>
          <option value={2}>2x</option>
        </select>
      </div>
    </div>
  );
};

export default CustomVideoPlayer;
