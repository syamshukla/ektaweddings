import type { Media } from "./types";

export const site = {
  name: "Ekta Weddings",
  tagline: "Creative direction & styling for South Asian weddings",
  description:
    "Ekta Weddings is creative direction and styling for South Asian weddings, with photo and video by Ekta Media.",
  instagram: {
    handle: "ektaweddings",
    url: "https://www.instagram.com/ektaweddings/",
  },
  /** Leave empty to hide email everywhere and route people to Instagram / the form. */
  email: "",
  /** Used for sitemap + social cards. Set NEXT_PUBLIC_SITE_URL once a domain is live. */
  url: resolveSiteUrl(),

  /** Home page hero. Drop a file in /public/media/ and set src. */
  heroImage: {
    kind: "image",
    alt: "Adjusting a drape during portraits",
    aspect: "wide",
  } as Media,
};

/* Accepts "example.com" or "https://example.com"; empty values fall through to Vercel's URL, then localhost. */
function resolveSiteUrl() {
  const raw = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ].find((v) => v && v.trim());
  if (!raw) return "http://localhost:3000";
  const withProtocol = /^https?:\/\//.test(raw.trim()) ? raw.trim() : `https://${raw.trim()}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return "http://localhost:3000";
  }
}
