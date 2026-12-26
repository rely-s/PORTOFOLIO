"use client";

import { useEffect } from "react";

export default function Parallax() {
  useEffect(() => {
    const stack = document.querySelector<HTMLElement>(".map-stack");
    const atlas = document.querySelector<HTMLElement>(".feature-map");
    if (!stack || !atlas) return;

    let x = 0,
      y = 0,
      frame = 0;
    const clamp = (n: number) => Math.max(0, Math.min(1, n));

    function paint() {
      frame = 0;
      const bounds = stack!.getBoundingClientRect();
      const card = atlas!.getBoundingClientRect();
      const start =
        innerWidth < 768 ? bounds.top + window.scrollY - innerHeight * 0.55 : 0;
      const progress = clamp(
        (window.scrollY - Math.max(0, start)) / (bounds.height * 0.8),
      );
      const pan = clamp((innerHeight - card.top) / (innerHeight + card.height));
      stack!.style.setProperty("--depth", String(progress));
      stack!.style.setProperty("--mx", String(x));
      stack!.style.setProperty("--my", String(y));
      atlas!.style.setProperty("--pan", pan * 24 - 12 + "%");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      x = (2 * event.clientX) / innerWidth - 1;
      y = (2 * event.clientY) / innerHeight - 1;
      schedule();
    }
    function reset() {
      x = y = 0;
      schedule();
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", reset);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, []);
  return null;
}
