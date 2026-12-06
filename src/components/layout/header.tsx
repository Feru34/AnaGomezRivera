"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { LocaleSwitcher } from "@/components/ui/locale-switcher";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

type HeaderProps = {
  locale: Locale;
  nav: Record<string, string>;
  a11y: { toggleTheme: string; switchLanguage: string; openMenu: string; closeMenu: string };
};

const NAV_ANCHORS = ["about", "experience", "thesis", "education", "certifications", "skills", "contact"];

export function Header({ locale, nav, a11y }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Scroll-spy: the section crossing the middle of the viewport wins
  useEffect(() => {
    const sections = NAV_ANCHORS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-noche/90 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6">
        <Link
          href={`/${locale}`}
          className="font-display whitespace-nowrap text-base tracking-wide text-white sm:text-lg"
          onClick={() => setOpen(false)}
        >
          Ana María Gómez
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_ANCHORS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`text-sm transition-colors hover:text-white ${
                active === id ? "text-oro-claro" : "text-bruma"
              }`}
            >
              {nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <LocaleSwitcher currentLocale={locale} label={a11y.switchLanguage} />
          <ThemeToggle label={a11y.toggleTheme} />
          <button
            type="button"
            aria-label={open ? a11y.closeMenu : a11y.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-bruma transition-colors hover:bg-white/10 hover:text-white lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-noche px-6 py-4 lg:hidden">
          <ul className="flex flex-col">
            {NAV_ANCHORS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block py-2.5 text-base transition-colors hover:text-white ${
                    active === id ? "text-oro-claro" : "text-bruma"
                  }`}
                >
                  {nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
