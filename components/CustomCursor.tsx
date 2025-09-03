"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const mouse = useRef({ x: 0, y: 0 });
  const scale = useRef(1);

  const SIZE = 18;
  const SMOOTH = 0.15;

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    document.body.style.cursor = "none";

    // Track mouse
    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    // Animate loop for position + scale
    const loop = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * SMOOTH;
      pos.current.y += (mouse.current.y - pos.current.y) * SMOOTH;

      cursor.style.transform = `translate3d(${pos.current.x - SIZE / 2}px, ${
        pos.current.y - SIZE / 2
      }px, 0) scale(${scale.current})`;

      requestAnimationFrame(loop);
    };
    loop();

    // Hover targets → animate scale with GSAP
    const targets = document.querySelectorAll<HTMLElement>(
      "button, a, [data-cursor]"
    );

    targets.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        gsap.to(scale, { current: 1.6, duration: 0.3, ease: "power3.out" });
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(scale, { current: 1, duration: 0.3, ease: "power3.out" });
      });
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <div
      suppressHydrationWarning
      ref={cursorRef}
      style={{ width: SIZE, height: SIZE }}
      className="fixed top-0 left-0 z-[9999] rounded-full bg-white mix-blend-difference pointer-events-none"
    />
  );
}
