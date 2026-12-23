"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

/* Always-reachable way to get in touch on phones. Hidden on the inquiry page itself. */
export function MobileCta() {
  const pathname = usePathname();
  if (pathname.startsWith("/inquire")) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-line bg-bg/95 px-5 py-3 backdrop-blur-md md:hidden">
      <Link
        href="/inquire"
        className="eyebrow flex-1 rounded-full bg-ink py-3.5 text-center text-bg! transition-opacity active:opacity-85"
      >
        Inquire
      </Link>
      <a
        href={site.instagram.url}
        target="_blank"
        rel="noreferrer"
        className="eyebrow rounded-full border border-ink px-5 py-3.5 text-ink!"
      >
        Instagram
      </a>
    </div>
  );
}
