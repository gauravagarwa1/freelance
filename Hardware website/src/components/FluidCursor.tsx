"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function FluidCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReduced) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

    const ringX = gsap.quickTo(ring, "x", { duration: 0.34, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.34, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });

    let visible = false;

    const onMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([ring, dot], { opacity: 1, duration: 0.2 });
      }
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, input, select, textarea, label, [role='button']"
      );

      if (interactive) {
        gsap.to(ring, {
          scale: 1.55,
          borderColor: "#D6AF38",
          backgroundColor: "rgba(214, 175, 56, 0.14)",
          duration: 0.22,
          overwrite: "auto",
        });
        gsap.to(dot, { scale: 0.65, duration: 0.2, overwrite: "auto" });
      } else {
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(214, 175, 56, 0.75)",
          backgroundColor: "transparent",
          duration: 0.22,
          overwrite: "auto",
        });
        gsap.to(dot, { scale: 1, duration: 0.2, overwrite: "auto" });
      }
    };

    const onDown = () => {
      gsap.to(ring, { scale: 0.85, duration: 0.12, overwrite: "auto" });
    };

    const onUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.2, overwrite: "auto" });
    };

    const onLeave = () => {
      visible = false;
      gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[120] hidden [@media(pointer:fine)]:block"
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-9 w-9 rounded-full border-[1.5px] border-[#D6AF38]/75 opacity-0 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-[#D6AF38] opacity-0 shadow-[0_0_8px_rgba(214,175,56,0.7)] will-change-transform"
      />
    </div>
  );
}
