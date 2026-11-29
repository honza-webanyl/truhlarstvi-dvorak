import { useEffect, useState } from "react";
import { NAV, SITE } from "../data";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200 ${
        scrolled || open
          ? "border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 md:px-8">
        <a
          href="#uvod"
          className="font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {SITE.name}
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Hlavní navigace">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-[var(--muted)] transition-colors duration-150 hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE.phoneHref}
            className="inline-flex h-11 min-w-[44px] items-center justify-center px-3 text-[13px] font-medium tabular-nums text-[var(--ink)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            {SITE.phone}
          </a>
          <a href="#kontakt" className="btn-primary border-beam">
            Nezávazná poptávka
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border)] text-[var(--ink)] lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          aria-expanded={open}
          aria-controls="mobilni-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Zavřít menu" : "Otevřít menu"}</span>
          <span aria-hidden="true" className="text-lg leading-none">
            {open ? "×" : "☰"}
          </span>
        </button>
      </div>

      {open ? (
        <div
          id="mobilni-menu"
          className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-6 lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobilní navigace">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center text-[15px] font-medium text-[var(--ink)]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={SITE.phoneHref}
              className="mt-3 flex min-h-11 items-center justify-center border border-[var(--border)] text-[15px] font-medium tabular-nums"
            >
              Zavolat
            </a>
            <a
              href="#kontakt"
              className="btn-primary mt-2 w-full justify-center"
              onClick={() => setOpen(false)}
            >
              Nezávazná poptávka
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
