import { WhatsappIcon } from "@/components/ui/BrandIcons";
import Image from "next/image";
import Link from "next/link";
import {ArrowRight} from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { defaultWhatsappMessage } from "@/config/site";
import { getImage } from "@/content/images";

/**
 * The last thing on every page: one question, two ways to answer it, and three real photos from our
 * own sessions. The reassurance line repeats terms already stated on the tour pages.
 */
export function BookingBand() {
  const shots = (["taj-photoshoot-couple-1", "taj-photoshoot-arch-1", "taj-photoshoot-lehenga-1"] as const).map((id) => getImage(id));
  return (
    <div className="overflow-hidden bg-ink text-white">
      <div className="container-site grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="max-w-[14ch] font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] tracking-tight">Tell us when you land. We&apos;ll plan the rest.</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">A real person in Agra replies on WhatsApp, usually in about 15 minutes. Free cancellation up to 48 hours before most tours, and the balance is paid on arrival.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <WhatsAppLink message={defaultWhatsappMessage} event="whatsapp_click_band" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-4 text-[0.9375rem] font-semibold text-ink transition hover:-translate-y-0.5 active:scale-95">
              <WhatsappIcon className="size-5" /> Ask on WhatsApp
            </WhatsAppLink>
            <Link href="/plan-my-trip" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[0.9375rem] font-semibold text-ink transition hover:-translate-y-0.5 active:scale-95">
              Plan my trip <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
        <div aria-hidden className="relative mx-auto hidden h-[26rem] w-full max-w-md sm:block">
          {shots.map((img, i) => (
            <div key={img.alt} className={["absolute left-0 top-8 w-[52%] -rotate-6", "absolute right-2 top-0 w-[50%] rotate-3", "absolute bottom-0 left-[26%] w-[48%] -rotate-1"][i] + " overflow-hidden rounded-[1.5rem] border-[6px] border-white shadow-lift"}>
              <div className="relative aspect-[4/5]"><Image src={img.src} alt="" fill sizes="240px" className="object-cover" /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
