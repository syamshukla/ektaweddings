import type { TeamMember } from "./types";

/* Put portraits in /public/media/team/ and set photo.src, e.g. "/media/team/anand.jpg". */
export const team: TeamMember[] = [
  {
    name: "Anand",
    role: "Founder and creative director, Ekta Weddings",
    bio: "Leads styling, draping and event design, and creatively directs Ekta Media.",
    photo: { kind: "image", alt: "Portrait of Anand", aspect: "portrait" },
  },
  {
    name: "Syam",
    role: "Partner, Ekta Media",
    bio: "Leads filming for the Wedding Campaign.",
    photo: { kind: "image", alt: "Portrait of Syam", aspect: "portrait" },
  },
];
