"use client";
import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; r: number; gold: boolean };
const GOLD = "214,160,68";

/** A few slow dots that join up when they drift close. Lives on the left only. */
export default function NetworkCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const host = cv?.parentElement;
    const ctx = cv?.getContext("2d");
    if (!cv || !host || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true;
    let ps: P[] = [];
    const mouse = { x: -9999, y: -9999 };

    const setup = () => {
      w = cv.clientWidth;
      h = cv.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(16, Math.min(28, Math.round((w * h) / 18000)));
      ps = Array.from({ length: count }, (_, k) => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22, r: 1 + Math.random() * 1.3, gold: k % 5 === 0 }));
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      const maxD = w < 400 ? 110 : 170;
      for (const p of ps) {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 100 && d > 0) { p.x += (dx / d) * 0.5; p.y += (dy / d) * 0.5; }
        }
      }
      ctx.lineWidth = 0.8;
      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const d = Math.hypot(ps[i].x - ps[j].x, ps[i].y - ps[j].y);
          if (d < maxD) {
            const gold = ps[i].gold || ps[j].gold;
            const al = (1 - d / maxD) * (gold ? 0.7 : 0.5);
            ctx.strokeStyle = gold ? `rgba(${GOLD},${al})` : `rgba(255,255,255,${al})`;
            ctx.beginPath(); ctx.moveTo(ps[i].x, ps[i].y); ctx.lineTo(ps[j].x, ps[j].y); ctx.stroke();
          }
        }
        const dm = Math.hypot(ps[i].x - mouse.x, ps[i].y - mouse.y);
        if (dm < 150) {
          ctx.strokeStyle = `rgba(${GOLD},${(1 - dm / 150) * 0.6})`;
          ctx.beginPath(); ctx.moveTo(ps[i].x, ps[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      for (const p of ps) {
        ctx.fillStyle = p.gold ? `rgb(${GOLD})` : "rgba(255,255,255,0.85)";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.gold ? p.r + 0.6 : p.r, 0, Math.PI * 2); ctx.fill();
      }
    };

    const loop = () => { frame(); raf = requestAnimationFrame(loop); };
    const start = () => { if (!reduce && !raf && visible && !document.hidden) raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const leave = () => { mouse.x = mouse.y = -9999; };
    const onVis = () => (document.hidden ? stop() : start());

    setup();
    frame();
    const ro = new ResizeObserver(() => { setup(); frame(); });
    ro.observe(cv);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? start() : stop(); });
    io.observe(cv);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", onVis);
    start();
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
