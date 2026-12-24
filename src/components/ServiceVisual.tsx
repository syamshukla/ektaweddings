import { MediaCarousel } from "./MediaCarousel";
import { MediaFrame } from "./MediaFrame";
import type { Service } from "@/content/types";

/* A service shows its swipeable set when it has one, otherwise a single frame. */
export function ServiceVisual({ service, sizes }: { service: Service; sizes?: string }) {
  if (service.gallery?.length) {
    return <MediaCarousel items={service.gallery} label={service.name} />;
  }
  return <MediaFrame media={service.image} sizes={sizes} />;
}
