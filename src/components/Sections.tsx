import { useEffect, useRef, useState } from "react";
import {
  FAQ,
  GALLERY,
  PRICING,
  PROCESS,
  REVIEWS,
  SERVICES,
  SITE,
} from "../data";
import { attachGenie, observeReveal } from "../lib/motion";

function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
      <span className="tabular-nums">{n}</span> / {label}
    </p>
  );
}

export function Services() {
  return (
    <section id="sluzby" className="section-pad scroll-mt-28 border-t border-[var(--border)]">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionLabel n="01" label="Služby" />
        <h2 className="text-balance max-w-[20ch] text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
          Co vyrábíme v dílně
        </h2>
        <p className="mt-4 max-w-prose text-base leading-6 text-[var(--muted)]">
          Od kuchyně po jídelní stůl — vše na míru prostoru a provozu domácnosti.
        </p>

        <ul className="mt-10 grid gap-px bg-[var(--border)] sm:grid-cols-2">
          {SERVICES.map((s) => (
            <li
              key={s.title}
              className="reveal group border border-transparent bg-[var(--surface)] p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/40"
              data-reveal
            >
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--ink)]">
                {s.title}
              </h3>
              <p className="mt-3 max-w-prose text-base leading-6 text-[var(--muted)]">{s.text}</p>
              <p className="mt-5 text-sm font-medium tabular-nums text-[var(--accent)]">{s.price}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="cenik" className="section-pad scroll-mt-28 border-t border-[var(--border)]">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionLabel n="02" label="Ceník" />
        <h2 className="text-balance max-w-[22ch] text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
          Orientace v cenách
        </h2>
        <p className="mt-4 max-w-prose text-base leading-6 text-[var(--muted)]">
          Finální cena po zaměření. Zaměření a 3D návrh při realizaci neúčtujeme.
        </p>

        <ul className="mt-10 divide-y divide-[var(--border)] border border-[var(--border)]">
          {PRICING.map((row) => (
            <li
              key={row.name}
              className="reveal flex flex-col gap-2 bg-[var(--surface)] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7"
              data-reveal
              data-genie
            >
              <div>
                <p className="font-semibold tracking-[-0.02em] text-[var(--ink)]">{row.name}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{row.note}</p>
              </div>
              <p className="text-lg font-semibold tabular-nums text-[var(--ink)]">{row.price}</p>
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

export function Gallery() {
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
    <section id="realizace" className="section-pad scroll-mt-28 border-t border-[var(--border)]">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionLabel n="03" label="Realizace" />
        <h2 className="text-balance max-w-[18ch] text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
          Hotové zakázky
        </h2>
        <p className="mt-4 max-w-prose text-base leading-6 text-[var(--muted)]">
          Detaily spojů, materiály a montáž — nic schovaného za filtrem.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {GALLERY.map((g) => (
            <li key={g.id} className="reveal" data-reveal data-genie>
              <button
                type="button"
                className="group block w-full overflow-hidden border border-[var(--border)] bg-[var(--surface)] text-left shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] active:scale-[0.98]"
                onClick={() => open(g)}
                aria-label={`Zobrazit: ${g.title}`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={g.image}
                    alt={g.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                    width={1400}
                    height={1050}
                  />
                </div>
                <div className="flex items-end justify-between gap-3 p-5">
                  <div>
                    <p className="font-semibold tracking-[-0.02em]">{g.title}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {g.place} · {g.material}
                    </p>
                  </div>
                  <span
                    className="text-[var(--muted)] transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox m-auto w-[min(92vw,900px)] border border-[var(--border)] bg-[var(--surface)] p-0 text-[var(--ink)] shadow-none open:flex open:flex-col"
        aria-labelledby="lightbox-title"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        {active ? (
          <>
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <h1 id="lightbox-title" className="text-base font-semibold tracking-[-0.02em]">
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
            <div className="aspect-[16/10] w-full bg-[var(--bg)]">
              <img
                src={active.image}
                alt={active.alt}
                className="h-full w-full object-cover"
                width={1400}
                height={875}
              />
            </div>
            <p className="px-5 py-4 text-sm text-[var(--muted)]">
              {active.place} · {active.material}
            </p>
          </>
        ) : null}
      </dialog>
    </section>
  );
}

export function Process() {
  return (
    <section id="postup" className="section-pad scroll-mt-28 border-t border-[var(--border)]">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionLabel n="04" label="Postup" />
        <h2 className="text-balance max-w-[22ch] text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
          Od zaměření po montáž
        </h2>
        <ol className="mt-10 grid gap-px bg-[var(--border)] md:grid-cols-4">
          {PROCESS.map((step) => (
            <li
              key={step.n}
              className="reveal bg-[var(--surface)] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
              data-reveal
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)] tabular-nums">
                {step.n}
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-3 text-base leading-6 text-[var(--muted)]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reference" className="section-pad scroll-mt-28 border-t border-[var(--border)]">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionLabel n="05" label="Reference" />
        <h2 className="text-balance max-w-[20ch] text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
          Co píšou klienti
        </h2>
        <p className="mt-3 text-sm text-[var(--muted)]">
          {SITE.rating} ★ Google · {SITE.reviews} recenzí
        </p>

        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {REVIEWS.map((r) => (
            <li
              key={r.author}
              className="reveal border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
              data-reveal
            >
              <p className="text-sm tabular-nums text-[var(--accent)]">{r.stars} ★</p>
              <p className="mt-4 max-w-prose text-base leading-6 text-[var(--ink)]">„{r.text}“</p>
              <p className="mt-5 text-sm text-[var(--muted)]">
                {r.author} · {r.place}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="section-pad scroll-mt-28 border-t border-[var(--border)]">
      <div className="mx-auto max-w-[800px] px-5 md:px-8">
        <SectionLabel n="06" label="Často kladené otázky" />
        <h2 className="text-balance text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
          Odpovědi před zaměřením
        </h2>

        <div className="mt-10 divide-y divide-[var(--border)] border border-[var(--border)]">
          {FAQ.map((item) => (
            <details key={item.q} className="faq-item group bg-[var(--surface)]">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-medium tracking-[-0.02em] marker:content-none [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border)] text-[var(--muted)] transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <div className="faq-panel px-5 pb-5 text-base leading-6 text-[var(--muted)]">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="kontakt" className="section-pad scroll-mt-28 border-t border-[var(--border)]">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 md:grid-cols-2 md:px-8">
        <div>
          <SectionLabel n="07" label="Kontakt" />
          <h2 className="text-balance text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
            Domluvte zaměření
          </h2>
          <p className="mt-4 max-w-prose text-base leading-6 text-[var(--muted)]">
            Napište, co plánujete. Ozveme se do jednoho pracovního dne.
          </p>

          <ul className="mt-8 space-y-4 text-base">
            <li>
              <a
                href={SITE.phoneHref}
                className="font-medium tabular-nums text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                {SITE.phone}
              </a>
            </li>
            <li>
              <a
                href={SITE.emailHref}
                className="text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                {SITE.address}
              </a>
            </li>
            <li className="text-[var(--muted)] tabular-nums">{SITE.hours}</li>
          </ul>
        </div>

        <form
          className="border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] md:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          {sent ? (
            <p className="text-base leading-6 text-[var(--ink)]" role="status">
              Děkujeme. Ozveme se na uvedený e-mail do jednoho pracovního dne.
            </p>
          ) : (
            <>
              <label className="block text-sm font-medium text-[var(--ink)]">
                Jméno
                <input
                  name="name"
                  required
                  autoComplete="name"
                  className="mt-2 block h-12 w-full border border-[var(--border)] bg-[var(--bg)] px-3 text-base text-[var(--ink)] outline-none focus-visible:border-[var(--accent)]"
                />
              </label>
              <label className="mt-4 block text-sm font-medium text-[var(--ink)]">
                E-mail
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-2 block h-12 w-full border border-[var(--border)] bg-[var(--bg)] px-3 text-base text-[var(--ink)] outline-none focus-visible:border-[var(--accent)]"
                />
              </label>
              <label className="mt-4 block text-sm font-medium text-[var(--ink)]">
                Telefon
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="mt-2 block h-12 w-full border border-[var(--border)] bg-[var(--bg)] px-3 text-base text-[var(--ink)] outline-none focus-visible:border-[var(--accent)]"
                />
              </label>
              <label className="mt-4 block text-sm font-medium text-[var(--ink)]">
                Popis zakázky
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="mt-2 block w-full border border-[var(--border)] bg-[var(--bg)] px-3 py-3 text-base text-[var(--ink)] outline-none focus-visible:border-[var(--accent)]"
                  placeholder="Např. kuchyně do L, Brno-Žabovřesky…"
                />
              </label>
              <button type="submit" className="btn-primary mt-6 w-full justify-center sm:w-auto">
                Odeslat poptávku
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="text-sm text-[var(--muted)]">
          Ukázkový koncept webu • Vytvořil Honza | Webanyl
        </p>
        <p className="text-sm text-[var(--muted)]">
          Fotografie: Unsplash (stand-in pro klientské realizace)
        </p>
      </div>
    </footer>
  );
}

export function WebanylBadge() {
  return (
    <a
      href="https://webanyl.cz"
      className="fixed bottom-4 right-4 z-50 inline-flex min-h-11 items-center border border-white/15 bg-[color-mix(in_srgb,var(--surface)_55%,transparent)] px-3 text-xs font-medium tracking-wide text-[var(--ink)] backdrop-blur-md transition-[transform,background-color] duration-150 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      target="_blank"
      rel="noreferrer"
    >
      Ukázkový návrh • Webanyl
    </a>
  );
}

export function usePageMotion() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    const stopReveal = observeReveal(nodes);
    const stopGenie = attachGenie();
    return () => {
      stopReveal();
      stopGenie();
    };
  }, []);
}
