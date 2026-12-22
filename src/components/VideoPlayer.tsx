"use client";

import { useEffect, useRef } from "react";

type VideoPlayerProps = {
  src: string;
  poster: string;
  className?: string;
};

export default function VideoPlayer({
  src,
  poster,
  className = "rp-video",
}: VideoPlayerProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !video.paused) video.pause();
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function handlePlay() {
    document.querySelectorAll("video").forEach((v) => {
      if (v !== ref.current && !v.paused) v.pause();
    });
  }

  return (
    <video
      ref={ref}
      controls
      playsInline
      preload="none"
      poster={poster}
      onPlay={handlePlay}
      className={className}
    >
      <source src={src} type="video/mp4" />
      Your browser does not support video playback.
    </video>
  );
}