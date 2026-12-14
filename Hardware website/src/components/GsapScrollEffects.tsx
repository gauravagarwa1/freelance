"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function GsapScrollEffects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Hero Title Behind the Dunes parallax scrub
      const posterTitle = document.querySelector("[data-gsap='poster-title']");
      const posterDunes = document.querySelector("[data-gsap='poster-dunes']");
      const heroTrigger = document.querySelector("#home");

      if (posterTitle && heroTrigger) {
        gsap.to(posterTitle, {
          yPercent: 34,
          scale: 0.96,
          ease: "none",
          scrollTrigger: {
            trigger: heroTrigger,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        });
      }

      if (posterDunes && heroTrigger) {
        gsap.to(posterDunes, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: heroTrigger,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        });
      }

      // 2. Section Titles move subtly on scroll (keep opacity: 1 always)
      gsap.utils.toArray<HTMLElement>("[data-gsap='scroll-title']").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24 },
          {
            y: -12,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "bottom 15%",
              scrub: 0.55,
            },
          }
        );
      });

      // 3. Staggered cards & advantage rows subtle elevation shift on scroll
      gsap.utils.toArray<HTMLElement>("[data-gsap='scroll-card']").forEach((el, idx) => {
        const direction = idx % 2 === 0 ? 18 : 26;
        gsap.fromTo(
          el,
          { y: direction },
          {
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "top 62%",
              scrub: 0.45,
            },
          }
        );
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
