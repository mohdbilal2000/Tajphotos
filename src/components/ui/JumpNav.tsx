/** Sticky row of in-page links for long lists: plain anchors, so it needs no JavaScript and is crawlable. */
export function JumpNav({ label, items }: { label: string; items: { id: string; label: string; count: number }[] }) {
  return (
    <nav aria-label={label} className="sticky top-20 z-30 border-b border-border bg-bg/95 backdrop-blur lg:top-24">
      <ul className="container-site flex gap-2 overflow-x-auto py-3 scrollbar-none">
        {items.map((i) => (
          <li key={i.id} className="shrink-0">
            <a href={`#${i.id}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-surface px-4 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white active:scale-95">
              {i.label} <span className="font-normal opacity-60">{i.count}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
