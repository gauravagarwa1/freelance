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
      const climberLift = document.querySelector("[data-gsap='climber-scroll-lift']");
      const heroTrigger = document.querySelector("#home");

      if (climberLift && heroTrigger) {
        gsap.to(climberLift, {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: heroTrigger,
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
          },
        });
      }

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

      // 2. Section Titles glide smoothly on scroll (always visible)
      gsap.utils.toArray<HTMLElement>("[data-gsap='scroll-title']").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26 },
          {
            y: -14,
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

      // 3. Staggered cards & spec bars subtle vertical rise on scroll
      gsap.utils.toArray<HTMLElement>("[data-gsap='scroll-card']").forEach((el, idx) => {
        const offset = 18 + (idx % 3) * 10;
        gsap.fromTo(
          el,
          { y: offset },
          {
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 94%",
              end: "top 64%",
              scrub: 0.45,
            },
          }
        );
      });

      // 4. Architectural blueprint hex ornaments rotate smoothly with scroll
      gsap.utils.toArray<HTMLElement>("[data-gsap='scroll-rotate']").forEach((el) => {
        gsap.to(el, {
          rotation: 120,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
