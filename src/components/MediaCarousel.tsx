"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { aspectClass } from "./MediaFrame";
import type { Media } from "@/content/types";

/* How many times a clip plays when the visitor picks it, before the set
   goes back to advancing on its own. */
const MANUAL_REPLAYS = 2;

/*
  Swipeable strip of clips or stills.

  It runs itself until the visitor doesn't want it to. On its own, each clip
  plays once and hands over to the next; after the last one it returns to the
  first and takes the track back to the top, so picture and sound stay in step
  the way they do on a post. The moment the visitor swipes, clicks an arrow or
  picks a dot, that stops for good and the clip they landed on simply loops.

  Only the slide in view plays, everything stops while the strip is off the
  page, and reduced motion gets still frames with controls instead.
*/
export function MediaCarousel({
  items,
  label,
  audio,
}: {
  items: Media[];
  label: string;
  /** One track under the whole set, the way a post carries a song. */
  audio?: { src: string; label: string };
}) {
  const track = useRef<HTMLUListElement>(null);
  const bed = useRef<HTMLAudioElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [muted, setMuted] = useState(true);
  /* Plays still owed to the clip the visitor picked, before auto-advance resumes. */
  const playsOwed = useRef(0);

  /* Browsers only autoplay muted, so sound is always opt-in: the first tap
     is the gesture that lets it start. Offered when there is a track to play. */
  const hasSound = Boolean(audio) || items.some((item) => item.sound);
  const last = items.length - 1;

  const scrollToSlide = useCallback(
    (next: number) => {
      const el = track.current;
      if (!el) return;
      const clamped = Math.min(last, Math.max(0, next));
      el.scrollTo({ left: clamped * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
    },
    [last, reduced],
  );

  /* Arrows and dots are the visitor taking over. */
  function goTo(next: number) {
    playsOwed.current = MANUAL_REPLAYS;
    scrollToSlide(next);
  }

  /* Which slide is in view. */
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const width = el.clientWidth || 1;
        setIndex(Math.min(last, Math.max(0, Math.round(el.scrollLeft / width))));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [last]);

  /* A swipe, drag, wheel or arrow key is the visitor taking over. Our own
     scrollToSlide fires none of these, so it never trips the flag. */
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const takeOver = () => {
      playsOwed.current = MANUAL_REPLAYS;
    };
    const events = ["pointerdown", "touchstart", "wheel", "keydown"] as const;
    events.forEach((e) => el.addEventListener(e, takeOver, { passive: true }));
    return () => events.forEach((e) => el.removeEventListener(e, takeOver));
  }, []);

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

  /* The bed keeps playing across slides and stops once the strip is off screen.
     It is never rewound here, so muting and unmuting picks the track back up
     where it left off rather than starting over. */
  useEffect(() => {
    const el = bed.current;
    if (!el) return;
    if (!muted && onScreen) void el.play().catch(() => {});
    else el.pause();
  }, [muted, onScreen]);

  /* A clip finishing either owes the visitor another play or hands over to the
     next one. Past the last one the set starts again and the track goes back to
     the top with it, so picture and sound stay in step. */
  function handleEnded(i: number) {
    if (i !== index) return;

    if (playsOwed.current > 1) {
      playsOwed.current -= 1;
      const video = videos.current[i];
      if (video) {
        video.currentTime = 0;
        void video.play().catch(() => {});
      }
      return;
    }
    playsOwed.current = 0;

    if (i < last) {
      scrollToSlide(i + 1);
      return;
    }
    scrollToSlide(0);
    if (bed.current) bed.current.currentTime = 0;
  }

  return (
    <div className="group/carousel" role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="relative">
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
                {/*
                  Every poster is fetched up front and painted under the clip, so a
                  fast swipe lands on the frame rather than on an empty card while
                  the video loads. Next optimises them to AVIF/WebP, so eight of
                  them cost little.
                */}
                {item.kind === "video" && item.poster && (
                  <Image
                    src={item.poster}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                    {...(i === 0 ? { priority: true } : { loading: "eager" as const })}
                  />
                )}
                {item.kind === "video" ? (
                  <video
                    ref={(el) => {
                      videos.current[i] = el;
                    }}
                    className="absolute inset-0 h-full w-full object-cover"
                    src={item.src}
                    muted
                    /* Never loops: the clip has to end for the set to move on,
                       and a replay is driven by hand in handleEnded. */
                    playsInline
                    controls={reduced}
                    onEnded={() => handleEnded(i)}
                    preload={Math.abs(i - index) <= 1 ? "auto" : "metadata"}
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

        {/* Arrows: pointer devices only; touch swipes instead. Dimmed rather than
            hidden, so it is clear there is more than one card. */}
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Previous"
          className="absolute top-1/2 left-3 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-bg/70 text-lg text-ink opacity-70 backdrop-blur-sm transition-opacity group-hover/carousel:opacity-100 focus-visible:opacity-100 disabled:invisible md:flex"
        >
          &#8249;
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={index === last}
          aria-label="Next"
          className="absolute top-1/2 right-3 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-bg/70 text-lg text-ink opacity-70 backdrop-blur-sm transition-opacity group-hover/carousel:opacity-100 focus-visible:opacity-100 disabled:invisible md:flex"
        >
          &#8250;
        </button>
      </div>

      {audio && <audio ref={bed} src={audio.src} loop preload="none" aria-label={audio.label} />}

      {/* Controls sit under the card, clear of the postcard's own white border. */}
      <div className="mt-4 flex items-center justify-center gap-1">
        {items.map((item, i) => (
          <button
            key={item.src ?? i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to ${i + 1} of ${items.length}`}
            aria-current={i === index}
            className="group/dot grid h-6 w-6 place-items-center"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                i === index ? "bg-ink" : "bg-muted/40 group-hover/dot:bg-muted"
              }`}
            />
          </button>
        ))}

        {hasSound && (
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-pressed={!muted}
            className="eyebrow ml-3 rounded-full border border-line px-3 py-1.5 text-muted! transition-colors hover:border-ink hover:text-ink!"
          >
            {muted ? "Sound on" : "Sound off"}
          </button>
        )}
      </div>
    </div>
  );
}
