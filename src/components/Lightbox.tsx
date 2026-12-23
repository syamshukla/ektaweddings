"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { useCallback, useEffect, type RefObject } from "react";
import type { Media } from "@/content/types";

/*
  Full-screen viewer for a story gallery.
  Radix handles focus trapping, Escape and scroll locking; arrows move between items.
*/
export function Lightbox({
  items,
  index,
  onIndexChange,
  onClose,
  focusOnClose,
}: {
  items: Media[];
  index: number | null;
  onIndexChange: (i: number) => void;
  onClose: () => void;
  /** Element to focus when the viewer closes (the thumbnail that opened it). */
  focusOnClose?: RefObject<HTMLElement | null>;
}) {
  const open = index !== null;
  const current = open ? items[index] : undefined;

  const step = useCallback(
    (delta: number) => {
      if (index === null) return;
      onIndexChange((index + delta + items.length) % items.length);
    },
    [index, items.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/92" />
        <Dialog.Content
          className="fixed inset-0 z-50 flex flex-col focus:outline-none"
          aria-label="Gallery viewer"
          onCloseAutoFocus={(e) => {
            const el = focusOnClose?.current;
            if (!el) return;
            e.preventDefault();
            el.focus();
          }}
        >
          <Dialog.Title className="sr-only">Gallery</Dialog.Title>
          <Dialog.Description className="sr-only">
            Use the left and right arrow keys to move between photos, and Escape to close.
          </Dialog.Description>

          <div className="flex items-center justify-between px-5 py-4 text-[#f4ede2] md:px-8">
            <span className="eyebrow text-[#f4ede2]/70!">
              {(index ?? 0) + 1} / {items.length}
            </span>
            <Dialog.Close className="eyebrow rounded-full border border-[#f4ede2]/40 px-4 py-2 text-[#f4ede2]! transition-colors hover:bg-[#f4ede2] hover:text-[#111]!">
              Close
            </Dialog.Close>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-6">
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous"
                className="absolute left-2 z-10 p-4 font-serif text-3xl text-[#f4ede2]/70 transition-colors hover:text-[#f4ede2] md:left-6"
              >
                ←
              </button>
            )}

            {current && (
              <figure className="flex h-full max-h-full w-full flex-col items-center justify-center">
                <div className="relative h-full max-h-[80svh] w-full max-w-6xl">
                  {current.kind === "video" && current.src ? (
                    <video
                      className="h-full w-full object-contain"
                      src={current.src}
                      poster={current.poster}
                      controls
                      autoPlay
                      playsInline
                      aria-label={current.alt}
                    />
                  ) : current.src ? (
                    <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
                  ) : (
                    <div
                      className="h-full w-full"
                      role="img"
                      aria-label={`${current.alt} (placeholder)`}
                      style={{ backgroundImage: "linear-gradient(135deg, #2a2521, #3f382f)" }}
                    />
                  )}
                </div>
                {current.caption && (
                  <figcaption className="eyebrow mt-4 text-[#f4ede2]/70!">{current.caption}</figcaption>
                )}
              </figure>
            )}

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next"
                className="absolute right-2 z-10 p-4 font-serif text-3xl text-[#f4ede2]/70 transition-colors hover:text-[#f4ede2] md:right-6"
              >
                →
              </button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
