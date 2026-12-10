import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { ArrowRight } from "lucide-react";

/** A full-bleed photograph with the headline set big on the picture. One statement, one action. */
export function Hero({
  image,
  alt,
  title,
  subtitle,
  primaryHref = "/tours",
  primaryLabel = "See the tours",
}: {
  image: StaticImageData;
  alt: string;
  title: string;
  subtitle: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[70svh] flex-col justify-end overflow-hidden bg-ink text-white">
      <Image src={image} alt={alt} preload fetchPriority="high" sizes="100vw" className="absolute inset-0 -z-20 size-full object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10" />
      <div className="container-site relative pb-12 pt-32 sm:pb-16">
        <h1 className="max-w-[16ch] font-display text-[clamp(2.75rem,8vw,6.5rem)] font-normal leading-[0.92] tracking-tight text-shadow-hero">{title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{subtitle}</p>
        <Link href={primaryHref as "/tours"} className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[0.9375rem] font-semibold text-ink transition hover:-translate-y-0.5 active:scale-95">
          {primaryLabel} <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
