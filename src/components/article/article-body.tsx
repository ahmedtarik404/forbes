import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { assertNever, cn } from "@/lib/utils";
import type { ArticleBlock, InlineSpan } from "@/types/article";

/** Renders one block's inline runs, applying bold / italic / link marks safely (no raw HTML). */
function Inline({ spans }: { spans: InlineSpan[] }) {
  return (
    <>
      {spans.map((span, index) => {
        let node: ReactNode = span.text;
        if (span.bold) node = <strong className="font-semibold">{node}</strong>;
        if (span.italic) node = <em>{node}</em>;
        if (span.href) {
          node = span.href.startsWith("/") ? (
            <Link href={span.href} className="hover:text-brand underline">
              {node}
            </Link>
          ) : (
            <a
              href={span.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand underline"
            >
              {node}
            </a>
          );
        }
        return <Fragment key={index}>{node}</Fragment>;
      })}
    </>
  );
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p>
          <Inline spans={block.spans} />
        </p>
      );
    case "heading": {
      const Heading = block.level === 2 ? "h2" : "h3";
      return (
        <Heading className="text-[22px] leading-snug font-medium">
          {block.text}
        </Heading>
      );
    }
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List
          className={cn(
            "flex flex-col gap-2 ps-[27px]",
            block.ordered ? "list-decimal" : "list-disc",
          )}
        >
          {block.items.map((item, index) => (
            <li key={index}>
              <Inline spans={item} />
            </li>
          ))}
        </List>
      );
    }
    case "image":
      return (
        <figure className="flex flex-col gap-2">
          <div className="relative aspect-3/2 w-full overflow-hidden rounded">
            <Image
              src={block.src}
              alt={block.alt}
              fill
              sizes="(min-width: 1024px) 980px, 100vw"
              className="object-cover"
            />
          </div>
          {block.caption && (
            <figcaption className="text-caption text-ink/70">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    case "quote":
      return (
        <blockquote className="border-brand border-l-4 pl-5 italic">
          <Inline spans={block.spans} />
          {block.cite && (
            <cite className="text-body-sm mt-2 block not-italic">
              — {block.cite}
            </cite>
          )}
        </blockquote>
      );
    default:
      return assertNever(block);
  }
}

interface ArticleBodyProps {
  blocks: ArticleBlock[];
  className?: string;
}

/** Renders CMS-style content blocks as semantic HTML, styled to the article design. */
export function ArticleBody({ blocks, className }: ArticleBodyProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-[28.8px] text-[16px] leading-[1.6] font-light md:text-[18px]",
        className,
      )}
    >
      {blocks.map((block, index) => (
        <div key={index} data-aos="fade" data-aos-duration="1000">
          <Block block={block} />
        </div>
      ))}
    </div>
  );
}
