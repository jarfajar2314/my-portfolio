"use client";

/**
 * FieldCanvas — hero background: dot grid + flowing contour lines that bend
 * around a spring-smoothed cursor, with click ripples.
 * Motion (motion/react) smooths the pointer; Canvas 2D draws every frame.
 * Reduced motion: one static frame. No pointer (touch): the focus point drifts.
 * Mounted by components/hero/HeroShell.tsx for app/page.tsx.
 */
import { useEffect, useRef } from "react";
import { useMotionValue, useSpring } from "motion/react";

type Ripple = { x: number; y: number; born: number };

const STEP = 30;
const RADIUS = 170;

export default function FieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 90, damping: 18, mass: 0.6 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let active = false;
    let visible = true;
    let raf = 0;
    let frame = 0;
    let ink = "#71717a";
    let accent = "#0f766e";
    const ripples: Ripple[] = [];

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      ink = cs.getPropertyValue("--fg-subtle").trim() || ink;
      accent = cs.getPropertyValue("--accent").trim() || accent;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };

    const draw = (t: number) => {
      const cx = sx.get();
      const cy = sy.get();
      ctx.clearRect(0, 0, w, h);

      // glow under the focus point
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, RADIUS * 1.8);
      glow.addColorStop(0, accent);
      glow.addColorStop(1, "transparent");
      ctx.globalAlpha = 0.1;
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // contour lines
      const isCompact = w < 640;
      const lines = isCompact ? 7 : 11;
      const xStep = isCompact ? 16 : 10;
      const dotStep = isCompact ? 40 : STEP;

      ctx.lineWidth = 1;
      for (let i = 0; i < lines; i++) {
        const baseY = ((i + 0.5) / lines) * h;
        ctx.beginPath();
        for (let x = 0; x <= w + xStep; x += xStep) {
          let y =
            baseY +
            16 * Math.sin(x * 0.004 + t * 0.0004 + i * 0.7) +
            10 * Math.sin(x * 0.011 - t * 0.0003 + i);
          const dx = x - cx;
          const dy = y - cy;
          const d2 = dx * dx + dy * dy;
          const fall = Math.exp(-d2 / (2 * RADIUS * RADIUS));
          const d = Math.sqrt(d2) || 1;
          y += (dy / d) * fall * 46;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = ink;
        ctx.globalAlpha = 0.2;
        ctx.stroke();
      }

      // dot grid
      for (let gx = dotStep / 2; gx < w; gx += dotStep) {
        for (let gy = dotStep / 2; gy < h; gy += dotStep) {
          const dx = gx - cx;
          const dy = gy - cy;
          const d2 = dx * dx + dy * dy;
          const d = Math.sqrt(d2) || 1;
          const fall = Math.exp(-d2 / (2 * RADIUS * RADIUS));
          let ox = (dx / d) * fall * 34 + Math.sin(gy * 0.02 + t * 0.0006) * 2.5;
          let oy = (dy / d) * fall * 34 + Math.cos(gx * 0.02 + t * 0.0005) * 2.5;
          for (const r of ripples) {
            const age = (t - r.born) / 1000;
            const rd = Math.hypot(gx - r.x, gy - r.y) || 1;
            const ring = Math.exp(-(((rd - age * 360) / 36) ** 2)) * Math.max(0, 1 - age / 1.6);
            ox += ((gx - r.x) / rd) * ring * 16;
            oy += ((gy - r.y) / rd) * ring * 16;
          }
          const hot = fall > 0.18;
          ctx.globalAlpha = hot ? 0.55 + fall * 0.4 : w < 640 ? 0.16 : 0.32;
          ctx.fillStyle = hot ? accent : ink;
          ctx.beginPath();
          ctx.arc(gx + ox, gy + oy, 1 + fall * 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      if (frame++ % 90 === 0) readColors();
      if (!active) {
        px.set(w * (0.68 + 0.12 * Math.sin(t * 0.0003)));
        py.set(h * (0.45 + 0.15 * Math.cos(t * 0.00037)));
      }
      while (ripples.length && t - ripples[0].born > 1700) ripples.shift();
      draw(t);
    };

    const local = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const p = local(e);
      active = true;
      px.set(p.x);
      py.set(p.y);
    };
    const onLeave = () => {
      active = false;
    };
    const onDown = (e: PointerEvent) => {
      const p = local(e);
      ripples.push({ x: p.x, y: p.y, born: performance.now() });
    };

    readColors();
    resize();
    px.set(w * 0.7);
    py.set(h * 0.45);
    sx.jump(w * 0.7);
    sy.jump(h * 0.45);

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    if (reduced) {
      draw(0);
    } else {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
      host.addEventListener("pointerdown", onDown);
      raf = requestAnimationFrame(tick);
    }

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (reduced) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, [px, py, sx, sy]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
