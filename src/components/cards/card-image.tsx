import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  children?: ReactNode;
}

export function CardImage({
  src,
  alt,
  sizes,
  className,
  priority,
  children,
}: CardImageProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
      />
      {children}
    </div>
  );
}
