const items = ["MongoDB", "Express", "React", "Node.js", "JavaScript", "HTML", "CSS", "Next.js", "Tailwind", "Claude"];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {items.map((t) => (
        <span key={t} className="flex items-center">
          <span className="px-[clamp(1rem,2.5vw,3rem)] font-display text-[clamp(2rem,5vw,6.5rem)] font-bold tracking-[-0.04em] whitespace-nowrap uppercase">
            {t}
          </span>
          <span className="font-serif text-[clamp(1.5rem,3vw,4rem)] text-gold">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-line bg-ink-2 py-[clamp(1rem,2vw,2.5rem)]" aria-hidden>
      <div className="marquee-track flex w-max" style={{ ["--dur" as string]: "45s" }}>
        <Row />
        <Row />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[10vw] bg-gradient-to-r from-ink-2 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[10vw] bg-gradient-to-l from-ink-2 to-transparent" />
    </div>
  );
}
