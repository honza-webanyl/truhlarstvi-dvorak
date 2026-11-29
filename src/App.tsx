import { useEffect, useRef, useState } from "react";
import {
  FAQ,
  GALLERY,
  HERO_IMAGE,
  MATERIALS,
  NAV,
  PROCESS,
  SERVICES,
  SITE,
} from "./data";
import { attachGenie, prefersReducedMotion } from "./lib/motion";

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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
          ? "border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <a
          href="#uvod"
          className="font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-[-0.02em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {SITE.name}
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Hlavní navigace">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href={SITE.phoneHref} className="btn-call hidden md:inline-flex">
          Zavolat: {SITE.phone}
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border)] md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          aria-expanded={open}
          aria-controls="mobilni-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Zavřít menu" : "Otevřít menu"}</span>
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
      </div>

      {open ? (
        <div id="mobilni-menu" className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobilní navigace">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center text-[15px] font-medium"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href={SITE.phoneHref} className="btn-call mt-3 w-full">
              Zavolat: {SITE.phone}
            </a>
            <a href="#kontakt" className="btn-primary mt-2 w-full" onClick={() => setOpen(false)}>
              Nezávazná poptávka
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        if (document.fonts?.ready) await document.fonts.ready;
      } catch {
        /* ignore */
      }
      if (cancelled) return;
      if (prefersReducedMotion()) {
        setRevealed(true);
        return;
      }
      requestAnimationFrame(() => setRevealed(true));
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="uvod"
      className="flex min-h-[100svh] flex-col justify-center pt-[5.5rem] pb-12 md:pt-24 md:pb-16"
      aria-labelledby="hero-title"
    >
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="hero-copy">
          <p className="eyebrow">Brno a okolí · Zakázková výroba</p>
          <h1
            id="hero-title"
            className="text-[clamp(2.35rem,5.2vw,3.85rem)] font-semibold leading-[1.08] tracking-[-0.03em]"
          >
            Nábytek z masivu,{" "}
            <em className="not-italic text-[var(--accent)] md:italic">který drží generace</em>
          </h1>
          <p className="mt-5 max-w-prose text-base leading-6 text-[var(--muted)]">
            Kuchyně, vestavěné skříně a stoly z dílny na Kšírové. Zaměření a 3D návrh zdarma při
            realizaci.
          </p>
          <p className="mt-4 text-sm font-semibold tabular-nums">
            {SITE.rating} ★ Google ({SITE.reviews} recenzí)
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#kontakt" className="btn-primary group">
              Nezávazná poptávka zaměření zdarma
              <span className="transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </a>
            <a href={SITE.phoneHref} className="btn-ghost">
              Zavolat
            </a>
          </div>
        </div>

        <div className={`hero-visual aspect-[4/3] ${revealed ? "is-revealed" : ""}`}>
          <img
            src={HERO_IMAGE}
            alt="Moderní dubová kuchyně na míru"
            className="h-full w-full object-cover"
            width={1600}
            height={1200}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}

function ServicesPricing() {
  return (
    <section id="sluzby" className="section border-t border-[var(--border)]">
      <div className="wrap" id="cenik">
        <p className="eyebrow">
          <span className="n">01</span> / Služby a ceník
        </p>
        <h2 className="max-w-[18ch] text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
          Co vyrábíme a od kolika
        </h2>
        <ul className="mt-10 list-none p-0">
          {SERVICES.map((s) => (
            <li key={s.title} className="price-row" data-genie>
              <div>
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.02em]">
                  {s.title}
                </p>
                <p className="mt-1 max-w-prose text-base leading-6 text-[var(--muted)]">{s.text}</p>
              </div>
              <p className="text-base font-semibold tabular-nums sm:text-right">{s.price}</p>
            </li>
          ))}
        </ul>
        <a href="#kontakt" className="btn-primary mt-8 inline-flex">
          Nezávazná poptávka zaměření zdarma
        </a>
      </div>
    </section>
  );
}

