import { useEffect, useRef, useState } from "react";
import { AtmosphereCanvas } from "./AtmosphereCanvas";
import { HERO_IMAGE, SITE } from "../data";
import { prefersReducedMotion } from "../lib/motion";

export function Hero() {
  const [entered, setEntered] = useState(false);
  const [paused, setPaused] = useState(false);
  const visualRef = useRef<HTMLDivElement>(null);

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
        setEntered(true);
        return;
      }
      requestAnimationFrame(() => setEntered(true));
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="uvod"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[var(--bg)] pt-[72px]"
      aria-labelledby="hero-title"
    >
      <AtmosphereCanvas paused={paused} />

      {/* Film grain */}
      <div className="grain pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      <div className="relative z-[2] mx-auto flex min-h-[calc(100svh-72px)] max-w-[1100px] flex-col items-center justify-center px-5 py-16 text-center md:px-8 md:py-20">
        <div
          className={`hero-copy w-full max-w-[42rem] ${entered ? "is-in" : ""}`}
          data-enter
        >
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
            Brno a okolí · 4.9 ★ Google ({SITE.reviews} recenzí)
          </p>

          <h1
            id="hero-title"
            className="text-balance font-[family-name:var(--font-sans)] text-[clamp(2.5rem,6.5vw,4.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--ink)]"
          >
            Nábytek z masivu,{" "}
            <em className="font-[family-name:var(--font-display)] not-italic font-semibold text-[var(--ink)] md:italic">
              který drží generace
            </em>
          </h1>

          <p className="mx-auto mt-5 max-w-prose text-base leading-6 text-[var(--muted)]">
            Zakázkové kuchyně, vestavěné skříně a stoly z dílny na Kšírové. Zaměření a 3D návrh
            zdarma při realizaci.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a href="#kontakt" className="btn-primary border-beam group">
              Nezávazná poptávka zaměření zdarma
              <span
                className="ml-2 inline-block transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </a>
            <a href={SITE.phoneHref} className="btn-ghost">
              Zavolat {SITE.phone}
            </a>
          </div>
        </div>

        {/* Clip-path reveal of woodwork photograph */}
        <div
          ref={visualRef}
          className={`hero-visual mt-10 w-full max-w-[640px] overflow-hidden border border-[var(--border)] ${
            entered ? "is-revealed" : ""
          }`}
        >
          <div className="aspect-[16/9] w-full">
            <img
              src={HERO_IMAGE}
              alt="Ukázka zakázkové kuchyně z masivu"
              className="h-full w-full object-cover"
              width={1600}
              height={900}
              fetchPriority="high"
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        className="absolute bottom-5 right-5 z-[3] inline-flex h-11 min-w-[44px] items-center justify-center border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_80%,transparent)] px-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)] backdrop-blur-sm transition-colors hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? "Spustit atmosféru" : "Pozastavit atmosféru"}
      </button>
    </section>
  );
}
