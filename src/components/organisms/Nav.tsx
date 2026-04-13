"use client";

import { useState, useEffect } from "react";
import { Logo } from "@/components/atoms/Logo";
import { Button } from "@/components/atoms/Button";
import { ThemeToggle } from "@/components/organisms/ThemeToggle";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Process", href: "#process" },
  ];

  return (
    <nav
      className={`sticky top-0 z-[100] h-16 flex items-center bg-paper dark:bg-ink-900 transition-[border-color] duration-200 ease-out-expo ${
        scrolled ? "border-b border-ink-100 dark:border-ink-700" : "border-b border-transparent"
      }`}
      aria-label="Main navigation"
    >
      <div className="container-page w-full flex items-center justify-between">
        <a href="#top" aria-label="Bosona home">
          <Logo />
        </a>

        <div className="flex items-center gap-7">
          <div className="hidden md:flex items-center gap-7">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-ink-700 dark:text-ink-300 hover:text-ink-900 dark:hover:text-ink-100 transition-colors duration-[120ms]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <ThemeToggle />
          <Button href="#contact" variant="primary" className="px-4 py-2 text-sm">
            Contact
          </Button>
        </div>
      </div>
    </nav>
  );
}
