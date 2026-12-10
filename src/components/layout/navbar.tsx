"use client";

import { useState } from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import { LockKeyhole, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const interExtraBold = Inter({
  subsets: ["latin"],
  weight: "800",
  display: "swap",
});

const navigationItems = [
  { label: "Home", href: "#top" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#features" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
  { label: "Blog", href: "#blog" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/90 backdrop-blur-xl">
      <div className="home-container flex h-19 items-center justify-between gap-6 lg:h-22">
        <Link
          href="#top"
          className={`${interExtraBold.className} text-2xl font-extrabold text-foreground`}
          onClick={() => setMenuOpen(false)}
        >
          Inforisen
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 lg:flex"
        >
          {navigationItems.map((item) => (
            <Link
              className="font-sans text-sm font-normal leading-normal text-foreground transition-colors hover:text-brand-warm"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 font-sans text-sm font-semibold leading-normal text-foreground transition-colors hover:text-brand-warm"
          >
            <LockKeyhole aria-hidden="true" className="size-3" />
            Sign Up
          </Link>
          <ThemeToggle sizes="68px" />
        </div>

        <div className="lg:hidden flex gap-5 item-center">
          <ThemeToggle sizes="62px" />
          <Button
            aria-expanded={menuOpen}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="size-10 lg:hidden"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            size="icon"
            variant="outline"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-b border-brand/25 bg-background/95 px-5 py-5 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto flex max-w-content flex-col gap-1">
            {navigationItems.map((item) => (
              <Link
                className="rounded-lg px-3 py-3 text-sm text-foreground transition-colors hover:bg-surface-raised hover:text-brand-warm"
                href={item.href}
                key={item.label}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-black"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              <LockKeyhole aria-hidden="true" className="size-4" />
              Sign Up
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
