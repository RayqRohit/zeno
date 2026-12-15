interface SectionHeaderProps {
  index: string;
  label: string;
  tag: string;
}

export default function SectionHeader({
  index,
  label,
  tag,
}: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between border-y border-white/[0.08] py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.08em]">
      <span className="text-white/50 tabular-nums">{index}</span>
      <span className="text-white">{label}</span>
      <span className="text-white/50">{tag}</span>
    </div>
  );
}
