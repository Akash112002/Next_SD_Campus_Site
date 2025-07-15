import React, { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

export default function LiveVideo({ url }: { url: string }) {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    // ... rest of your code

useEffect(() => {
  const delayToWaitForRef = setTimeout(() => { // Potentially problematic if ref isn't available
      const video = videoRef.current;
console.log("videoRef.current:", video);
      console.log("videoRef.current inside timeout:", video);
      console.log("HLS URL inside timeout:", url);

      if (!url || !video) return;

      let hls: any; // Type this more specifically if possible

      if (Hls.isSupported()) {
          hls = new Hls();
          hls.loadSource(url);
          hls.attachMedia(video);

          hls.on(Hls.Events.MANIFEST_PARSED, () => {
              setIsLoading(false);
              video.play().catch((err) =>
                  console.error("Auto-play error:", err)
              );
          });

          hls.on(Hls.Events.ERROR, (event: any, data: any) => {
              console.error("HLS error:", data);
              if (data.fatal) {
                  switch (data.type) {
                      case Hls.ErrorTypes.NETWORK_ERROR:
                          // Try to recover from network errors
                          hls.startLoad();
                          break;
                      case Hls.ErrorTypes.MEDIA_ERROR:
                          // Attempt to recover from media playback issues
                          hls.recoverMediaError();
                          break;
                      default:
                          // Destroy HLS instance for unrecoverable errors
                          hls.destroy();
                          break;
                  }
              }
          });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = url;
          video.addEventListener("loadedmetadata", () => {
              setIsLoading(false);
              video.play().catch((err) =>
                  console.error("Play error:", err)
              );
          });
      }
      // Cleanup function for HLS instance
      return () => {
          if (hls) {
              hls.destroy();
          }
      };
  }, 100); // Small delay to ensure ref is ready

  return () => clearTimeout(delayToWaitForRef);
}, [url]); // Re-run effect if URL changes
return (
  <div className="relative w-full max-w-4xl mx-auto mt-4">
      {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75 text-white">
              Loading video...
          </div>
      )}
      <video ref={videoRef} controls={false} className="w-full h-auto" />
      {/* Custom Controls will go here */}
  </div>
);
}
