import type { ReactNode } from "react";
import Image from "next/image";
import { getImage } from "@/content/images";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/utils";

/** Covers for pages that don't name their own photo: picked from the page path so each page keeps the same one. */
const COVERS = ["taj-mahal-sunrise-2", "agra-fort-1", "jaipur-hawa-mahal-1", "udaipur-lake-pichola-1", "delhi-humayun-tomb-1", "taj-mahal-mist-1", "jaipur-amber-fort-1", "agra-itimad-1"];
const pickCover = (key: string) => COVERS[[...key].reduce((n, c) => n + c.charCodeAt(0), 0) % COVERS.length];

/**
 * The opener for every page that isn't the homepage: a photo banner with breadcrumbs, a big display
 * headline and a standfirst, so every section starts on a place. `image` picks the photo; without
 * one a cover is chosen from the page path.
 */
export function PageHeader({
  crumbs,
  title,
  text,
  children,
  className,
  image,
}: {
  crumbs: Crumb[];
  /** Kept so existing pages still compile; the small label above the title is no longer shown. */
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  /** Anything that belongs under the standfirst: a search form, a count, a set of links. */
  children?: ReactNode;
  className?: string;
  image?: string;
}) {
  const img = getImage(image ?? pickCover(crumbs.map((c) => c.path).join("/")));
  return (
    <header className={cn("relative isolate overflow-hidden bg-ink text-white", className)}>
      <Image src={img.src} alt={img.alt} preload fetchPriority="high" placeholder="blur" sizes="(max-width: 640px) 150vw, 100vw" className="absolute inset-0 -z-20 size-full object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 from-5% via-ink/60 via-50% to-ink/20" />
      <div className="container-site flex min-h-[46svh] flex-col pb-12 pt-8 sm:pb-16 lg:min-h-[min(54svh,32rem)]">
        <Breadcrumbs items={crumbs} light />
        <div className="mt-auto pt-16">
          <h1 className="text-shadow-hero max-w-[18ch] font-display text-[clamp(2.5rem,6.5vw,5.25rem)] leading-[0.98] tracking-tight">{title}</h1>
          {text && <p className="text-shadow-hero mt-5 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">{text}</p>}
          {children}
        </div>
      </div>
    </header>
  );
}
