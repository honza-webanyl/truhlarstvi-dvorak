import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  FAQ,
  HERO_IMAGE,
  NAV,
  PRICES,
  REVIEWS,
  SITE,
  STEPS,
  WORKS,
} from "./data";
import { attachGenie, prefersReducedMotion } from "./lib/motion";

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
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
          ? "border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_94%,transparent)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <a
          href="#uvod"
          className="font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-[-0.03em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {SITE.name}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Hlavní navigace">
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

        <div className="hidden items-center gap-2 md:flex">
          <a href="#kontakt" className="btn btn-primary">
            Poptejte nezávazně
          </a>
          <a href={SITE.phoneHref} className="btn btn-ghost">
            Zavolejte rovnou
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border)] md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          aria-expanded={open}
          aria-controls="mobilni-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Zavřít menu" : "Otevřít menu"}</span>
          <span aria-hidden="true" className="font-[family-name:var(--font-mono)] text-lg">
            {open ? "×" : "☰"}
          </span>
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
            <a href="#kontakt" className="btn btn-primary mt-3 w-full" onClick={() => setOpen(false)}>
              Poptejte nezávazně
            </a>
            <a href={SITE.phoneHref} className="btn btn-ghost mt-2 w-full" onClick={() => setOpen(false)}>
              Zavolejte rovnou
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
      className="flex min-h-[100svh] flex-col justify-center pt-[5.5rem] pb-14 md:pt-24 md:pb-20"
      aria-labelledby="hero-title"
    >
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="hero-copy">
          <h1
            id="hero-title"
            className="text-[clamp(2.6rem,6vw,5.8rem)] font-semibold leading-[0.95] tracking-[-0.03em]"
          >
            Nábytek z dílny,{" "}
            <em className="not-italic text-[var(--accent)]">který sedí na milimetr</em>
          </h1>
          <p className="mt-5 max-w-[42ch] text-base leading-[1.6] text-[var(--muted)]">
            Kuchyně, vestavěné skříně a stoly z masivu. Brno a okolí — zaměření a 3D návrh zdarma
            při realizaci.
          </p>
          <p className="mt-4 font-[family-name:var(--font-mono)] text-sm font-semibold tabular-nums">
            {SITE.rating} ★ · {SITE.reviews} recenzí na Google
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#kontakt" className="btn btn-primary">
              Poptejte nezávazně
            </a>
            <a href={SITE.phoneHref} className="btn btn-ghost">
              Zavolejte rovnou
            </a>
          </div>
        </div>

        <div className={`hero-visual aspect-[16/10] ${revealed ? "is-revealed" : ""}`}>
          <img
            src={HERO_IMAGE}
            alt="Světlá kuchyně na míru z dílny Truhlářství Dvořák"
            className="h-full w-full object-cover"
            width={1600}
            height={1000}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}

