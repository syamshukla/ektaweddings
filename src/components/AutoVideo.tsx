"use client";

import { useEffect, useRef, useState } from "react";

/*
  Background video that respects prefers-reduced-motion: visitors who ask for
  reduced motion get a paused video with controls instead of an autoplaying loop.
*/
export function AutoVideo({
  src,
  poster,
  label,
  preload,
}: {
  src: string;
  poster?: string;
  label: string;
  preload: "auto" | "metadata";
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      const video = ref.current;
      if (!video) return;
      if (mq.matches) video.pause();
      else void video.play().catch(() => {});
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      controls={reduced}
      preload={preload}
      aria-label={label}
    />
  );
}
