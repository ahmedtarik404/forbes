import Image from "next/image";
import { CalendarIcon } from "@/components/ui/icons";
import { formatArticleDateLong } from "@/lib/format";

interface ArticleBylineProps {
  authorName: string;
  authorAvatar: string;
  publishedAt: string;
}

export function ArticleByline({
  authorName,
  authorAvatar,
  publishedAt,
}: ArticleBylineProps) {
  return (
    <address className="flex items-center gap-[9px] not-italic">
      <Image
        src={authorAvatar}
        alt=""
        width={42}
        height={42}
        className="size-[42px] shrink-0 rounded-full object-cover"
      />
      <div className="flex flex-col gap-1.5">
        <span className="text-body-lg leading-none font-medium uppercase">
          {authorName}
        </span>
        <span className="flex items-center gap-1 text-[16px] font-medium">
          <CalendarIcon className="size-[22px]" />
          <time dateTime={publishedAt}>
            {formatArticleDateLong(publishedAt)}
          </time>
        </span>
      </div>
    </address>
  );
}
