"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { useTheme } from "next-themes";

function subscribeToMount() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export function ThemeToggle({ sizes }: { sizes: string }) {
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getClientSnapshot,
    getServerSnapshot,
  );
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  function toggleTheme() {
    const nextTheme = isDark ? "light" : "dark";

    if (!document.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
    });
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={mounted && isDark}
      aria-label={
        mounted
          ? `Switch to ${isDark ? "light" : "dark"} theme`
          : "Theme selection"
      }
      className="relative block h-8 w-15.5 shrink-0 cursor-pointer overflow-hidden rounded-full border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      onClick={toggleTheme}
    >
      <Image
        src="/images/theme-desert.webp"
        alt=""
        fill
        sizes={sizes}
        className="object-cover object-[50%_60%] -rotate-y-180"
      />
      {mounted ? (
        <Image
          src="/images/theme-sun.webp"
          alt=""
          width={28}
          height={28}
          className={`absolute top-0.5 size-7 rounded-full object-contain transition-[left] duration-300 ${
            isDark ? "left-8" : "left-0.5"
          }`}
        />
      ) : null}
    </button>
  );
}
