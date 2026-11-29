import { useEffect, useRef } from "react";

type Props = {
  paused: boolean;
  className?: string;
};

/**
 * Type A atmosphere: floating fog, luminous orb/moon, soft rays.
 * 60fps canvas — mouse + scrollY parallax. Pauses when off-screen or user pauses.
 */
export function AtmosphereCanvas({ paused, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;
    let visible = true;
    let t0 = performance.now();
    const mouse = { x: 0.5, y: 0.45, tx: 0.5, ty: 0.45 };
    let scrollY = 0;

    const fog = Array.from({ length: 7 }, (_, i) => ({
      x: Math.random(),
      y: 0.55 + Math.random() * 0.4,
      r: 0.18 + Math.random() * 0.28,
      speed: 0.00004 + Math.random() * 0.00006,
      phase: Math.random() * Math.PI * 2,
      a: 0.04 + Math.random() * 0.06,
      drift: (i % 2 === 0 ? 1 : -1) * (0.00002 + Math.random() * 0.00003),
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / rect.width;
      mouse.ty = (e.clientY - rect.top) / rect.height;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onVis = () => {
      visible = document.visibilityState === "visible";
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && document.visibilityState === "visible";
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);

    const drawStatic = () => {
      resize();
      paint(0, true);
    };

    const paint = (now: number, staticFrame = false) => {
      const t = staticFrame ? 0 : (now - t0) * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      const parallax = scrollY * 0.08;
      const ox = w * (0.5 + (mouse.x - 0.5) * 0.06);
      const oy = h * (0.42 + (mouse.y - 0.5) * 0.04) - parallax * 0.35;

      // Deep background
      ctx.fillStyle = "#0B0D10";
      ctx.fillRect(0, 0, w, h);

      // Soft vignette sky
      const sky = ctx.createRadialGradient(ox, oy, 0, ox, oy, Math.max(w, h) * 0.85);
      sky.addColorStop(0, "#1a2230");
      sky.addColorStop(0.35, "#10151c");
      sky.addColorStop(1, "#0B0D10");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Soft rays from orb
      ctx.save();
      ctx.translate(ox, oy);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2 + t * 0.08;
        const len = Math.max(w, h) * (0.55 + Math.sin(t * 0.4 + i) * 0.05);
        const g = ctx.createLinearGradient(0, 0, Math.cos(ang) * len, Math.sin(ang) * len);
        g.addColorStop(0, "rgba(59, 130, 246, 0.12)");
        g.addColorStop(0.4, "rgba(180, 210, 255, 0.04)");
        g.addColorStop(1, "rgba(11, 13, 16, 0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 18 + (i % 3) * 8;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
        ctx.stroke();
      }
      ctx.restore();

      // Luminous orb / moon
      const orbR = Math.min(w, h) * 0.22;
      const pulse = 1 + Math.sin(t * 0.9) * 0.018;
      const r = orbR * pulse;

      ctx.save();
      ctx.translate(ox, oy);
      ctx.globalCompositeOperation = "lighter";

      const glow = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 2.4);
      glow.addColorStop(0, "rgba(200, 230, 255, 0.55)");
      glow.addColorStop(0.25, "rgba(59, 130, 246, 0.28)");
      glow.addColorStop(0.55, "rgba(34, 120, 160, 0.12)");
      glow.addColorStop(1, "rgba(11, 13, 16, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, r * 2.4, 0, Math.PI * 2);
      ctx.fill();

      // Textured orb body
      const body = ctx.createRadialGradient(-r * 0.25, -r * 0.3, r * 0.1, 0, 0, r);
      body.addColorStop(0, "#e8f4ff");
      body.addColorStop(0.35, "#7eb6e8");
      body.addColorStop(0.7, "#2a6fa8");
      body.addColorStop(1, "#0e2a3d");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();

      // Crater / wood-grain-ish noise rings
      ctx.globalAlpha = 0.18;
      ctx.strokeStyle = "#0B0D10";
      for (let i = 0; i < 6; i++) {
        const rr = r * (0.25 + i * 0.12);
        ctx.beginPath();
        ctx.ellipse(
          Math.sin(t * 0.2 + i) * r * 0.08,
          Math.cos(t * 0.15 + i) * r * 0.06,
          rr,
          rr * 0.72,
          i * 0.4,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // Floating fog banks
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (const f of fog) {
        const fx = ((f.x + t * f.drift + mouse.x * 0.02) % 1.4) - 0.2;
        const fy = f.y + Math.sin(t * 0.5 + f.phase) * 0.03 + parallax / h * 0.15;
        const fr = f.r * Math.min(w, h);
        const gx = fx * w;
        const gy = fy * h;
        const fogG = ctx.createRadialGradient(gx, gy, 0, gx, gy, fr);
        fogG.addColorStop(0, `rgba(180, 200, 220, ${f.a + Math.sin(t + f.phase) * 0.015})`);
        fogG.addColorStop(0.5, `rgba(80, 110, 140, ${f.a * 0.45})`);
        fogG.addColorStop(1, "rgba(11, 13, 16, 0)");
        ctx.fillStyle = fogG;
        ctx.beginPath();
        ctx.ellipse(gx, gy, fr, fr * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
        f.x += f.speed;
      }
      ctx.restore();

      // Ground mist
      const mist = ctx.createLinearGradient(0, h * 0.55, 0, h);
      mist.addColorStop(0, "rgba(11, 13, 16, 0)");
      mist.addColorStop(0.45, "rgba(20, 28, 36, 0.35)");
      mist.addColorStop(1, "rgba(11, 13, 16, 0.92)");
      ctx.fillStyle = mist;
      ctx.fillRect(0, h * 0.5, w, h * 0.5);
    };

    const loop = (now: number) => {
      if (!running) return;
      const shouldDraw =
        visible && !pausedRef.current && !reduce && document.visibilityState === "visible";
      if (shouldDraw) {
        paint(now);
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    drawStatic();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    if (!reduce) {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
