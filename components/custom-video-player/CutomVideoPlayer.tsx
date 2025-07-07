'use client';

import dynamic from 'next/dynamic';
// import type { ReactPlayerProps } from 'react-player';

// ✅ Correct dynamic import with casting to component type
const ReactPlayer = dynamic(() => import('react-player').then((mod) => mod.default), {
  ssr: false,
}) as unknown as React.ComponentType<any>;

type Props = {
  videoUrl: string;
};

const VideoPlayer = ({ videoUrl }: Props) => {
  return (
    <div style={{ position: 'relative', paddingTop: '56.25%', borderRadius: '16px', overflow: 'hidden' }}>
      <ReactPlayer
        url={videoUrl}
        controls
        width="100%"
        height="100%"
        playing={false}
        light={false}
        config={{
          youtube: {
            playerVars: {
              modestbranding: 1,
              rel: 0,
              showinfo: 0,
            },
          },
        }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      />
    </div>
  );
};

export default VideoPlayer;
