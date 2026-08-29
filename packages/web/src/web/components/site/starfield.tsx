import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; a: number; tw: number; vy: number };

export function Starfield({ density = 0.00016 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stars: Star[] = [];
    let raf = 0;
    let width = 0;
    let height = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let t = 0;
    const render = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        s.y += s.vy;
        if (s.y < -2) s.y = height + 2;
        const alpha = s.a + Math.sin(t * s.tw * 6) * 0.28;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${190 + Math.floor(s.r * 40)}, 215, 255, ${Math.max(0.05, alpha)})`;
        ctx.fill();
      }
    };

    const build = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor(width * height * density);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.1 + 0.25,
        a: Math.random() * 0.6 + 0.2,
        tw: Math.random() * 0.015 + 0.003,
        vy: -(Math.random() * 0.06 + 0.01),
      }));
      render();
    };

    const draw = () => {
      render();
      raf = requestAnimationFrame(draw);
    };

    build();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) draw();

    const ro = new ResizeObserver(build);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[1] size-full"
    />
  );
}
