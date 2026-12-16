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
    <div className="relative flex items-center justify-between border-t border-[#161616] py-5 text-[11px] sm:text-xs font-display font-medium uppercase tracking-[0.06em]">
      <span className="text-white/60 tabular-nums">{index}</span>
      <span className="absolute left-1/2 -translate-x-1/2 text-white">
        {label}
      </span>
      <span className="text-white/50">{tag}</span>
    </div>
  );
}
