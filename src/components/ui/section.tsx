import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

interface SectionProps {
  title: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  children: ReactNode;
  className?: string;
}

export function Section({
  title,
  viewAllHref,
  viewAllLabel,
  children,
  className,
}: SectionProps) {
  const headingId = `section-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;

  return (
    <Container
      as="section"
      aria-labelledby={headingId}
      className={cn(
        "flex flex-col gap-6 px-4 pt-8 md:gap-[30px] md:pt-12 lg:px-8 lg:pt-[100px]",
        className,
      )}
    >
      <SectionHeader
        id={headingId}
        title={title}
        viewAllHref={viewAllHref}
        viewAllLabel={viewAllLabel}
      />
      {children}
    </Container>
  );
}
