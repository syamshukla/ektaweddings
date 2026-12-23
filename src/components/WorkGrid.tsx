"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import type { Coverage, Story } from "@/content/types";
import { COVERAGE, EVENT_TYPES } from "@/content/types";
import { StoryCard } from "./StoryCard";

function Chip({
  active,
  count,
  onClick,
  children,
}: {
  active: boolean;
  count: number;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
        active ? "border-ink bg-ink text-bg" : "border-line text-muted hover:border-ink hover:text-ink"
      }`}
    >
      {children} <span className={active ? "opacity-70" : "opacity-60"}>{count}</span>
    </button>
  );
}

/* Filters live in the URL (pushed, so Back undoes a filter) and can be shared. */
export function WorkGrid({ stories }: { stories: Story[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const coverageParam = params.get("coverage");
  const eventParam = params.get("event");
  const coverage = (Object.keys(COVERAGE) as Coverage[]).find((k) => k === coverageParam);
  const event = EVENT_TYPES.find((e) => e === eventParam);

  const setParam = (key: string, value: string | undefined) => {
    const next = new URLSearchParams(params.toString());
    if (value && next.get(key) !== value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const shown = useMemo(
    () =>
      stories.filter(
        (s) => (!coverage || s.coverage === coverage) && (!event || s.events.includes(event)),
      ),
    [stories, coverage, event],
  );

  // Counts reflect the other active filter, so a chip never leads to an empty grid.
  const coverageRow = (Object.keys(COVERAGE) as Coverage[])
    .map((k) => ({
      key: k,
      label: COVERAGE[k],
      count: stories.filter((s) => s.coverage === k && (!event || s.events.includes(event))).length,
      active: coverage === k,
      onClick: () => setParam("coverage", k),
    }))
    .filter((c) => c.count > 0 || c.active);

  const eventRow = EVENT_TYPES.map((e) => ({
    key: e,
    label: e,
    count: stories.filter((s) => s.events.includes(e) && (!coverage || s.coverage === coverage)).length,
    active: event === e,
    onClick: () => setParam("event", e),
  })).filter((c) => c.count > 0 || c.active);

  const anyActive = Boolean(coverage || event);

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
      <div className="flex flex-col gap-5 border-y border-line py-8">
        {[
          { label: "Coverage", items: coverageRow },
          { label: "Event", items: eventRow },
        ].map((row) => (
          <div key={row.label} className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
            <p className="eyebrow w-24 shrink-0">{row.label}</p>
            <div className="flex flex-wrap gap-2">
              {row.items.map((it) => (
                <Chip key={it.key} active={it.active} count={it.count} onClick={it.onClick}>
                  {it.label}
                </Chip>
              ))}
            </div>
          </div>
        ))}
        <div className="flex items-center justify-between text-sm text-muted">
          <span aria-live="polite">
            {shown.length} {shown.length === 1 ? "story" : "stories"}
          </span>
          {anyActive && (
            <button
              type="button"
              onClick={() => router.push(pathname, { scroll: false })}
              className="underline underline-offset-4 hover:text-ink"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {shown.length ? (
        <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s, i) => (
            <StoryCard key={s.slug} story={s} priority={i < 3} />
          ))}
        </div>
      ) : (
        <p className="mt-20 text-center text-muted">No stories match these filters.</p>
      )}
    </section>
  );
}
