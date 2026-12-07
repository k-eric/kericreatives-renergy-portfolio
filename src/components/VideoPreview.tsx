
"use client";

import { useRef } from "react";
import type { ReactNode, PointerEvent } from "react";

type VideoPreviewProps = {
  video: string;
  poster: string;
  className?: string;
  children?: ReactNode;
};

export default function VideoPreview({
  video,
  poster,
  className = "",
  children,
}: VideoPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePointerEnter = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType === "touch") return;

    const media = videoRef.current;
    if (!media) return;

    media.play().catch(() => {
      // Keep the poster visible if playback is unavailable.
    });
  };

  const handlePointerLeave = () => {
    const media = videoRef.current;
    if (!media) return;

    media.pause();
    media.currentTime = 0;
  };

  return (
    <div
      className={`hc-video-preview ${className}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <video
        ref={videoRef}
        className="hc-video-preview__media"
        src={video}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />

      <div className="hc-video-preview__content">
        {children}
      </div>
    </div>
  );
}
