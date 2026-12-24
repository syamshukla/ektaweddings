"use client";

import { useEffect, useRef, useState } from "react";
import { aspectClass } from "./MediaFrame";
import type { Media } from "@/content/types";

/*
  Swipeable strip of clips or stills. Only the slide in view plays, it plays
  muted, looped and without controls, and it pauses once the strip scrolls off
  the page. Visitors who ask for reduced motion get still frames with controls.
*/
export function MediaCarousel({
  items,
  label,
  audio,
}: {
  items: Media[];
  label: string;
  /** One track looped under the whole set, the way a post carries a song. */
  audio?: { src: string; label: string };
}) {
  const track = useRef<HTMLUListElement>(null);
  const bed = useRef<HTMLAudioElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [muted, setMuted] = useState(true);

  /* Browsers only autoplay muted, so sound is always opt-in: the first tap
     is the gesture that lets it start. Offered when there is a track to play. */
  const hasSound = Boolean(audio) || items.some((item) => item.sound);

  /* Which slide is in view. */
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const width = el.clientWidth || 1;
        const next = Math.round(el.scrollLeft / width);
        setIndex(Math.min(items.length - 1, Math.max(0, next)));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items.length]);

  /* Nothing plays while the strip is off the page. */
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  /* Play the slide in view, rewind the rest. */
  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (!video) return;
      video.muted = muted || !items[i]?.sound;
      if (i === index && onScreen && !reduced) {
        void video.play().catch(() => {});
      } else {
        video.pause();
        if (i !== index) video.currentTime = 0;
      }
    });
  }, [index, onScreen, reduced, muted, items]);

  /* The bed keeps playing across slides, and stops once the strip is off screen. */
  useEffect(() => {
    const el = bed.current;
    if (!el) return;
    if (!muted && onScreen) void el.play().catch(() => {});
    else el.pause();
  }, [muted, onScreen]);

  /* Each time sound is switched on, the track starts from the top. */
  function toggleSound() {
    setMuted((wasMuted) => {
      if (wasMuted && bed.current) bed.current.currentTime = 0;
      return !wasMuted;
    });
  }

  function goTo(next: number) {
    const el = track.current;
    if (!el) return;
    const clamped = Math.min(items.length - 1, Math.max(0, next));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <div className="group/carousel relative" role="group" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        tabIndex={0}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain outline-offset-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <li
            key={item.src ?? i}
            className="w-full shrink-0 snap-center"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
          >
            <div className={`relative overflow-hidden bg-[var(--placeholder-a)] ${aspectClass[item.aspect]}`}>
              {item.kind === "video" ? (
                <video
                  ref={(el) => {
                    videos.current[i] = el;
                  }}
                  className="absolute inset-0 h-full w-full object-cover"
                  src={item.src}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  controls={reduced}
                  preload={i === 0 ? "auto" : "none"}
                  aria-label={item.alt}
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.src} alt={item.alt} className="absolute inset-0 h-full w-full object-cover" />
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* Arrows: pointer devices only; touch swipes instead. */}
      <button
        type="button"
        onClick={() => goTo(index - 1)}
        disabled={index === 0}
        aria-label="Previous"
        className="absolute top-1/2 left-3 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-bg/80 text-lg text-ink opacity-0 transition-opacity group-hover/carousel:opacity-100 focus-visible:opacity-100 disabled:invisible md:flex"
      >
        &#8249;
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1)}
        disabled={index === items.length - 1}
        aria-label="Next"
        className="absolute top-1/2 right-3 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-bg/80 text-lg text-ink opacity-0 transition-opacity group-hover/carousel:opacity-100 focus-visible:opacity-100 disabled:invisible md:flex"
      >
        &#8250;
      </button>

      {audio && <audio ref={bed} src={audio.src} loop preload="none" aria-label={audio.label} />}

      {hasSound && (
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!muted}
          className="eyebrow absolute right-3 bottom-3 rounded-full bg-bg/80 px-3 py-1.5 text-ink! backdrop-blur-sm"
        >
          {muted ? "Sound on" : "Sound off"}
        </button>
      )}

      <div className="mt-4 flex justify-center gap-2">
        {items.map((item, i) => (
          <button
            key={item.src ?? i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to ${i + 1} of ${items.length}`}
            aria-current={i === index}
            className={`h-1.5 w-1.5 rounded-full transition-colors ${i === index ? "bg-ink" : "bg-line"}`}
          />
        ))}
      </div>
    </div>
  );
}
