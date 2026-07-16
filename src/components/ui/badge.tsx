import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
}

export function Badge({ children }: BadgeProps) {
  return (
    <span className="border-line text-body-sm inline-flex items-center justify-center rounded-lg border p-2.5 leading-tight font-medium uppercase">
      {children}
    </span>
  );
}
