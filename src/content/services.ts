import type { Service } from "./types";

/*
  On-Site Styling can be booked on its own; the other two Ekta Weddings
  services are add-ons to it. Every Ekta Media service stands alone.
*/
export const services: Service[] = [
  {
    key: "on-site-styling",
    brand: "weddings",
    name: "On-Site Styling",
    summary:
      "We're with you on the day so every look sits the way it should, in person and in every frame. It includes all draping and styling for the bride, and finishing help for the groom.",
    details: [
      { label: "Before you dress", text: "Every bride and groom look is steamed and laid out, ready to wear." },
      {
        label: "Getting ready",
        text: "Saree, lehenga and dupatta draping and jewelry for the bride. Dupatta, safa and jewelry for the groom.",
      },
      {
        label: "During portraits",
        text: "We work with your photo and video team, adjusting outfit, drape and jewelry between shots.",
      },
    ],
    cta: "Inquire about On-Site Styling",
    image: { kind: "image", alt: "On-site styling during portraits", aspect: "portrait" },
  },
  {
    key: "outfit-styling",
    brand: "weddings",
    name: "Outfit Styling & Sourcing",
    summary:
      "We help the bride and groom choose and source what they'll wear, then bring the whole look together across every event.",
    note: "Outfits, jewelry, and direction for hair and makeup looks.",
    cta: "Add outfit styling",
    addOn: true,
    image: { kind: "image", alt: "Outfit styling and sourcing", aspect: "portrait" },
  },
  {
    key: "event-design",
    brand: "weddings",
    name: "Event Design",
    summary:
      "We set the theme and moodboard for each event, then carry it through the decor, so your outfits belong in the room.",
    note: "Theme, moodboards, decor, florals and stationery.",
    cta: "Add event design",
    addOn: true,
    image: { kind: "image", alt: "Event design", aspect: "portrait" },
  },
  {
    key: "wedding-campaign",
    brand: "media",
    name: "The Wedding Campaign",
    summary:
      "Different from your photographer, different from your videographer. We work with you both to build the concept before the wedding, then direct and shoot it on the day.",
    details: [
      { text: "Creative direction before and on the day" },
      { text: "Six finished posts, one of them a postcard-style carousel" },
      { text: "A gallery of edited clips" },
      { text: "Posts start arriving two months after the wedding" },
    ],
    cta: "Inquire about the Campaign",
    image: { kind: "image", alt: "The Wedding Campaign", aspect: "portrait" },
    /* The postcard carousel, self-hosted so it autoplays and swipes on our own terms. */
    audio: {
      src: "/media/wedding-campaign/postcards.mp3",
      label: "Why Do Fools Fall in Love - Frankie Lymon & The Teenagers",
      source: "https://archive.org/details/78_why-do-fools-fall-in-love_frankie-lymon-the-teenagers-lymon-goldner_gbia0271475a",
    },
    gallery: [
      {
        kind: "video",
        src: "/media/wedding-campaign/postcard-1.mp4",
        poster: "/media/wedding-campaign/postcard-1.jpg",
        alt: "The couple holding hands on a lawn, the bride in a pastel lehenga",
        source: "https://www.instagram.com/p/DeIM17WkUct/",
        aspect: "widescreen",
      },
      {
        kind: "video",
        src: "/media/wedding-campaign/postcard-2.mp4",
        poster: "/media/wedding-campaign/postcard-2.jpg",
        alt: "Sunrise over the lake",
        source: "https://www.instagram.com/p/DeIM17WkUct/",
        aspect: "widescreen",
      },
      {
        kind: "video",
        src: "/media/wedding-campaign/postcard-3.mp4",
        poster: "/media/wedding-campaign/postcard-3.jpg",
        alt: "The couple in ivory and gold, close together",
        source: "https://www.instagram.com/p/DeIM17WkUct/",
        aspect: "widescreen",
      },
      {
        kind: "video",
        src: "/media/wedding-campaign/postcard-4.mp4",
        poster: "/media/wedding-campaign/postcard-4.jpg",
        alt: "The bride getting ready with family",
        source: "https://www.instagram.com/p/DeIM17WkUct/",
        aspect: "widescreen",
      },
      {
        kind: "video",
        src: "/media/wedding-campaign/postcard-5.mp4",
        poster: "/media/wedding-campaign/postcard-5.jpg",
        alt: "The bride finishing her makeup in full jewelry",
        source: "https://www.instagram.com/p/DeIM17WkUct/",
        aspect: "widescreen",
      },
      {
        kind: "video",
        src: "/media/wedding-campaign/postcard-6.mp4",
        poster: "/media/wedding-campaign/postcard-6.jpg",
        alt: "The bride reaching up to the groom at the water's edge",
        source: "https://www.instagram.com/p/DeIM17WkUct/",
        aspect: "widescreen",
      },
      {
        kind: "video",
        src: "/media/wedding-campaign/postcard-7.mp4",
        poster: "/media/wedding-campaign/postcard-7.jpg",
        alt: "The couple on a dock above the lake at golden hour",
        source: "https://www.instagram.com/p/DeIM17WkUct/",
        aspect: "widescreen",
      },
      {
        kind: "video",
        src: "/media/wedding-campaign/postcard-8.mp4",
        poster: "/media/wedding-campaign/postcard-8.jpg",
        alt: "The couple walking the lawn above the lake at sunset",
        source: "https://www.instagram.com/p/DeIM17WkUct/",
        aspect: "widescreen",
      },
    ],
  },
  {
    key: "engagement-shoot",
    brand: "media",
    name: "Engagement Shoot",
    summary: "Time together in front of the camera before the wedding begins.",
    details: [{ text: "A 2.5-hour shoot" }, { text: "Both photo and video" }],
    cta: "Inquire about a shoot",
    image: { kind: "image", alt: "Engagement shoot", aspect: "portrait" },
  },
  {
    key: "content-creation",
    brand: "media",
    name: "Content Creation",
    summary: "Your wedding on iPhone, shared as it happens.",
    details: [
      { text: "Live story posting" },
      { text: "Edited Reels and TikToks of your outfits for each event" },
      { text: "Three trends of your choice" },
      { text: "Every video in one shared folder" },
    ],
    cta: "Inquire about content",
    image: { kind: "image", alt: "Content creation", aspect: "portrait" },
  },
];

export const weddingServices = services.filter((s) => s.brand === "weddings");
export const mediaServices = services.filter((s) => s.brand === "media");

export const serviceName = (key: string) => services.find((s) => s.key === key)?.name ?? key;
