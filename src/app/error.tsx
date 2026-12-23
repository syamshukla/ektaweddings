"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-5 py-40 text-center">
      <h1 className="font-serif text-5xl md:text-6xl">Something went wrong.</h1>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
        <button type="button" onClick={reset} className="eyebrow rounded-full bg-ink px-8 py-4 text-bg! transition-opacity hover:opacity-85">
          Try again
        </button>
        <Link href="/" className="eyebrow border-b border-ink pb-1 text-ink!">Home</Link>
      </div>
    </section>
  );
}
