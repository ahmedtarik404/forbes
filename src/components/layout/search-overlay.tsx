"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, SearchIcon } from "@/components/ui/icons";
import type { SearchItem } from "@/data/categories";
import { cn } from "@/lib/utils";

interface SearchOverlayProps {
  index: SearchItem[];
  open: boolean;
  onClose: () => void;
}

const MAX_RESULTS = 8;

/**
 * Site search — a modal with a live-filtered list of articles. Runs entirely client-side against
 * a small index passed from the server, since the article set is static and known at build time.
 */
export function SearchOverlay({ index, open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const q = query.trim().toLowerCase();
  const results = q
    ? index
        .filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q),
        )
        .slice(0, MAX_RESULTS)
    : [];

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      inert={!open}
      onClick={onClose}
      className={cn(
        "fixed inset-0 z-[60] flex justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-sm transition-opacity duration-200 ease-out",
        open ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        onClick={(event) => event.stopPropagation()}
        className="bg-surface border-line h-fit w-full max-w-2xl overflow-hidden rounded-xl border shadow-2xl"
      >
        <div className="border-line flex items-center gap-3 border-b px-5">
          <SearchIcon className="text-ink/40 size-5 shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles..."
            aria-label="Search articles"
            className="text-body-lg flex-1 bg-transparent py-4 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="hover:text-brand shrink-0 transition-colors"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        {q && (
          <ul className="max-h-[50vh] overflow-y-auto">
            {results.length > 0 ? (
              results.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="hover:bg-surface-muted flex flex-col gap-0.5 px-5 py-3 transition-colors"
                  >
                    <span className="font-medium">{item.title}</span>
                    <span className="text-caption text-ink/50">
                      {item.category}
                    </span>
                  </Link>
                </li>
              ))
            ) : (
              <li className="text-ink/50 px-5 py-4">No matching articles</li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
