interface LiveBadgeProps {
  label?: string;
}

export function LiveBadge({ label = "Live Updates" }: LiveBadgeProps) {
  return (
    <span className="bg-surface inline-flex items-center gap-[7px] rounded p-2.5">
      <span className="bg-brand flex size-2 items-center justify-center rounded-full">
        <span className="bg-brand/50 size-1 rounded-full motion-safe:animate-pulse" />
      </span>
      <span className="text-caption leading-tight font-medium">{label}</span>
    </span>
  );
}
