import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InlineMetaProps {
  items: ReactNode[];
  className?: string;
}

export function InlineMeta({ items, className }: InlineMetaProps) {
  return (
    <div
      className={cn(
        "text-caption flex items-center gap-[11px] whitespace-nowrap",
        className,
      )}
    >
      {items.map((item, index) => (
        <Fragment key={index}>
          {index > 0 && (
            <span aria-hidden className="h-px w-3.5 bg-current opacity-50" />
          )}
          <span>{item}</span>
        </Fragment>
      ))}
    </div>
  );
}
