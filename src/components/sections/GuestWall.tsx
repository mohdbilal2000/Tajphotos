import Image from "next/image";
import Link from "next/link";
import { guestPhotos, type GuestPhoto } from "@/content/guest-photos";
import { cn } from "@/lib/utils";

/**
 * A scrapbook of real mornings: two slow rows of slightly tilted prints drifting in opposite
 * directions. Pure CSS motion (paused for reduced-motion users); the second copy of each row is
 * hidden from assistive tech so the photos are only announced once.
 */
function Row({ photos, reverse }: { photos: GuestPhoto[]; reverse?: boolean }) {
  const tilt = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];
  const strip = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-5 pr-5">
      {photos.map((p, i) => (
        <li key={p.id + hidden} className={cn("relative shrink-0 rounded-[1.75rem] bg-white p-2 shadow-lift transition-transform duration-500 hover:rotate-0 hover:scale-[1.03]", tilt[i % 4], i % 3 === 0 ? "w-56" : "w-48")}>
          <div className={cn("relative overflow-hidden rounded-[1.25rem] bg-surface-2", i % 2 ? "aspect-[3/4]" : "aspect-[4/5]")}>
            <Image src={p.src} alt={hidden ? "" : p.alt} fill sizes="240px" className="object-cover" />
          </div>
          <Link href="/tours/taj-mahal-photoshoot" aria-label={hidden ? undefined : `Book a photoshoot: ${p.alt}`} tabIndex={hidden ? -1 : undefined} className="absolute inset-0 rounded-[1.75rem]" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="flex overflow-hidden py-4">
      <div className={cn("flex w-max motion-reduce:animate-none", reverse ? "animate-[marquee_70s_linear_infinite_reverse]" : "animate-[marquee_60s_linear_infinite]")}>
        {strip(false)}
        {strip(true)}
      </div>
    </div>
  );
}

export function GuestWall() {
  const a = guestPhotos.filter((_, i) => i % 2 === 0);
  const b = guestPhotos.filter((_, i) => i % 2 === 1);
  return (
    <div className="-mx-5 sm:-mx-8 lg:-mx-12">
      <Row photos={a} />
      <Row photos={b} reverse />
    </div>
  );
}
