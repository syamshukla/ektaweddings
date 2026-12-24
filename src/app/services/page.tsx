import type { Metadata } from "next";
import Link from "next/link";
import { ServiceVisual } from "@/components/ServiceVisual";
import { Reveal } from "@/components/Reveal";
import { ServiceDetails } from "@/components/ServiceDetails";
import { InquireBand } from "@/components/InquireBand";
import { weddingServices } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "On-Site Styling for South Asian weddings, with outfit styling and sourcing and event design as add-ons.",
};

export default function ServicesPage() {
  const [lead, ...addOns] = weddingServices;

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-16 md:px-10 md:pt-24">
        <h1 className="font-serif text-5xl leading-[1.05] font-light md:text-7xl">Services</h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
          Everything starts with On-Site Styling. Add outfit sourcing or event design when you want us involved earlier.
        </p>
      </section>

      {/* On-Site Styling */}
      <section id={lead.key} className="mx-auto max-w-7xl scroll-mt-28 px-5 py-20 md:px-10 md:py-28">
        <Reveal className="grid items-start gap-12 md:grid-cols-2 md:gap-20">
          <ServiceVisual service={lead} sizes="(min-width: 768px) 50vw, 100vw" />
          <div>
            <h2 className="font-serif text-4xl md:text-5xl">{lead.name}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{lead.summary}</p>
            <ServiceDetails service={lead} />
          </div>
        </Reveal>
      </section>

      {/* Add-ons */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <h2 className="font-serif text-4xl md:text-5xl">Add to your styling</h2>
          <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-16">
            {addOns.map((s, i) => (
              <Reveal key={s.key} delay={i * 120}>
                <div id={s.key} className="scroll-mt-28">
                  <ServiceVisual service={s} sizes="(min-width: 768px) 50vw, 100vw" />
                  <h3 className="mt-8 font-serif text-3xl md:text-4xl">{s.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{s.summary}</p>
                  <ServiceDetails service={s} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-link to Ekta Media */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">Want us to capture it too?</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              Ekta Media is our photo and video side, directed with the same eye.
            </p>
          </div>
          <Link
            href="/media"
            className="eyebrow shrink-0 rounded-full border border-ink px-6 py-3 text-ink! transition-colors hover:bg-ink hover:text-bg!"
          >
            See Ekta Media
          </Link>
        </Reveal>
      </section>

      <InquireBand />
    </>
  );
}
