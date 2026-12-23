import type { Metadata } from "next";
import { MediaFrame } from "@/components/MediaFrame";
import { Reveal } from "@/components/Reveal";
import { InquireBand } from "@/components/InquireBand";
import { getTeam } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Ekta Weddings is the sister brand to Ekta, a South Asian bridal and festive clothing label.",
};

export default async function AboutPage() {
  const team = await getTeam();

  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 md:grid-cols-[1.2fr_1fr] md:gap-24 md:px-10 md:pt-24">
        <h1 className="font-serif text-5xl leading-[1.05] font-light md:text-7xl">
          One creative eye, from outfit to image.
        </h1>
        <div className="space-y-6 text-lg leading-relaxed text-muted md:pt-6">
          <p>
            Ekta Weddings is the sister brand to Ekta, a South Asian bridal and festive clothing label. Years of making
            and draping these clothes taught us how they move, and what they need to look right all day.
          </p>
          <p>
            That&apos;s where our work begins. From there it grows into the outfits you choose, the rooms you celebrate
            in and the images you keep.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <h2 className="font-serif text-4xl md:text-5xl">Who you&apos;ll work with</h2>
        <div className="mt-12 grid gap-x-16 gap-y-16 sm:grid-cols-2">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 120}>
              <MediaFrame media={m.photo} sizes="(min-width: 640px) 50vw, 100vw" />
              <h3 className="mt-6 font-serif text-3xl">{m.name}</h3>
              <p className="eyebrow mt-2">{m.role}</p>
              <p className="mt-4 leading-relaxed text-muted">{m.bio}</p>
              {m.instagram && (
                <a
                  href={`https://www.instagram.com/${m.instagram}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block text-sm underline underline-offset-4"
                >
                  @{m.instagram}
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <InquireBand />
    </>
  );
}
