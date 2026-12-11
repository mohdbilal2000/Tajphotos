import Link from "next/link";
import Image from "next/image";
import type { Guide } from "@/content/types";
import { getImage } from "@/content/images";
import { formatDate, cn, withoutBlur } from "@/lib/utils";

export function ArticleCard({ guide, className, blur = true }: { guide: Guide; className?: string; blur?: boolean }) {
  const img = getImage(guide.heroImage);
  return (
    <Link href={`/guides/${guide.slug}`} className={cn("reveal group flex flex-col rounded-[2rem] bg-surface p-2.5 pb-5 transition-transform duration-500 hover:-translate-y-1 active:scale-[0.98]", className)}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-surface-2">
        <Image src={blur ? img.src : withoutBlur(img.src)} alt={img.alt} placeholder={blur ? "blur" : "empty"} sizes="(min-width: 1024px) 30vw, 88vw" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      </div>
      <div className="flex flex-1 flex-col px-2.5 pt-4">
        <h3 className="font-sans text-[1.0625rem] font-semibold leading-snug tracking-tight text-ink group-hover:underline group-hover:decoration-ink/30 group-hover:underline-offset-4">{guide.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{guide.summary}</p>
        <p className="mt-2 text-xs capitalize text-muted">{guide.category.replace(/-/g, " ")} · Updated {formatDate(guide.dateModified)}</p>
      </div>
    </Link>
  );
}
