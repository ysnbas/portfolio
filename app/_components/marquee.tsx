type MarqueeProps = {
  items: string[];
};

export function Marquee({ items }: MarqueeProps) {
  const loop = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-[var(--color-line)] py-6">
      <div
        className="flex w-max gap-12 whitespace-nowrap will-change-transform"
        style={{ animation: "var(--animate-marquee)" }}
      >
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--color-fg-muted)]"
          >
            {item}
            <span className="ml-12 text-[var(--color-accent)]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
