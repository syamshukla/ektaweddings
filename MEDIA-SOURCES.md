# Media sources

Where every file in `public/media/` came from, so nothing gets swapped out blind.
Each asset also carries a `source` URL next to it in `src/content/`, which is the
first place to look. This file is the longer version.

---

## `public/media/wedding-campaign/`

Used by **The Wedding Campaign** on `/media`, defined in [`src/content/services.ts`](src/content/services.ts).

### `postcard-1.mp4` … `postcard-8.mp4` (+ matching `.jpg` posters)

| | |
|---|---|
| Source | <https://www.instagram.com/p/DeIM17WkUct/> |
| Shortcode | `DeIM17WkUct` |
| Account | `@ektaweddings`, collab post with `@nandinpadheriya` |
| Posted | 5 October 2026 |
| Pulled | 24 December 2026 |
| What | The eight carousel items, in post order |
| Format | 720 × 405 (16:9), 3–5 s each, 33 s total, **no audio track** |
| Rights | Ekta Weddings' own post. Credited on the post — Photo + Video: `@theblemishedtales`, Draping + Content Creation: `@ektaweddings` |

These are Instagram's own re-encodes, capped at 1280px and recompressed. **If the
original exports from `@theblemishedtales` ever turn up, use those instead** — they
will be sharper and may carry audio.

The clips are genuinely silent. Instagram's post data reports `has_audio: false` on
all eight and the DASH manifests list no audio representation, because the song on
the post is an Instagram music sticker layered on at playback rather than part of
the uploaded media. There is nothing to extract from the post.

To re-pull, the public embed endpoint is `https://www.instagram.com/p/DeIM17WkUct/embed/`
and the media URLs sit in the JSON blob inside that page. The CDN URLs are signed
and expire, so they have to be read fresh each time.

### `postcards.mp3`

| | |
|---|---|
| Source | <https://archive.org/details/78_why-do-fools-fall-in-love_frankie-lymon-the-teenagers-lymon-goldner_gbia0271475a> |
| Pulled | 24 December 2026 |
| What | "Why Do Fools Fall in Love" — Frankie Lymon & The Teenagers, 1956 |
| Transfer | 78rpm digitisation, Apex pressing, via the Internet Archive's Great 78 Project (`georgeblood` collection) |
| Format | VBR MP3, 48 kHz, 2 min 22 s, 3.8 MB |
| Edit | First 3.504 s removed — 78rpm surface noise before the music starts. Trimmed losslessly at MPEG frame boundaries (146 frames), Xing header repatched. The untrimmed download is in git history. |

**Rights status: not cleared for this site.** Recorded here so it is a deliberate
choice rather than a forgotten one.

- The **recording** is protected in the US until **1 January 2067** — recordings first
  published 1947–1956 get the 95-year term plus 15 years under the Classics Protection
  and Access Act ([17 U.S.C. § 1401](https://www.law.cornell.edu/uscode/text/17/1401)).
- The **composition** was published in 1956 and renewed, so it is protected through **2051**.
- The Internet Archive item carries no licence tag and makes no public-domain claim.
  The Great 78 Project was the subject of *UMG Recordings et al. v. Internet Archive*
  (2023), brought by UMG, Capitol, Sony, Concord and Arista over roughly 4,600
  recordings, settled confidentially in September 2025.
- Using it here needs a master use licence from the label and a sync licence from the
  publisher. Instagram can play it because Meta holds blanket licences; those do not
  extend to this domain.

**To swap it for a cleared track:** drop the new file in this folder and update the
`audio` entry on the `wedding-campaign` service in `src/content/services.ts` — `src`,
`label` and `source`. Nothing else needs touching; the player reads it from there.
Artlist, Musicbed, Epidemic Sound and Soundstripe all cover use on your own website.

---

## Placeholders

Everything else in `src/content/` with no `src` renders a toned placeholder frame.
Still outstanding, per the site brief:

- The home hero — Anand adjusting a drape during portraits
- Outfit Styling & Sourcing, Event Design, Engagement Shoot, Content Creation
- Portraits of Anand and Syam
- Two or three weddings for the Work page, which stays out of the nav and the
  sitemap until then
- A logo file. The site is text-only; there is currently no favicon.
