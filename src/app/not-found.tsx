import type { Metadata } from "next";
import Link from "next/link";
import { ArrowCircleRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container
      as="section"
      aria-labelledby="not-found-heading"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-16 text-center md:py-24"
    >
      <p className="text-brand text-[88px] leading-none font-medium sm:text-[120px] lg:text-[160px]">
        404
      </p>
      <h1
        id="not-found-heading"
        className="text-h3 md:text-h2 lg:text-h1 font-medium uppercase"
      >
        Page not found
      </h1>
      <p className="text-body-lg text-ink/70 max-w-[460px]">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>
      <Link
        href="/"
        className="group hover:text-brand text-body-sm mt-2 inline-flex items-center gap-[5px] font-medium transition-colors"
      >
        Back to Home
        <ArrowCircleRightIcon className="size-5 transition-transform duration-300 group-hover:-rotate-45" />
      </Link>
    </Container>
  );
}
