"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowUpRight, BadgePercent, PackageCheck, ShieldCheck } from "lucide-react";
import { KPI_STATS, VALUE_PROPS } from "@/data/catalogue";

const VALUE_ICONS = {
  rates: BadgePercent,
  stock: PackageCheck,
  genuine: ShieldCheck,
} as const;

function ValueCard({
  prop,
  index,
}: {
  prop: (typeof VALUE_PROPS)[number];
  index: number;
}) {
  const Icon = VALUE_ICONS[prop.id as keyof typeof VALUE_ICONS] ?? ShieldCheck;
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  return (
    <article
      data-gsap="scroll-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#172B4E]/14 bg-white p-7 transition-[border-color,box-shadow] duration-300 hover:border-[#D6AF38] hover:shadow-[0_28px_60px_-28px_rgba(23,43,78,0.34)] dark:border-[#D6AF38]/22 dark:bg-[#0F1E3A] sm:p-8"
    >
      {/* Dynamic Brass-Gold Cursor Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(214, 175, 56, 0.16), transparent 65%)`,
        }}
        aria-hidden="true"
      />

      {/* Precision Corner Architectural Crosshair SVG */}
      <svg
        viewBox="0 0 80 80"
        fill="none"
        className="pointer-events-none absolute -top-3 -right-3 h-24 w-24 text-[#172B4E]/[0.05] transition-transform duration-500 group-hover:rotate-45 group-hover:text-[#D6AF38]/25 dark:text-white/[0.06]"
        aria-hidden="true"
      >
        <polygon
          points="40,6 70,23 70,57 40,74 10,57 10,23"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="40" cy="40" r="14" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6AF38]/45 bg-[#FAF3DB] text-[#172B4E] transition-colors duration-300 group-hover:bg-[#172B4E] group-hover:text-[#D6AF38] dark:bg-[#16294C] dark:text-[#D6AF38] dark:group-hover:bg-[#D6AF38] dark:group-hover:text-[#091326]">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#919BA4] tabular-nums transition-colors group-hover:text-[#9C7614] dark:group-hover:text-[#D6AF38]">
            0{index + 1}
          </span>
        </div>

        <h3 className="mt-5 font-display text-2xl font-medium leading-snug text-[#172B4E] dark:text-white">
          {prop.title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#3D4C63] dark:text-[#CBD5E1]">
          {prop.description}
        </p>
      </div>

      <div className="relative z-10 mt-6 flex items-center justify-between gap-3 border-t border-[#172B4E]/10 pt-4 dark:border-white/10">
        <span className="inline-block rounded-md bg-[#E3EFE8] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#1F5139] dark:bg-[#2E6B4E]/30 dark:text-[#6EE7B7]">
          {prop.highlight}
        </span>
        <ArrowUpRight
          className="h-4 w-4 text-[#919BA4] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#172B4E] dark:group-hover:text-[#D6AF38]"
          aria-hidden="true"
        />
      </div>

      {/* Bottom animated brass rule */}
      <span
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#172B4E] via-[#D6AF38] to-[#172B4E] transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />
    </article>
  );
}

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

    const duration = 1150;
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
      <span className="font-display text-2xl font-semibold leading-tight text-white sm:text-[2rem]">
        {displayText}
      </span>
    );
  }

  return (
    <span className="font-display text-4xl font-semibold leading-none text-[#D6AF38] tabular-nums sm:text-[3rem]">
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
    <section
      id="about"
      className="drafting-grid relative border-b border-[#172B4E]/10 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        {/* Section Header */}
        <div
          data-gsap="scroll-title"
          className="flex flex-col justify-between gap-5 border-b border-[#172B4E]/10 pb-8 dark:border-white/10 lg:flex-row lg:items-end will-change-transform"
        >
          <div className="max-w-[720px]">
            <span className="eyebrow-rule">Why Buy From Agarwal Hardware</span>
            <h2 className="mt-3.5 font-display text-3xl font-medium leading-[1.06] text-[#172B4E] dark:text-white sm:text-5xl">
              Wholesale-grade stock.{" "}
              <em className="font-display italic font-normal text-[#9C7614] dark:text-[#D6AF38]">
                Built for Guwahati sites.
              </em>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D6AF38]/50 bg-[#FAF3DB] px-3.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#172B4E] dark:bg-[#16294C] dark:text-[#FAF3DB]">
              <span className="h-2 w-2 rounded-full bg-[#2E6B4E] animate-pulse dark:bg-[#34D399]" aria-hidden="true" />
              <span>Dr. B.K. Kakati Road · Ulubari</span>
            </span>
            <p className="max-w-[44ch] text-sm text-[#3D4C63] dark:text-[#CBD5E1] sm:text-base lg:text-right">
              Transparent rates, ready counter stock, and genuine architectural
              hardware under one roof.
            </p>
          </div>
        </div>

        {/* 3-Column Interactive Value Proposition Grid */}
        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          {VALUE_PROPS.map((prop, index) => (
            <ValueCard key={prop.id} prop={prop} index={index} />
          ))}
        </div>

        {/* High-Contrast Architectural Spec KPI Strip */}
        <div
          ref={statsRef}
          data-gsap="scroll-card"
          className="relative mt-10 grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#172B4E] bg-gradient-to-r from-[#0E1C36] via-[#172B4E] to-[#0E1C36] text-white shadow-[0_28px_60px_-32px_rgba(14,28,54,0.75)] sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Subtle rotating hex ornament */}
          <svg
            data-gsap="scroll-rotate"
            viewBox="0 0 120 120"
            fill="none"
            className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 text-[#D6AF38]/12"
            aria-hidden="true"
          >
            <polygon
              points="60,8 106,34 106,86 60,112 14,86 14,34"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="60" cy="60" r="24" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          {resolvedStats.map((stat, idx) => (
            <div
              key={stat.id}
              className={`group relative flex flex-col justify-between p-7 transition-colors duration-300 hover:bg-white/[0.04] sm:p-8 ${
                idx < resolvedStats.length - 1
                  ? "border-b border-white/12 lg:border-r lg:border-b-0"
                  : ""
              } ${idx === 1 ? "sm:border-r-0 lg:border-r" : ""} ${
                idx === 0 || idx === 2 ? "sm:border-r sm:border-white/12" : ""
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
                <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.13em] text-[#D6AF38]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#D6AF38] transition-transform duration-300 group-hover:scale-150"
                    aria-hidden="true"
                  />
                  <span>{stat.label}</span>
                </p>
                <p className="mt-1.5 text-xs text-white/70">{stat.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
