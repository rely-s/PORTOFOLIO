"use client";

import { useLayoutEffect, useRef } from "react";

const selected = '[aria-current="page"], [aria-pressed="true"]';
const transform = (x: number, y: number, width: number) =>
  `translate3d(${x}px,${y}px,0) scaleX(${width})`;

export default function StretchUnderline() {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const line = ref.current!;
    const group = line.parentElement!;
    let animation: Animation | undefined;
    let hovered: HTMLElement | null = null;
    let last = "";
    const items = Array.from(group.querySelectorAll<HTMLElement>("a,button"));

    function update(instant = false) {
      const target =
        hovered ??
        group.querySelector<HTMLElement>(":focus-visible") ??
        group.querySelector<HTMLElement>(selected);
      const box = group.getBoundingClientRect();
      if (!box.width) {
        last = "";
        return;
      }
      // Sample the visible line before cancelling so fast reversals stay continuous.
      const current = line.getBoundingClientRect();
      const x = current.left - box.left,
        y = current.top - box.top,
        w = current.width;
      const rect = target?.getBoundingClientRect();
      const left = rect ? rect.left - box.left : x + w / 2;
      const top = rect ? rect.bottom - box.top - 7 : y;
      const width = rect?.width ?? 0;
      const end = transform(left, top, width);
      if (last === end) return;
      last = end;
      animation?.cancel();
      line.style.transform = end;
      if (instant || !line.animate) return;
      const start = transform(x, y, w);
      const middle = (a: number, b: number, t: number) => a + (b - a) * t;
      const frames = [start];
      if (!w) frames[0] = transform(left + width / 2, top, 0);
      else if (width && Math.abs(top - y) > 2) {
        frames.push(
          transform(x + w / 2, y, 0),
          transform(left + width / 2, top, 0),
        );
      } else if (width) {
        // Lead with the edge facing the destination.
        const rightward = left > x;
        const a = middle(x, left, rightward ? 0.32 : 0.82);
        const b = middle(x + w, left + width, rightward ? 0.82 : 0.32);
        frames.push(transform(a, top, b - a));
      }
      frames.push(end);
      animation = line.animate(
        frames.map((transform) => ({ transform })),
        {
          duration: width && w ? 320 : 180,
          easing: "cubic-bezier(.33,0,.2,1)",
        },
      );
    }
    function over(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const item = (e.target as Element).closest<HTMLElement>("a,button");
      if (item && item !== hovered) {
        hovered = item;
        update();
      }
    }
    function leave() {
      hovered = null;
      update();
    }
    function focus() {
      if (!group.querySelector(":focus-visible")) return;
      hovered = null;
      update();
    }
    function blur(e: FocusEvent) {
      if (!group.contains(e.relatedTarget as Node | null)) update();
    }
    const observer = new ResizeObserver(() => update(true));
    [group, ...items].forEach((el) => observer.observe(el));
    group.addEventListener("pointerover", over);
    group.addEventListener("pointerleave", leave);
    group.addEventListener("focusin", focus);
    group.addEventListener("focusout", blur);
    const mutations = new MutationObserver(() => update());
    mutations.observe(group, {
      attributes: true,
      subtree: true,
      attributeFilter: ["aria-current", "aria-pressed"],
    });
    update(true);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      animation?.cancel();
      group.removeEventListener("pointerover", over);
      group.removeEventListener("pointerleave", leave);
      group.removeEventListener("focusin", focus);
      group.removeEventListener("focusout", blur);
    };
  }, []);
  return <span ref={ref} aria-hidden="true" className="stretch-line" />;
}
