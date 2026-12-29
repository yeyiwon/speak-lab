"use client";

import { useLayoutEffect, useRef } from "react";

/** Slides behind the parent's aria-current link. Uses offsets, not Motion's layoutId: sticky bars plus the
 *  scroll-to-top on navigation made layoutId fly the pill in from off screen. The parent must be `relative`. */
export function SlidePill({ active, className }: { active: string; className: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const box = el.parentElement!;
    const place = () => {
      const on = box.querySelector<HTMLElement>("[aria-current]");
      const jump = !on || el.style.opacity !== "1"; // first placement: appear in place, don't slide in
      el.style.transition = jump ? "none" : "";
      el.style.opacity = on ? "1" : "0";
      if (!on) return;
      el.style.transform = `translate(${on.offsetLeft}px, ${on.offsetTop}px)`;
      el.style.width = `${on.offsetWidth}px`;
      el.style.height = `${on.offsetHeight}px`;
    };
    place();
    const ro = new ResizeObserver(place);
    for (const c of [box, ...box.children]) if (c !== el) ro.observe(c);
    return () => ro.disconnect();
  }, [active]);
  return <span ref={ref} aria-hidden className={`slide-pill ${className}`} />;
}
