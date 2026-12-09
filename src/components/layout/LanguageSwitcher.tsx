"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useCurrency } from "@/context/CurrencyContext";
import type { Currency } from "@/config/site";
import { cn } from "@/lib/utils";

interface Lang { code: string; name: string; currency?: Currency }

/** The ten languages most of our travellers read, written in their own language. */
const TOP: Lang[] = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français", currency: "EUR" },
  { code: "de", name: "Deutsch", currency: "EUR" },
  { code: "es", name: "Español", currency: "EUR" },
  { code: "it", name: "Italiano", currency: "EUR" },
  { code: "pt", name: "Português", currency: "EUR" },
  { code: "ja", name: "日本語" },
  { code: "zh-CN", name: "中文 (简体)" },
  { code: "ru", name: "Русский" },
  { code: "hi", name: "हिन्दी", currency: "INR" },
];

const MORE: Lang[] = [
  { code: "nl", name: "Nederlands", currency: "EUR" },
  { code: "ko", name: "한국어" },
  { code: "ar", name: "العربية" },
  { code: "tr", name: "Türkçe" },
  { code: "pl", name: "Polski" },
  { code: "sv", name: "Svenska" },
  { code: "no", name: "Norsk" },
  { code: "da", name: "Dansk" },
  { code: "fi", name: "Suomi", currency: "EUR" },
  { code: "el", name: "Ελληνικά", currency: "EUR" },
  { code: "iw", name: "עברית" },
  { code: "th", name: "ไทย" },
  { code: "vi", name: "Tiếng Việt" },
  { code: "id", name: "Bahasa Indonesia" },
  { code: "ms", name: "Bahasa Melayu" },
  { code: "cs", name: "Čeština" },
  { code: "hu", name: "Magyar" },
  { code: "ro", name: "Română" },
  { code: "uk", name: "Українська" },
  { code: "bn", name: "বাংলা", currency: "INR" },
  { code: "ta", name: "தமிழ்", currency: "INR" },
  { code: "te", name: "తెలుగు", currency: "INR" },
  { code: "mr", name: "मराठी", currency: "INR" },
  { code: "gu", name: "ગુજરાતી", currency: "INR" },
  { code: "pa", name: "ਪੰਜਾਬੀ", currency: "INR" },
];

const ALL = [...TOP, ...MORE];
const SCRIPT_ID = "google-translate-script";

function readLang(): string {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[a-z-]+\/([A-Za-z-]+)/);
  return m?.[1] ?? "en";
}

function writeLang(code: string) {
  const host = location.hostname;
  const domains = host === "localhost" || /^\d+\.\d+\.\d+\.\d+$/.test(host) ? [""] : ["", `; domain=${host}`, `; domain=.${host.replace(/^www\./, "")}`];
  for (const d of domains) {
    document.cookie = code === "en"
      ? `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`
      : `googtrans=/en/${code}; path=/${d}`;
  }
}

/** Loads Google's translator only when a non-English language is active, never on first paint. */
function loadTranslator() {
  if (document.getElementById(SCRIPT_ID)) return;
  (window as unknown as { googleTranslateElementInit: () => void }).googleTranslateElementInit = () => {
    const g = (window as unknown as { google?: { translate?: { TranslateElement: new (o: object, id: string) => unknown } } }).google;
    if (g?.translate) new g.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
  };
  const s = document.createElement("script");
  s.id = SCRIPT_ID;
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  s.async = true;
  document.body.appendChild(s);
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const { setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [current, setCurrent] = useState("en");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const code = readLang();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrent(code);
    if (code !== "en") loadTranslator();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const choose = (l: Lang) => {
    writeLang(l.code);
    if (l.currency) setCurrency(l.currency);
    setOpen(false);
    location.reload();
  };

  const active = ALL.find((l) => l.code === current) ?? TOP[0];
  const Item = ({ l }: { l: Lang }) => (
    <li>
      <button
        type="button"
        onClick={() => choose(l)}
        lang={l.code}
        aria-current={l.code === current ? "true" : undefined}
        className={cn("flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm transition hover:bg-surface-2", l.code === current ? "font-semibold text-primary" : "text-ink")}
      >
        {l.name}
        {l.code === current && <Check className="size-4" aria-hidden />}
      </button>
    </li>
  );

  return (
    <div ref={root} className={cn("relative", className)} translate="no">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`Language: ${active.name}. Change language`}
        className="inline-flex items-center gap-1.5 transition hover:text-white"
      >
        <Globe className="size-3.5" aria-hidden />
        <span className="hidden sm:inline">{active.name}</span>
        <span className="uppercase sm:hidden">{active.code.split("-")[0]}</span>
        <ChevronDown className={cn("size-3 transition", open && "rotate-180")} aria-hidden />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-[70] mt-2 w-56 overflow-hidden rounded-xl normal-case tracking-normal border border-border bg-surface text-ink shadow-lift">
          <ul className="max-h-[26rem] overflow-y-auto py-1">
            {TOP.map((l) => <Item key={l.code} l={l} />)}
            {more && <li role="presentation" className="mx-3 my-1 border-t border-border" />}
            {more && MORE.map((l) => <Item key={l.code} l={l} />)}
          </ul>
          <button
            type="button"
            onClick={() => setMore((v) => !v)}
            className="w-full border-t border-border px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-accent transition hover:bg-surface-2"
          >
            {more ? "Show fewer" : `Show ${MORE.length} more languages`}
          </button>
          <p className="border-t border-border px-3 py-2 text-[0.6875rem] leading-snug text-muted">Machine-translated by Google. For anything important, confirm details with us in English or on WhatsApp.</p>
        </div>
      )}
      <div id="google_translate_element" className="hidden" />
    </div>
  );
}
