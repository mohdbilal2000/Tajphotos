import { getImage } from "@/content/images";
import { stories } from "@/content/stories";
import { withoutBlur } from "@/lib/utils";
import { StoriesClient, type StoryView } from "./StoriesClient";

/** Server wrapper: resolves image ids to files so the client viewer only handles plain props. */
export function StoriesRow() {
  const data: StoryView[] = stories.map((s) => ({
    key: s.key,
    label: s.label,
    cover: withoutBlur(getImage(s.cover).src),
    slides: s.slides.map((sl) => {
      const img = getImage(sl.image);
      return { image: withoutBlur(img.src), alt: img.alt, text: sl.text, cta: sl.cta };
    }),
  }));
  return <StoriesClient stories={data} />;
}
