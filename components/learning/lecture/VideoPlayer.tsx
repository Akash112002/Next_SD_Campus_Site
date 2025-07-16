'use client';
import React, { useRef, useState, useEffect } from 'react';
import YouTube from 'react-youtube';
import { getYouTubeVideoId } from '@/lib/youtube';
import {
  FaPlay,
  FaPause,
  FaForward,
  FaBackward,
  FaVolumeUp,
  FaExpand,
  FaCompress,
  FaRegWindowRestore,
} from 'react-icons/fa';
import { tr } from 'zod/v4/locales';

export default function VideoPlayer({ url }: { url: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(50);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [qualityLevels, setQualityLevels] = useState<string[]>([]);
  const [currentQuality, setCurrentQuality] = useState<string | null>('auto');
  const [showControls, setShowControls] = useState(false);
  const [isMini, setIsMini] = useState(false);
  const hideTimer = useRef<NodeJS.Timeout | null>(null);

  const videoId = getYouTubeVideoId(url);
  if (!videoId) return <p>Invalid YouTube URL</p>;

  const opts = {
    width: '100%',
    height: '100%',
    playerVars: {
      autoplay: 1,
      controls: 0,
      modestbranding: 1,
      rel: 0,
      fs: 1,
      disablekb: 1,
      iv_load_policy: 3,
    },
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const onReady = (event: any) => {
    const player = event.target;
    playerRef.current = player;
    iframeRef.current = player.getIframe();
  
    const tryAutoplay = () => {
      const promise = player.playVideo();
      if (promise && typeof promise.then === 'function') {
        promise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // If autoplay fails (especially on mobile), wait for user interaction
            setIsPlaying(false);
          });
      } else {
        // fallback (older browsers)
        player.playVideo();
        setIsPlaying(true);
      }
    };
  
    // Retry until duration is available
    const checkDuration = () => {
      const dur = player.getDuration();
      if (dur > 0) {
        setDuration(dur);
      } else {
        setTimeout(checkDuration, 100);
      }
    };
  
    checkDuration();
  
    player.setVolume(volume);
    const levels = player.getAvailableQualityLevels();
    setQualityLevels(levels);
    if (levels.includes('auto')) {
      setCurrentQuality('auto');
    } else {
      setCurrentQuality(levels[0]);
    }
  
    tryAutoplay(); // <-- initiate autoplay on all devices
  
    const update = () => {
      const time = player.getCurrentTime();
      const dur = player.getDuration();
      setCurrentTime(time);
      setProgress((time / dur) * 100);
      requestAnimationFrame(update);
    };
    update();
  };  

  const handlePlayPause = () => {
    const state = playerRef.current?.getPlayerState();
    if (state === 1) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  const handleForward = () => {
    const time = playerRef.current.getCurrentTime();
    playerRef.current.seekTo(time + 10);
  };

  const handleRewind = () => {
    const time = playerRef.current.getCurrentTime();
    playerRef.current.seekTo(Math.max(time - 10, 0));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseInt(e.target.value, 10);
    setVolume(vol);
    playerRef.current.setVolume(vol);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newProgress = (clickX / rect.width) * 100;
    const newTime = (newProgress / 100) * duration;
    playerRef.current.seekTo(newTime);
    setProgress(newProgress);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const percent = parseFloat(e.target.value);
    const time = (duration * percent) / 100;
    playerRef.current.seekTo(time);
    setProgress(percent);
  };

  const handleQualityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const q = e.target.value;
    setCurrentQuality(q);
    if (q !== 'auto') {
      playerRef.current.setPlaybackQuality(q);
    }
  };

  const handleFullscreen = () => {
    const container = containerRef.current;
    if (!container) return;
  
    if (document.fullscreenElement) {
      document.exitFullscreen();
      setIsFullscreen(false);
    } else {
      container.requestFullscreen().catch((err) => {
        console.error('Fullscreen request failed:', err);
      });
      setIsFullscreen(true);
    }
  };

  const resetControlsTimer = () => {
    setShowControls(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowControls(false), 3000);
  };

  const handleContainerClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).tagName === 'BUTTON' || (e.target as HTMLElement).closest('button') || (e.target as HTMLElement).tagName === 'SELECT') return;
    setShowControls(true);
    resetControlsTimer();
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);

    const onClickOutside = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setShowControls(false);
      }
    };
    document.addEventListener('click', onClickOutside);

    const onScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setIsMini(rect.top < -200);
    };
    window.addEventListener('scroll', onScroll);

    const onKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case ' ': e.preventDefault(); handlePlayPause(); break;
        case 'ArrowRight': handleForward(); break;
        case 'ArrowLeft': handleRewind(); break;
        case 'ArrowUp': setVolume(v => Math.min(v + 10, 100)); break;
        case 'ArrowDown': setVolume(v => Math.max(v - 10, 0)); break;
        case 'f': handleFullscreen(); break;
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('click', onClickOutside);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative bg-black overflow-hidden rounded-xl shadow-md transition-all duration-500
        ${isFullscreen ? 'fixed inset-0 z-50' : isMini ? 'fixed bottom-4 right-4 w-64 h-36 z-40' : 'w-full max-w-[768px] aspect-video mx-auto'}
      `}
      onClick={handleContainerClick}
      onMouseMove={resetControlsTimer}
    >
      <YouTube
        videoId={videoId}
        opts={opts}
        onReady={onReady}
        className="w-full h-full pointer-events-none"
        iframeClassName="w-full h-full"
      />

      {!isPlaying && (
        <div className="absolute inset-0 z-30 flex items-center justify-center gap-6">
          <button onClick={(e) => { e.stopPropagation(); handleRewind(); }} className="bg-black/60 p-3 rounded-full text-white">
            <FaBackward size={24} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); handlePlayPause(); }} className="bg-black/60 p-4 rounded-full text-white">
            <FaPlay size={28} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); handleForward(); }} className="bg-black/60 p-3 rounded-full text-white">
            <FaForward size={24} />
          </button>
        </div>
      )}

      {/* <div className="absolute top-2 left-2 z-30 bg-black/60 px-2 py-1 rounded text-xs text-white">
        {formatTime(currentTime)} / {formatTime(duration)}
      </div> */}

      <div
        className={`absolute bottom-0 left-0 right-0 z-20 bg-black/70 backdrop-blur-md transition-opacity duration-300
          ${showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'} px-2 py-2 text-xs sm:text-sm`}
      >
        <div className="flex items-center gap-2 text-white" onClick={handleProgressClick}>
          <span>{formatTime(currentTime)}</span>
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={progress}
            onChange={handleProgressChange}
            className="w-full accent-red-500 h-1 sm:h-2 cursor-pointer"
          />
          <span>{formatTime(duration)}</span>
        </div>

        <div className="flex items-center justify-between mt-2 gap-2 sm:gap-4 text-white">
          <div className="flex gap-3">
            <button onClick={(e) => { e.stopPropagation(); handleRewind(); }} className="cursor-pointer"><FaBackward /></button>
            <button onClick={(e) => { e.stopPropagation(); handlePlayPause(); }} className="cursor-pointer">
              {isPlaying ? <FaPause /> : <FaPlay />}
            </button>
            <button onClick={(e) => { e.stopPropagation(); handleForward(); }} className="cursor-pointer"><FaForward /></button>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <FaVolumeUp className="text-xs sm:text-base" />
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => { e.stopPropagation(); handleVolumeChange(e); }}
              className="w-full sm:w-24 h-1 sm:h-2 accent-blue-500 cursor-pointer"
            />
          </div>

          <select
            value={currentQuality || ''}
            onChange={(e) => { e.stopPropagation(); handleQualityChange(e); }}
            className="bg-black border border-white text-white px-2 py-1 rounded text-xs sm:text-sm cursor-pointer"
          >
            {qualityLevels.map((q) => (
              <option key={q} value={q}>{q}</option>
            ))}
          </select>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleFullscreen();
            }}
            className="text-white text-xs sm:text-base cursor-pointer z-50"
          >
            {isFullscreen ? <FaCompress /> : <FaExpand />}
          </button>
        </div>
      </div>
    </div>
  );
}