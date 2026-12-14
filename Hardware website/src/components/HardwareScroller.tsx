"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Tag } from "lucide-react";

const RULER_TICKS = Array.from({ length: 17 }, (_, i) => ({
  id: i,
  major: i % 4 === 0,
}));

export function HardwareScroller({ onOpenQuote }: { onOpenQuote: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setProgress(pct);
    };

    const onScroll = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const percentDisplay = Math.round(progress * 100);
  const boltRotation = Math.round(progress * 360);

  const handleRulerJump = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = Math.min(
      1,
      Math.max(0, (e.clientY - rect.top) / rect.height)
    );
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: clickRatio * maxScroll,
      behavior: "smooth",
    });
  };

  return (
    <aside
      aria-label="Hardware measuring rail scroll indicator and quick quote"
      className="fixed top-1/2 right-1.5 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 sm:flex"
    >
      {/* Top Machined Hex-Nut Progress Gauge */}
      <div className="flex flex-col items-center rounded-xl border border-[#D6AF38]/40 bg-[#0E1C36]/92 px-2 py-2 text-white shadow-[0_12px_28px_-10px_rgba(14,28,54,0.65)] backdrop-blur-md">
        <svg
          viewBox="0 0 28 28"
          fill="none"
          className="h-5 w-5 text-[#D6AF38] transition-transform duration-150"
          style={{ transform: `rotate(${boltRotation}deg)` }}
          aria-hidden="true"
        >
          <polygon
            points="14,2 24.5,8 24.5,20 14,26 3.5,20 3.5,8"
            stroke="currentColor"
            strokeWidth="2"
            fill="#172B4E"
          />
          <circle cx="14" cy="14" r="4" stroke="currentColor" strokeWidth="1.8" />
        </svg>
        <span className="mt-1 font-mono text-[9px] font-semibold tracking-wider text-[#FAF3DB] tabular-nums">
          {String(percentDisplay).padStart(2, "0")}%
        </span>
      </div>

      {/* Interactive Steel Measuring Tape & Telescopic Channel Rail */}
      <div
        onClick={handleRulerJump}
        role="presentation"
        title="Click anywhere along the steel rail to jump"
        className="group relative flex h-36 w-9 cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#D6AF38]/35 bg-gradient-to-b from-[#0E1C36]/95 via-[#172B4E]/95 to-[#0E1C36]/95 py-2.5 shadow-[0_14px_30px_-10px_rgba(14,28,54,0.65)] backdrop-blur-md"
      >
        {/* Etched Millimeter / Inch Graduations */}
        {RULER_TICKS.map((tick) => (
          <div key={tick.id} className="flex items-center justify-end pr-1.5">
            <span
              className={`block rounded-full transition-colors ${
                tick.major
                  ? "h-[1.5px] w-4 bg-[#D6AF38]/85"
                  : "h-[1px] w-2 bg-[#919BA4]/55"
              }`}
            />
          </div>
        ))}

        {/* Sliding Brass Caliper Carriage */}
        <div
          className="pointer-events-none absolute right-0 left-0 flex items-center pl-1 transition-[top] duration-75"
          style={{
            top: `calc(${progress * 100}% - 9px)`,
          }}
        >
          <span className="flex h-[18px] w-6 items-center justify-center rounded-r-md border border-[#FAF3DB]/60 bg-[#D6AF38] shadow-[0_0_12px_rgba(214,175,56,0.75)]">
            <span className="h-[2px] w-3 rounded-full bg-[#0E1C36]" />
          </span>
        </div>
      </div>

      {/* Machined Brass Tag — Request Best Price */}
      <motion.button
        type="button"
        onClick={onOpenQuote}
        whileHover={{ x: -3, scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 360, damping: 22 }}
        aria-label="Open Request Best Price quote modal"
        className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border border-[#D6AF38]/60 bg-gradient-to-b from-[#D6AF38] to-[#B68E1E] px-2 py-3 text-[#172B4E] shadow-[0_14px_28px_-10px_rgba(214,175,56,0.65)]"
      >
        <Tag className="h-3.5 w-3.5 text-[#172B4E]" aria-hidden="true" />
        <span
          className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em]"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Best Price
        </span>
      </motion.button>
    </aside>
  );
}
