"use client";

import { useEffect, useRef } from "react";
import { media } from "./media";

const clips = {
  "landing-hero": "hero-secondary.webp",
  sourcing: "sourcing.webp",
  "about-sourcing": "about-sourcing.webp",
  processing: "processing.webp",
  testing: "testing.webp",
  packaging: "packaging.webp",
  distributor: "distributor.webp",
  "loose-leaf": "loose-leaf.webp",
  "hot-tea": "hot-tea.webp",
} as const;

export function PrototypeVideo({
  clip,
  className,
  label,
}: {
  clip: keyof typeof clips;
  className: string;
  label?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => {
      if (motion.matches) video.pause();
      else void video.play().catch(() => {});
    };

    updatePlayback();
    motion.addEventListener("change", updatePlayback);
    return () => motion.removeEventListener("change", updatePlayback);
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      src={media(`video/${clip}.mp4`)}
      poster={media(clips[clip])}
      muted
      playsInline
      loop
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
