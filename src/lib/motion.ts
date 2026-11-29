/** Shared motion helpers — blur reveals, genie scroll, reduced-motion gate */

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function observeReveal(
  roots: Element[],
  opts: { threshold?: number; failsafeMs?: number } = {},
): () => void {
  const threshold = opts.threshold ?? 0.12;
  const failsafeMs = opts.failsafeMs ?? 1200;
  const reduce = prefersReducedMotion();

  if (reduce) {
    roots.forEach((el) => el.classList.add("is-revealed"));
    return () => undefined;
  }

  const timers = new Map<Element, number>();

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          const t = timers.get(entry.target);
          if (t) window.clearTimeout(t);
          io.unobserve(entry.target);
        }
      }
    },
    { threshold, rootMargin: "0px 0px -8% 0px" },
  );

  for (const el of roots) {
    io.observe(el);
    const t = window.setTimeout(() => {
      el.classList.add("is-revealed");
    }, failsafeMs);
    timers.set(el, t);
  }

  return () => {
    io.disconnect();
    timers.forEach((t) => window.clearTimeout(t));
  };
}

/** Genie scroll: subtle skewY/scaleY from scroll velocity, spring back on idle */
export function attachGenie(selector = "[data-genie]"): () => void {
  if (prefersReducedMotion()) return () => undefined;

  let lastY = window.scrollY;
  let lastT = performance.now();
  let vel = 0;
  let raf = 0;
  let running = true;

  const tick = (now: number) => {
    if (!running) return;
    const y = window.scrollY;
    const dt = Math.max(16, now - lastT);
    const raw = ((y - lastY) / dt) * 16;
    vel += (raw - vel) * 0.18;
    lastY = y;
    lastT = now;

    const skew = Math.max(-2.2, Math.min(2.2, vel * 0.35));
    const scaleY = 1 + Math.max(-0.025, Math.min(0.025, Math.abs(vel) * 0.004));

    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      if (Math.abs(vel) < 0.05) {
        el.style.transform = "";
        el.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
      } else {
        el.style.transition = "transform 80ms linear";
        el.style.transform = `skewY(${skew}deg) scaleY(${scaleY})`;
      }
    });

    vel *= 0.92;
    raf = requestAnimationFrame(tick);
  };

  raf = requestAnimationFrame(tick);
  return () => {
    running = false;
    cancelAnimationFrame(raf);
  };
}
