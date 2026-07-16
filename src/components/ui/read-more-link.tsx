import { ArrowCircleRightIcon } from "@/components/ui/icons";

interface ReadMoreLinkProps {
  label?: string;
}

export function ReadMoreLink({ label = "Read Article" }: ReadMoreLinkProps) {
  return (
    <span className="text-body-sm group-hover:text-brand inline-flex items-center gap-[5px] transition-colors">
      {label}
      <ArrowCircleRightIcon className="size-5 transition-transform duration-300 group-hover:-rotate-45" />
    </span>
  );
}
