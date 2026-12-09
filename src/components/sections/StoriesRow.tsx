import Image from "next/image";
import Link from "next/link";
import { getImage } from "@/content/images";
import { withoutBlur } from "@/lib/utils";

/**
 * An Instagram-style stories strip: one tap from the first screen to the part of the site that
 * matches what a visitor came for. Each ring links to the Discover wall pre-filtered by topic.
 */
const stories = [
  { label: "Taj Mahal", href: "/discover?topic=taj-mahal", image: "taj-mahal-sunrise-1" },
  { label: "Photography", href: "/discover?topic=photography", image: "taj-mahal-detail-1" },
  { label: "Couples", href: "/discover?topic=couples", image: "taj-mahal-couple-1" },
  { label: "Agra", href: "/discover?topic=agra", image: "agra-fort-1" },
  { label: "Delhi", href: "/discover?topic=delhi", image: "delhi-humayun-tomb-1" },
  { label: "Jaipur", href: "/discover?topic=jaipur", image: "jaipur-hawa-mahal-1" },
  { label: "Udaipur", href: "/discover?topic=udaipur", image: "udaipur-lake-pichola-1" },
  { label: "History", href: "/discover?topic=history", image: "delhi-red-fort-1" },
  { label: "Last-minute", href: "/tours/last-minute-golden-triangle-tour", image: "india-private-car-1" },
  { label: "Free tools", href: "/tools", image: "taj-mahal-moonlight-1" },
] as const;

export function StoriesRow() {
  return (
    <nav aria-label="Browse by interest" className="border-b border-border bg-bg">
      <ul className="container-site scrollbar-none flex gap-4 overflow-x-auto py-4 sm:gap-6 sm:py-5">
        {stories.map((s) => {
          const img = getImage(s.image);
          return (
            <li key={s.label} className="shrink-0">
              <Link href={s.href as "/discover"} className="group flex w-[4.5rem] flex-col items-center gap-1.5 sm:w-20">
                <span className="rounded-full bg-gradient-to-tr from-highlight via-accent to-primary p-[2.5px] transition group-active:scale-95">
                  <span className="block rounded-full bg-bg p-[2px]">
                    <span className="relative block size-[3.75rem] overflow-hidden rounded-full sm:size-[4.25rem]">
                      <Image src={withoutBlur(img.src)} alt="" fill sizes="72px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    </span>
                  </span>
                </span>
                <span className="max-w-full truncate text-[0.6875rem] font-semibold text-ink sm:text-xs">{s.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
