export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading</span>
      <div className="h-12 w-64 animate-pulse bg-[var(--placeholder-a)]" />
      <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i}>
            <div className="aspect-[4/5] animate-pulse bg-[var(--placeholder-a)]" />
            <div className="mt-5 h-6 w-2/3 animate-pulse bg-[var(--placeholder-a)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
