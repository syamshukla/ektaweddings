import type { Metadata } from "next";
import Link from "next/link";
import { ServiceVisual } from "@/components/ServiceVisual";
import { Reveal } from "@/components/Reveal";
import { ServiceDetails } from "@/components/ServiceDetails";
import { InquireBand } from "@/components/InquireBand";
import { mediaServices } from "@/content/services";

export const metadata: Metadata = {
  title: "Ekta Media",
  description:
    "Ekta Media is the photo and video side of Ekta Weddings: the Wedding Campaign, engagement shoots and content creation.",
};

export default function MediaPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-16 md:px-10 md:pt-24">
        <p className="eyebrow">Ekta Media</p>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] font-light md:text-7xl">
          Your wedding, shot like a campaign.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
          Ekta Media is the photo and video side of Ekta Weddings. Book any of these on their own, or with styling.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="flex flex-col gap-24 md:gap-32">
          {mediaServices.map((s, i) => (
            <Reveal key={s.key}>
              {/*
                Stacked, this reads heading, summary, visual, then details. Side by
                side, the text block becomes one column again and the two alternate.
              */}
              <div id={s.key} className="grid scroll-mt-28 items-start md:grid-cols-2 md:items-center md:gap-20">
                <div
                  className={`order-3 mt-8 md:order-none md:row-start-1 md:mt-0 ${i % 2 ? "md:col-start-2" : "md:col-start-1"}`}
                >
                  <ServiceVisual service={s} sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
                <div
                  className={`contents md:block md:row-start-1 ${i % 2 ? "md:col-start-1" : "md:col-start-2"}`}
                >
                  <h2 className="order-1 font-serif text-4xl md:text-5xl">{s.name}</h2>
                  <p className="order-2 mt-5 text-lg leading-relaxed text-muted">{s.summary}</p>
                  <div className="order-4">
                    <ServiceDetails service={s} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-24 md:flex-row md:items-end md:px-10 md:py-28">
          <div>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">Want every outfit right in every shot?</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              Add On-Site Styling and we&apos;ll be there to adjust the drape while the camera rolls.
            </p>
          </div>
          <Link
            href="/services#on-site-styling"
            className="eyebrow shrink-0 rounded-full border border-ink px-6 py-3 text-ink! transition-colors hover:bg-ink hover:text-bg!"
          >
            See On-Site Styling
          </Link>
        </Reveal>
      </section>

      <InquireBand />
    </>
  );
}
