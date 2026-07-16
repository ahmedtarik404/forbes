"use client";

import { MoonIcon, SunIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  iconClassName?: string;
}

/**
 * Toggles the `dark` class on <html> and persists the choice to localStorage. The icon is
 * driven purely by the `dark:` variant (no React state), so the button can't hydrate-mismatch.
 */
export function ThemeToggle({
  className,
  iconClassName = "size-[22px]",
}: ThemeToggleProps) {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage failures (private mode / disabled storage).
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={cn(
        "hover:text-brand inline-flex items-center justify-center transition-colors",
        className,
      )}
    >
      <SunIcon className={cn("hidden dark:block", iconClassName)} />
      <MoonIcon className={cn("dark:hidden", iconClassName)} />
    </button>
  );
}
