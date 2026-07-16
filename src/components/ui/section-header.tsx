import Link from "next/link";
import { ReadMoreLink } from "@/components/ui/read-more-link";

interface SectionHeaderProps {
  title: string;
  /** Heading level — `h1` for a page's main heading (category pages), `h2` for on-page sections. */
  as?: "h1" | "h2";
  /** Wires a landmark's accessible name to this heading. */
  id?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}

/** Reusable heading — uppercase title + optional "View All →" link + underline. */
export function SectionHeader({
  title,
  as: Heading = "h2",
  id,
  viewAllHref,
  viewAllLabel = "View All",
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-[11px]">
      <div className="flex items-center justify-between gap-4">
        <Heading
          id={id}
          className="text-h3 md:text-h2 lg:text-h1 font-medium uppercase"
        >
          {title}
        </Heading>
        {viewAllHref && (
          <Link href={viewAllHref} className="group -my-1 shrink-0 py-1">
            <ReadMoreLink label={viewAllLabel} />
          </Link>
        )}
      </div>
      <div className="border-line border-t" />
    </div>
  );
}
