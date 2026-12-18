"use client";

import { useEffect, useRef } from "react";

const HOVERABLE = "a, button, [role='button'], [data-cursor]";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Touch devices have no cursor: skip all of this
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let rafId = 0;

    // The ring eases toward the pointer; the loop only runs while it's catching up
    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX - 14}px, ${ringY - 14}px, 0)`;
      if (Math.abs(mouseX - ringX) > 0.1 || Math.abs(mouseY - ringY) > 0.1) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    // One delegated listener instead of one per link/button
    const setHover = (on: boolean) => {
      dot.classList.toggle("is-hovered", on);
      ring.classList.toggle("is-hovered", on);
    };
    const onOver = (e: MouseEvent) => setHover(!!(e.target as Element | null)?.closest?.(HOVERABLE));
    const onLeaveDoc = () => setHover(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveDoc);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeaveDoc);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" style={{ transform: "translate3d(-100px, -100px, 0)" }} />
      <div ref={ringRef} className="cursor-ring" style={{ transform: "translate3d(-100px, -100px, 0)" }} />
    </>
  );
}
