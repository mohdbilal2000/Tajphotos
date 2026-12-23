import Link from "next/link";
import Image from "next/image";
import type { Guide } from "@/content/types";
import { getImage } from "@/content/images";
import { formatDate, cn, withoutBlur } from "@/lib/utils";

/**
 * A guide in a list. On phones it is a compact row (square thumbnail, title, one line) so a list of
 * guides can be scanned; from `sm` up it is a full photo card. `feature` keeps the photo card everywhere.
 */
export function ArticleCard({ guide, className, blur = true, feature = false }: { guide: Guide; className?: string; blur?: boolean; feature?: boolean }) {
  const img = getImage(guide.heroImage);
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className={cn("reveal group flex bg-surface p-2.5 transition-transform duration-500 hover:-translate-y-1 active:scale-[0.98] sm:flex-col sm:items-stretch sm:gap-0 sm:rounded-[2rem] sm:pb-5", feature ? "flex-col rounded-[2rem] pb-5" : "items-center gap-3.5 rounded-[1.5rem]", className)}
    >
      <div className={cn("relative shrink-0 overflow-hidden bg-surface-2 sm:aspect-[4/3] sm:h-auto sm:w-full sm:rounded-[1.5rem]", feature ? "aspect-[4/3] w-full rounded-[1.5rem]" : "size-[6.5rem] rounded-[1.125rem]")}>
        <Image src={blur ? img.src : withoutBlur(img.src)} alt={img.alt} placeholder={blur ? "blur" : "empty"} sizes={feature ? "(min-width: 1024px) 30vw, 88vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 160px"} className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      </div>
      <div className={cn("flex min-w-0 flex-1 flex-col sm:px-2.5 sm:pt-4", feature ? "px-2.5 pt-4" : "pr-2")}>
        <h3 className={cn("font-sans font-semibold leading-snug tracking-tight text-ink group-hover:underline group-hover:decoration-ink/30 group-hover:underline-offset-4 sm:text-[1.0625rem]", feature ? "text-xl" : "text-[0.9375rem]")}>{guide.title}</h3>
        <p className={cn("mt-1.5 text-sm leading-relaxed text-muted sm:line-clamp-2", feature ? "line-clamp-2" : "hidden")}>{guide.summary}</p>
        <p className="mt-1.5 text-xs capitalize text-muted sm:mt-2">{guide.category.replace(/-/g, " ")} · {formatDate(guide.dateModified)}</p>
      </div>
    </Link>
  );
}
