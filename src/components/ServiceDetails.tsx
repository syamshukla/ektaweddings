import Link from "next/link";
import type { Service } from "@/content/types";

/* Bullets, the one-line note, and the call to action that preselects this service on the form. */
export function ServiceDetails({ service }: { service: Service }) {
  return (
    <>
      {service.details?.length ? (
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {service.details.map((d) => (
            <li key={d.text} className="py-4 leading-relaxed">
              {d.label ? (
                <>
                  <span className="eyebrow block">{d.label}</span>
                  <span className="mt-1 block text-muted">{d.text}</span>
                </>
              ) : (
                <span className="text-muted">{d.text}</span>
              )}
            </li>
          ))}
        </ul>
      ) : null}

      {service.note && <p className="mt-6 text-muted">{service.note}</p>}

      <Link
        href={`/inquire?service=${service.key}`}
        className="eyebrow mt-8 inline-block rounded-full bg-ink px-6 py-3 text-bg! transition-opacity hover:opacity-85"
      >
        {service.cta}
      </Link>
    </>
  );
}
