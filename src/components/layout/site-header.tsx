"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SearchOverlay } from "@/components/layout/search-overlay";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import {
  ChevronRightIcon,
  CloseIcon,
  GlobeIcon,
  MenuIcon,
  SearchIcon,
} from "@/components/ui/icons";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import type { SearchItem } from "@/data/categories";
import { mainNav, siteName } from "@/data/navigation";
import { cn } from "@/lib/utils";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

// The date is client-only
const subscribeToDate = () => () => {};
const getDateSnapshot = () => dateFormatter.format(new Date());
const getServerDateSnapshot = () => null;

/** Active on the category's own route and on any article nested beneath it (e.g. `/health/x`). */
function isNavActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const MENU_ID = "site-menu";

interface SiteHeaderProps {
  searchIndex: SearchItem[];
}

export function SiteHeader({ searchIndex }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const today = useSyncExternalStore(
    subscribeToDate,
    getDateSnapshot,
    getServerDateSnapshot,
  );
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => setMenuOpen(false);
  const openMenu = () => {
    setSearchOpen(false);
    setMenuOpen(true);
  };
  const openSearch = () => {
    setMenuOpen(false);
    setSearchOpen(true);
  };

  useEffect(() => {
    if (!menuOpen) return;
    // Lock background scroll and keep keyboard focus inside the full-screen menu.
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLElement>("button, a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="mt-5">
      <Container className="hidden lg:block">
        <div className="text-body-sm border-line mx-8 flex h-[46px] items-center justify-between border-y font-medium">
          <span className="flex items-center gap-2">
            <GlobeIcon className="size-[18px]" />
            {today}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="hover:text-brand flex items-center gap-3 transition-colors"
            >
              The Menu
              <ChevronRightIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Search"
              onClick={openSearch}
              className="hover:text-brand transition-colors"
            >
              <SearchIcon className="size-[22px]" />
            </button>
            <ThemeToggle />
          </div>
        </div>
      </Container>

      <Container className="flex items-center justify-between px-4 py-4 lg:justify-center lg:px-8 lg:py-6">
        <button
          ref={toggleRef}
          type="button"
          className="lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls={MENU_ID}
          onClick={() => (menuOpen ? closeMenu() : openMenu())}
        >
          {menuOpen ? (
            <CloseIcon className="size-6" />
          ) : (
            <MenuIcon className="size-6" />
          )}
        </button>

        <Link href="/" aria-label={`${siteName} — home`}>
          <Logo className="h-8 w-auto lg:h-20" />
        </Link>

        <button
          type="button"
          aria-label="Search"
          onClick={openSearch}
          className="lg:hidden"
        >
          <SearchIcon className="size-6" />
        </button>
      </Container>

      <Container as="nav" aria-label="Primary" className="hidden lg:block">
        <ul className="border-line mx-8 flex h-[44px] items-center justify-center gap-10 border-y">
          {mainNav.map((item) => {
            const active = isNavActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-h5 inline-block py-1 font-medium transition-colors",
                    active ? "text-brand" : "hover:text-brand",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>

      {/* Mobile menu — full-screen takeover controlled by the hamburger; animates in with a
          staggered reveal. Kept mounted (and `inert` when closed) so it can transition out.
          `pt-5` mirrors the header's `mt-5` so the bar doesn't jump up when the menu opens. */}
      <div
        id={MENU_ID}
        ref={drawerRef}
        inert={!menuOpen}
        className={cn(
          "bg-surface fixed inset-0 z-50 flex flex-col pt-5 transition-opacity duration-200 ease-out lg:hidden",
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex items-center justify-between px-4 py-4">
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className="hover:text-brand transition-colors"
          >
            <CloseIcon className="size-6" />
          </button>
          <Logo className="h-8 w-auto" />
          <button
            type="button"
            aria-label="Search"
            onClick={openSearch}
            className="hover:text-brand transition-colors"
          >
            <SearchIcon className="size-6" />
          </button>
        </div>

        <ul className="border-line flex flex-1 flex-col overflow-y-auto border-t px-4">
          {mainNav.map((item, index) => {
            const active = isNavActive(pathname, item.href);
            return (
              <li
                key={item.href}
                style={{
                  transitionDelay: menuOpen ? `${index * 45}ms` : "0ms",
                }}
                className={cn(
                  "transition duration-300 ease-out",
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2 opacity-0",
                )}
              >
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenu}
                  className={cn(
                    "group border-line text-h3 flex items-center justify-between border-b py-4 font-medium transition-colors last:border-b-0",
                    active ? "text-brand" : "hover:text-brand",
                  )}
                >
                  {item.label}
                  <ChevronRightIcon
                    className={cn(
                      "size-5 transition-transform group-hover:translate-x-1",
                      active ? "text-brand" : "text-ink/30",
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="text-body-sm text-ink/50 border-line flex items-center justify-between border-t px-4 py-6">
          <span className="flex items-center gap-2">
            <GlobeIcon className="size-[18px]" />
            {today}
          </span>
          <ThemeToggle iconClassName="size-6" className="text-ink" />
        </div>
      </div>

      <SearchOverlay
        index={searchIndex}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </header>
  );
}
