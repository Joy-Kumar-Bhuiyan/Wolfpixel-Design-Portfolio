import { useEffect, useRef, useState } from "react";
export default function Motion() {
  useEffect(() => {
    const lines = document.querySelectorAll<HTMLElement>(".timeline");
    let frame = 0;
    const update = () => {
      frame = 0;
      lines.forEach(line => {
        const r = line.getBoundingClientRect();
        const progress = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : Math.max(0, Math.min(1, (innerHeight * .72 - r.top) / r.height));
        line.style.setProperty("--line-progress", String(progress));
      });
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", queue); removeEventListener("resize", queue); };
  }, []);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setEnabled(!mq.matches);
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    const el = canvas.current,
      ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let w = 0,
      h = 0,
      frame = 0,
      last = 0,
      mouse = 0;
    let flakes: { x: number; y: number; z: number; r: number }[] = [];
    const resize = () => {
      w = innerWidth;
      h = innerHeight;
      const d = Math.min(devicePixelRatio, 1.5);
      el.width = w * d;
      el.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      flakes = Array.from({ length: w < 650 ? 28 : 65 }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: ((i % 3) + 1) / 3,
        r: 1 + Math.random() * 1.4,
      }));
    };
    const draw = (time: number) => {
      const dt = Math.min((time - last) / 1000 || 0, 0.05);
      last = time;
      ctx.clearRect(0, 0, w, h);
      const dark = document.documentElement.dataset.theme === "dark";
      for (const f of flakes) {
        f.y += dt * (12 + f.z * 24);
        f.x +=
          dt * (6 + Math.sin(time / 2200 + f.y / 150) * 8 + mouse * f.z * 7);
        if (f.y > h + 5) {
          f.y = -5;
          f.x = Math.random() * w;
        }
        if (f.x > w + 5) f.x = -5;
        ctx.fillStyle = dark
          ? `rgba(220,240,255,${0.18 + f.z * 0.2})`
          : `rgba(74,103,124,${0.12 + f.z * 0.12})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * f.z, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (enabled && !document.hidden) frame = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, w, h);
    };
    const pointer = (e: PointerEvent) => {
      mouse = (e.clientX / w - 0.5) * 2;
    };
    resize();
    start();
    addEventListener("resize", resize);
    addEventListener("pointermove", pointer, { passive: true });
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", pointer);
      document.removeEventListener("visibilitychange", start);
    };
  }, [enabled]);
  useEffect(() => {
    const targets = document.querySelectorAll(
      "[data-reveal], .project, .standing",
    );
    const observer = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    targets.forEach((el, i) => {
      (el as HTMLElement).style.setProperty("--stagger", `${(i % 4) * 60}ms`);
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <canvas className="snow" ref={canvas} aria-hidden="true" />
      <button
        className="snow-toggle"
        aria-pressed={enabled}
        onClick={() => setEnabled(!enabled)}
      >
        {enabled ? "Snow on" : "Snow off"}
      </button>
    </>
  );
}
