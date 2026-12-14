"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { BadgePercent, PackageCheck, ShieldCheck } from "lucide-react";
import { KPI_STATS, VALUE_PROPS } from "@/data/catalogue";

const VALUE_ICONS = {
  rates: BadgePercent,
  stock: PackageCheck,
  genuine: ShieldCheck,
} as const;

function AnimatedStatValue({
  numericTarget,
  suffix = "",
  displayText,
  inView,
}: {
  numericTarget?: number;
  suffix?: string;
  displayText?: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(numericTarget ?? 0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!numericTarget || !inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * numericTarget));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [numericTarget, inView]);

  if (displayText) {
    return (
      <span className="font-display text-2xl font-semibold leading-tight text-[#172B4E] sm:text-[2rem]">
        {displayText}
      </span>
    );
  }

  return (
    <span className="font-display text-4xl font-semibold leading-none text-[#9C7614] tabular-nums sm:text-[2.85rem]">
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function WhyBuySection({ categoryCount }: { categoryCount?: number }) {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-60px" });

  const resolvedStats = KPI_STATS.map((stat) =>
    stat.id === "categories" && categoryCount && categoryCount > 8
      ? { ...stat, numericTarget: categoryCount }
      : stat
  );

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        {/* Section Header */}
        <div data-gsap="scroll-title" className="max-w-[720px] will-change-transform">
          <span className="eyebrow-rule">Why Buy From Agarwal Hardware</span>
          <h2 className="mt-4 font-display text-3xl font-medium leading-[1.06] text-[#172B4E] sm:text-5xl">
            Wholesale-grade stock.{" "}
            <em className="font-display italic font-normal text-[#9C7614]">
              Built for Guwahati sites.
            </em>
          </h2>
          <p className="mt-4 max-w-[60ch] text-base text-[#3D4C63] sm:text-lg">
            Whether you are outfitting a single residence or managing commercial
            interiors, we keep genuine hardware ready at transparent market
            rates on Dr. B.K. Kakati Road.
          </p>
        </div>

        {/* 3-Column Value Proposition Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {VALUE_PROPS.map((prop) => {
            const Icon =
              VALUE_ICONS[prop.id as keyof typeof VALUE_ICONS] ?? ShieldCheck;
            return (
              <motion.article
                key={prop.id}
                data-gsap="scroll-card"
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="group flex flex-col justify-between rounded-[22px] border border-[#172B4E]/12 bg-white p-7 transition-[border-color,box-shadow] duration-300 hover:border-[#D6AF38] hover:shadow-[0_24px_50px_-30px_rgba(23,43,78,0.3)] sm:p-8"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6AF38]/40 bg-[#FAF3DB] text-[#172B4E] transition-colors group-hover:bg-[#172B4E] group-hover:text-[#D6AF38]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium leading-snug text-[#172B4E]">
                    {prop.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#3D4C63]">
                    {prop.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#172B4E]/10 pt-4">
                  <span className="inline-block rounded-md bg-[#E3EFE8] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#1F5139]">
                    {prop.highlight}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* 4 Scroll-Triggered Animated KPI Counters */}
        <div
          ref={statsRef}
          className="mt-12 grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#172B4E]/14 bg-white sm:grid-cols-2 lg:grid-cols-4"
        >
          {resolvedStats.map((stat, idx) => (
            <div
              key={stat.id}
              className={`flex flex-col justify-between p-7 sm:p-8 ${
                idx < resolvedStats.length - 1
                  ? "border-b border-[#172B4E]/12 lg:border-r lg:border-b-0"
                  : ""
              } ${idx === 1 ? "sm:border-r-0 lg:border-r" : ""} ${
                idx === 0 || idx === 2 ? "sm:border-r sm:border-[#172B4E]/12" : ""
              } ${idx >= 2 ? "sm:border-b-0" : ""}`}
            >
              <div>
                <AnimatedStatValue
                  numericTarget={stat.numericTarget}
                  suffix={stat.suffix}
                  displayText={stat.displayText}
                  inView={statsInView}
                />
              </div>
              <div className="mt-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.13em] text-[#172B4E]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-[#52606D]">{stat.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
