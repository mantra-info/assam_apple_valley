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

    // With preload="none" nothing is downloaded until play() is called, so
    // clips the visitor never scrolls to cost no data transfer.
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const updatePlayback = () => {
      if (visible && !motion.matches) void video.play().catch(() => {});
      else video.pause();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        updatePlayback();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    motion.addEventListener("change", updatePlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updatePlayback);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      poster={media(clips[clip])}
      muted
      playsInline
      loop
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {/* Phones get a smaller encode (see scripts/optimize-media.mjs). */}
      <source
        media="(min-width: 761px)"
        src={media(`video/${clip}.mp4`)}
        type="video/mp4"
      />
      <source src={media(`video/${clip}-mobile.mp4`)} type="video/mp4" />
    </video>
  );
}
