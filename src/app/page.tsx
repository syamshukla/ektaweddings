import Link from "next/link";
import { MediaFrame } from "@/components/MediaFrame";
import { Reveal } from "@/components/Reveal";
import { InquireBand } from "@/components/InquireBand";
import { site } from "@/content/site";
import { mediaServices, weddingServices } from "@/content/services";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section
        data-treatment="cinematic"
        className="relative h-[calc(100svh-4rem)] min-h-[560px] md:h-[calc(100svh-5rem)]"
      >
        <MediaFrame media={site.heroImage} fill priority className="absolute! inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-14 text-[#f4ede2] md:px-10 md:pb-20">
          <h1 className="max-w-4xl font-serif text-5xl leading-[1.04] font-light sm:text-6xl md:text-7xl">
            Styled from the first pleat to the last portrait.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#f4ede2]/85">
            Creative direction and styling for South Asian weddings. What you wear, how it feels, and how it&apos;s
            remembered.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href="/services"
              className="eyebrow rounded-full bg-[#f4ede2] px-6 py-3 text-[#1b1816]! transition-opacity hover:opacity-85"
            >
              See the services
            </Link>
            <Link
              href="/inquire"
              className="eyebrow rounded-full border border-[#f4ede2]/60 px-6 py-3 text-[#f4ede2]! transition-colors hover:bg-[#f4ede2] hover:text-[#1b1816]!"
            >
              Inquire
            </Link>
          </div>
        </div>
      </section>

      {/* We stay for the portraits */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <Reveal className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-24">
          <h2 className="font-serif text-4xl leading-tight font-light md:text-6xl">We stay for the portraits.</h2>
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            <p>
              A drape settles. A dupatta slips. A necklace turns. Most of it happens after everyone who dressed you has
              left the room.
            </p>
            <p>
              With On-Site Styling, we stay beside your photo and video team and adjust your outfit, drape and jewelry
              between shots.
            </p>
            <Link href="/services" className="eyebrow inline-block border-b border-ink pb-1 text-ink!">
              How On-Site Styling works
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Two halves, side by side */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 md:grid-cols-2 md:gap-20 md:px-10 md:py-32">
          {[
            {
              title: "Ekta Weddings",
              text: "Styling and creative direction for the two of you and the world around you.",
              items: weddingServices.map((s) => s.name),
              href: "/services",
              cta: "Explore services",
            },
            {
              title: "Ekta Media",
              text: "Photo and video, creatively directed. Book it with styling or on its own.",
              items: mediaServices.map((s) => s.name),
              href: "/media",
              cta: "Explore Ekta Media",
            },
          ].map((col, i) => (
            <Reveal key={col.title} delay={i * 120}>
              <h2 className="font-serif text-4xl md:text-5xl">{col.title}</h2>
              <p className="mt-4 max-w-md leading-relaxed text-muted">{col.text}</p>
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {col.items.map((item) => (
                  <li key={item} className="py-4 font-serif text-2xl">
                    {item}
                  </li>
                ))}
              </ul>
              <Link href={col.href} className="eyebrow mt-8 inline-block border-b border-ink pb-1 text-ink!">
                {col.cta}
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <InquireBand />
    </>
  );
}