function Works() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<(typeof WORKS)[number] | null>(null);

  const open = (item: (typeof WORKS)[number]) => {
    setActive(item);
    const d = dialogRef.current;
    if (!d) return;
    if (typeof d.showModal === "function") d.showModal();
    else d.setAttribute("open", "");
  };

  const close = () => {
    const d = dialogRef.current;
    if (!d) return;
    if (typeof d.close === "function") d.close();
    else d.removeAttribute("open");
    setActive(null);
  };

  return (
    <section id="realizace" className="section border-t border-[var(--border)]">
      <div className="wrap">
        <p className="section-label">
          <span className="n">01</span> / Realizace
        </p>
        <h2 className="max-w-[16ch] text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.1]">
          Co vyrábíme z dílny na Kšírové
        </h2>
        <p className="mt-3 max-w-prose text-base text-[var(--muted)]">
          Čtyři hlavní zakázky. U každé jasný rozsah, materiál a orientační cena.
        </p>

        <ul className="mt-10 grid list-none gap-5 p-0 md:grid-cols-2">
          {WORKS.map((w) => (
            <li key={w.n}>
              <button
                type="button"
                className="work-card card data-genie-host w-full overflow-hidden p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                data-genie
                onClick={() => open(w)}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={w.img}
                    alt={w.title}
                    className="h-full w-full object-cover"
                    width={1200}
                    height={750}
                    loading="lazy"
                  />
                </div>
                <div className="p-5 md:p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[var(--accent)]">
                      {w.n}
                    </p>
                    <p className="font-[family-name:var(--font-mono)] text-sm font-semibold tabular-nums">
                      {w.price}
                    </p>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em]">{w.title}</h3>
                  <p className="mt-2 text-base leading-[1.6] text-[var(--muted)]">{w.text}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {w.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        closedby="any"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        {active ? (
          <div className="card relative max-h-[90vh] overflow-auto">
            <button
              type="button"
              className="btn btn-ghost absolute right-3 top-3 z-10 bg-[var(--surface)]"
              onClick={close}
            >
              Zavřít
            </button>
            <img
              src={active.img}
              alt={active.title}
              className="aspect-[16/10] w-full object-cover"
              width={1200}
              height={750}
            />
            <div className="p-5 md:p-6">
              <h3 className="text-xl font-semibold">{active.title}</h3>
              <p className="mt-2 text-[var(--muted)]">{active.text}</p>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}

function PricingProcess() {
  return (
    <section id="cenik" className="section border-t border-[var(--border)]">
      <div className="wrap">
        <p className="section-label">
          <span className="n">02</span> / Ceník &amp; postup
        </p>
        <h2 className="max-w-[18ch] text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.1]">
          Orientace v cenách a čtyři kroky spolupráce
        </h2>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            {PRICES.map((row) => (
              <div key={row.title} className="price-row" data-genie>
                <p className="font-medium tracking-[-0.01em]">{row.title}</p>
                <p className="p">{row.price}</p>
              </div>
            ))}
            <a href="#kontakt" className="btn btn-primary mt-8">
              Poptejte nezávazně
            </a>
          </div>

          <div>
            <ol className="m-0 grid list-none gap-0 border border-[var(--border)] bg-[var(--surface)] p-0">
              {STEPS.map((s) => (
                <li
                  key={s.n}
                  className="grid grid-cols-[3.25rem_1fr] gap-3 border-b border-[var(--border)] p-5 last:border-b-0"
                >
                  <span className="font-[family-name:var(--font-mono)] text-sm font-semibold tabular-nums text-[var(--accent)]">
                    {s.n}
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-display)] font-semibold tracking-[-0.02em]">
                      {s.title}
                    </p>
                    <p className="mt-1 text-base leading-[1.6] text-[var(--muted)]">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className="mt-8 grid list-none gap-3 p-0">
              {REVIEWS.map((r) => (
                <li key={r.name} className="card p-4">
                  <p className="text-base leading-[1.6] text-[var(--ink)]">„{r.text}“</p>
                  <p className="mt-2 text-sm font-semibold text-[var(--muted)]">{r.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="section border-t border-[var(--border)]" aria-labelledby="faq-title">
      <div className="wrap max-w-[720px]">
        <h2 id="faq-title" className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1]">
          Často kladené otázky
        </h2>
        <div className="faq mt-8">
          {FAQ.map((item) => (
            <details key={item.q} name="faq-dvorak">
              <summary className="flex min-h-14 items-center justify-between gap-4 px-5 py-4">
                {item.q}
              </summary>
              <p className="px-5 pb-5 text-base leading-[1.6] text-[var(--muted)]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const jmeno = String(data.get("jmeno") || "").trim();
    const telefon = String(data.get("telefon") || "").trim();
    const email = String(data.get("email") || "").trim();
    const zprava = String(data.get("zprava") || "").trim();
    if (!jmeno || !telefon || !email || !zprava) {
      setError("Doplňte prosím všechna pole.");
      return;
    }
    if (!form.checkValidity()) {
      setError("Zkontrolujte telefon a e-mail.");
      form.reportValidity();
      return;
    }
    setError("");
    setSent(true);
  };

  return (
    <section id="kontakt" className="section border-t border-[var(--border)]">
      <div className="wrap">
        <p className="section-label">
          <span className="n">03</span> / Kontakt
        </p>
        <h2 className="max-w-[16ch] text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.1]">
          Napište nebo zavolejte — domluvíme zaměření
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5 text-base">
            <p>
              <span className="block text-sm font-semibold text-[var(--muted)]">Telefon</span>
              <a href={SITE.phoneHref} className="font-[family-name:var(--font-mono)] text-lg font-semibold tabular-nums underline-offset-4 hover:underline">
                {SITE.phone}
              </a>
            </p>
            <p>
              <span className="block text-sm font-semibold text-[var(--muted)]">E-mail</span>
              <a href={`mailto:${SITE.email}`} className="underline-offset-4 hover:underline">
                {SITE.email}
              </a>
            </p>
            <p>
              <span className="block text-sm font-semibold text-[var(--muted)]">Dílna</span>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 hover:underline"
              >
                {SITE.address}
              </a>
            </p>
            <p>
              <span className="block text-sm font-semibold text-[var(--muted)]">Otevírací doba</span>
              <span className="font-[family-name:var(--font-mono)] tabular-nums">{SITE.hours}</span>
            </p>
          </div>

          <form className="card grid gap-4 p-5 md:p-6" onSubmit={onSubmit}>
            {sent ? (
              <p role="status" className="text-base font-medium">
                Díky. Ozveme se co nejdřív — nebo zavolejte rovnou na {SITE.phone}.
              </p>
            ) : (
              <>
                {error ? (
                  <p role="alert" className="text-sm font-medium text-[var(--accent)]">
                    {error}
                  </p>
                ) : null}
                <div className="field">
                  <label htmlFor="jmeno">Jméno</label>
                  <input id="jmeno" name="jmeno" type="text" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="telefon">Telefon</label>
                  <input id="telefon" name="telefon" type="tel" autoComplete="tel" required />
                </div>
                <div className="field">
                  <label htmlFor="email">E-mail</label>
                  <input id="email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="field">
                  <label htmlFor="zprava">Zpráva</label>
                  <textarea id="zprava" name="zprava" required placeholder="Např. kuchyně 3,2 m, dub, Brno-střed…" />
                </div>
                <button type="submit" className="btn btn-primary mt-1 w-full sm:w-auto">
                  Poptejte nezávazně
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-10">
      <div className="wrap flex flex-col gap-3 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between">
        <p>Ukázkový koncept webu • Vytvořil Honza | Webanyl</p>
        <p className="font-[family-name:var(--font-display)] font-semibold text-[var(--ink)]">
          {SITE.name}
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => attachGenie("[data-genie]"), []);

  return (
    <>
      <a href="#uvod" className="skip-link">
        Přeskočit na obsah
      </a>
      <Header />
      <main>
        <Hero />
        <Works />
        <PricingProcess />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <div className="badge-webanyl" aria-hidden="true">
        Ukázkový návrh • Webanyl
      </div>
      <div className="mobile-bar md:hidden" role="region" aria-label="Rychlý kontakt">
        <a href="#kontakt" className="btn btn-primary">
          Poptejte nezávazně
        </a>
        <a href={SITE.phoneHref} className="btn btn-ghost">
          Zavolejte rovnou
        </a>
      </div>
    </>
  );
}
