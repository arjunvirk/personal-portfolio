export default function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.25em] text-mute uppercase">
      <span className="text-gold">({index})</span>
      <span className="h-px w-10 bg-line" />
      <span>{children}</span>
    </div>
  );
}