function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<(typeof GALLERY)[number] | null>(null);

  const open = (item: (typeof GALLERY)[number]) => {
    setActive(item);
    const d = dialogRef.current;
    if (d && !d.open) d.showModal();
  };

  const close = () => {
    dialogRef.current?.close();
    setActive(null);
  };

  return (
    <section id="realizace" className="section border-t border-[var(--border)]">
      <div className="wrap">
        <p className="eyebrow">
          <span className="n">02</span> / Realizace
        </p>
        <h2 className="max-w-[16ch] text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
          Hotové zakázky
        </h2>
        <ul className="mt-10 grid list-none gap-4 p-0 sm:grid-cols-2">
          {GALLERY.map((g) => (
            <li key={g.id} data-genie>
              <button
                type="button"
                className="gallery-card"
                onClick={() => open(g)}
                aria-label={`Zobrazit: ${g.title}`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={g.image} alt={g.alt} loading="lazy" width={1400} height={1050} />
                </div>
                <div className="border-t border-[var(--border)] px-4 py-3">
                  <p className="text-sm font-semibold tracking-[-0.01em]">{g.title}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox m-auto"
        aria-labelledby="lightbox-title"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        {active ? (
          <>
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
              <h1 id="lightbox-title" className="font-[family-name:var(--font-display)] text-base font-semibold">
                {active.title}
              </h1>
              <form method="dialog">
                <button
                  type="submit"
                  className="inline-flex h-11 w-11 items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  aria-label="Zavřít"
                >
                  ×
                </button>
              </form>
            </div>
            <div className="aspect-[4/3] bg-[var(--bg)]">
              <img
                src={active.image}
                alt={active.alt}
                className="h-full w-full object-cover"
                width={1400}
                height={1050}
              />
            </div>
          </>
        ) : null}
      </dialog>
    </section>
  );
}

function Materials() {
  return (
    <section id="materialy" className="section border-t border-[var(--border)]">
      <div className="wrap">
        <p className="eyebrow">
          <span className="n">03</span> / Materiály
        </p>
        <h2 className="max-w-[18ch] text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
          Co jde do každé zakázky
        </h2>
        <ul className="mt-10 grid list-none gap-px bg-[var(--border)] p-0 sm:grid-cols-2">
          {MATERIALS.map((m) => (
            <li key={m.name} className="bg-[var(--bg)] p-6">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.02em]">
                {m.name}
              </h3>
              <p className="mt-2 max-w-prose text-base leading-6 text-[var(--muted)]">{m.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="postup" className="section border-t border-[var(--border)]">
      <div className="wrap">
        <p className="eyebrow">
          <span className="n">04</span> / Postup
        </p>
        <h2 className="max-w-[18ch] text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
          Od zaměření po montáž
        </h2>
        <ol className="mt-10 grid list-none gap-6 p-0 md:grid-cols-4 md:gap-4">
          {PROCESS.map((step) => (
            <li key={step.n} className="border-t border-[var(--border)] pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)] tabular-nums">
                {step.n}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="mt-2 text-base leading-6 text-[var(--muted)]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="section border-t border-[var(--border)]">
      <div className="wrap max-w-[760px]">
        <p className="eyebrow">Často kladené otázky</p>
        <h2 className="text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
          Před zaměřením
        </h2>
        <div className="mt-8 divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
          {FAQ.map((item) => (
            <details key={item.q} className="faq-item group">
              <summary className="flex min-h-14 items-center justify-between gap-4 px-5 py-4 font-medium tracking-[-0.01em]">
                <span>{item.q}</span>
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border)] text-[var(--muted)] transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-base leading-6 text-[var(--muted)]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="kontakt" className="section border-t border-[var(--border)]">
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Kontakt</p>
          <h2 className="max-w-[14ch] text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
            Domluvte zaměření
          </h2>
          <p className="mt-4 max-w-prose text-base leading-6 text-[var(--muted)]">
            Napište, co plánujete. Ozveme se do jednoho pracovního dne.
          </p>
          <ul className="mt-8 space-y-3 text-base">
            <li>
              <a href={SITE.phoneHref} className="font-semibold tabular-nums hover:text-[var(--accent)]">
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={SITE.emailHref} className="hover:text-[var(--accent)]">
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--muted)] hover:text-[var(--ink)]"
              >
                {SITE.address}
              </a>
            </li>
            <li className="text-[var(--muted)] tabular-nums">{SITE.hours}</li>
          </ul>
        </div>

        <form
          className="border border-[var(--border)] bg-[var(--surface)] p-5 md:p-7"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          {sent ? (
            <p role="status" className="text-base leading-6">
              Děkujeme. Ozveme se na uvedený e-mail do jednoho pracovního dne.
            </p>
          ) : (
            <div className="space-y-4">
              <label className="block text-sm font-medium">
                Jméno
                <input name="name" required autoComplete="name" className="field mt-2" />
              </label>
              <label className="block text-sm font-medium">
                E-mail
                <input name="email" type="email" required autoComplete="email" className="field mt-2" />
              </label>
              <label className="block text-sm font-medium">
                Telefon
                <input name="phone" type="tel" autoComplete="tel" className="field mt-2" />
              </label>
              <label className="block text-sm font-medium">
                Popis zakázky
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="field mt-2"
                  placeholder="Např. kuchyně do L, Brno-Žabovřesky…"
                />
              </label>
              <button type="submit" className="btn-primary w-full sm:w-auto">
                Odeslat poptávku
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => attachGenie(), []);

  return (
    <>
      <a href="#uvod" className="skip-link">
        Přeskočit na obsah
      </a>
      <Header />
      <main>
        <Hero />
        <ServicesPricing />
        <Gallery />
        <Materials />
        <Process />
        <Faq />
        <Contact />
      </main>
      <footer className="border-t border-[var(--border)] py-10">
        <div className="wrap flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-[var(--muted)]">
            Ukázkový koncept webu • Vytvořil Honza | Webanyl
          </p>
          <p className="text-sm text-[var(--muted)]">
            Fotografie: Unsplash (stand-in za klientské realizace)
          </p>
        </div>
      </footer>
      <a href="https://webanyl.cz" className="webanyl-badge" target="_blank" rel="noreferrer">
        Ukázkový návrh • Webanyl
      </a>
    </>
  );
}
