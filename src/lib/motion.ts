export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Genie scroll: subtle skewY/scaleY from scroll velocity with damping. */
export function attachGenie(selector = "[data-genie]"): () => void {
  if (prefersReducedMotion()) return () => undefined;

  const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector));
  if (!nodes.length) return () => undefined;

  let lastY = window.scrollY;
  let vel = 0;
  let raf = 0;
  let settling = false;

  const tick = () => {
    const y = window.scrollY;
    const raw = y - lastY;
    lastY = y;
    vel = vel * 0.85 + raw * 0.15;

    const amp = Math.max(-1, Math.min(1, vel / 28));
    const skew = amp * 1.1;
    const scaleY = 1 + Math.abs(amp) * 0.012;

    for (const el of nodes) {
      el.classList.add("is-genie-active");
      el.style.transform = `skewY(${skew}deg) scaleY(${scaleY})`;
      el.style.transition = "none";
    }

    if (Math.abs(vel) > 0.08) {
      raf = requestAnimationFrame(tick);
    } else if (!settling) {
      settling = true;
      for (const el of nodes) {
        el.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
        el.style.transform = "skewY(0deg) scaleY(1)";
      }
      window.setTimeout(() => {
        settling = false;
        for (const el of nodes) {
          el.style.transition = "";
          el.classList.remove("is-genie-active");
        }
      }, 450);
    }
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    window.removeEventListener("scroll", onScroll);
    cancelAnimationFrame(raf);
  };
}
