"use client";

import { useEffect, useRef } from "react";
import { isMotionOff, onMotionChange } from "./motion-state";

const GAP = 40;
const REACH = 190;

/** A field of small arrows, echoing the arrow in the logo. They ripple, and turn towards the pointer. */
export function DartField({ className = "", strength = 1 }: { className?: string; strength?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = true;
    const pointer = { x: -999, y: -999, tx: -999, ty: -999 };

    const draw = (time: number) => {
      const t = time / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const wave = (Math.sin((x - y) * 0.006 - t * 0.9) + Math.sin(x * 0.011 + y * 0.004 + t * 0.5)) / 2;
          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const near = Math.max(0, 1 - Math.hypot(dx, dy) / REACH);
          const rest = -Math.PI / 4;
          let turn = Math.atan2(dy, dx) - rest;
          turn = Math.atan2(Math.sin(turn), Math.cos(turn));
          const size = 2.6 + Math.max(0, wave) * 3.4 + near * 4;
          ctx.globalAlpha = Math.min(1, (0.07 + Math.max(0, wave) * 0.2 + near * 0.5) * strength);
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(rest + turn * near);
          ctx.beginPath();
          ctx.moveTo(size, 0);
          ctx.lineTo(-size, -size * 0.75);
          ctx.lineTo(-size * 0.45, 0);
          ctx.lineTo(-size, size * 0.75);
          ctx.fill();
          ctx.restore();
        }
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (isMotionOff()) {
        pointer.x = pointer.y = pointer.tx = pointer.ty = -999;
        draw(0);
      } else if (visible) frame = requestAnimationFrame(loop);
    };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      sync();
    };
    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - box.left;
      pointer.ty = e.clientY - box.top;
    };
    const leave = () => {
      pointer.tx = pointer.ty = -999;
    };

    const sizes = new ResizeObserver(resize);
    const views = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    sizes.observe(host);
    views.observe(canvas);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    const unsubscribe = onMotionChange(sync);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      unsubscribe();
    };
  }, [strength]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 size-full ${className}`} />;
}
