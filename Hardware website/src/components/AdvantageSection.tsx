"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ADVANTAGE_ITEMS } from "@/data/catalogue";

export function AdvantageSection({
  onOpenQuote,
}: {
  onOpenQuote: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ADVANTAGE_ITEMS[activeIndex] ?? ADVANTAGE_ITEMS[0];

  return (
    <section id="advantage" className="drafting-grid border-t border-[#172B4E]/10 py-14 dark:border-[#D6AF38]/20 sm:py-16">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Editorial Showroom Media + Active Highlight Card */}
          <div className="group relative overflow-hidden rounded-[22px] border border-[#172B4E]/14 bg-[#EDF1F6] dark:border-[#D6AF38]/25 dark:bg-[#0F1E3A]">
            <div className="relative aspect-[4/4.4] w-full overflow-hidden">
              <Image
                src="/images/showroom-advantage.jpg"
                alt="Agarwal Hardware display wall with brushed brass handles, hinges, and timber panels"
                width={760}
                height={840}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1C36]/85 via-[#0E1C36]/20 to-transparent" />
            </div>

            <div className="absolute right-5 bottom-5 left-5 overflow-hidden rounded-2xl border border-white/15 bg-[#0E1C36]/88 p-5 text-white backdrop-blur-md">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.number}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#D6AF38] tabular-nums">
                      ADVANTAGE {current.number}
                    </span>
                    <span className="rounded-full bg-white/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#E3EFE8]">
                      {current.metric}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-lg font-medium text-white">
                    {current.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                    {current.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Numbered 01-04 Interactive Rows */}
          <div>
            <div data-gsap="scroll-title" className="will-change-transform">
              <span className="eyebrow-rule">The Agarwal Hardware Advantage</span>
              <h2 className="mt-4 font-display text-3xl font-medium leading-[1.06] text-[#172B4E] dark:text-white sm:text-5xl">
                Best price you can see,{" "}
                <em className="font-display italic font-normal text-[#9C7614] dark:text-[#D6AF38]">
                  quality you can trust.
                </em>
              </h2>
            </div>

            <div className="mt-8 divide-y divide-[#172B4E]/10 border-y border-[#172B4E]/10 dark:divide-white/10 dark:border-white/10">
              {ADVANTAGE_ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className={`flex w-full cursor-pointer items-start gap-5 px-3 py-5 text-left transition-colors ${
                      isActive
                        ? "bg-[#EDF1F6] dark:bg-[#132546]"
                        : "bg-transparent hover:bg-[#EDF1F6]/55 dark:hover:bg-[#0F1E3A]/65"
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-mono text-sm font-semibold tabular-nums transition-colors ${
                        isActive ? "text-[#9C7614] dark:text-[#D6AF38]" : "text-[#919BA4]"
                      }`}
                    >
                      {item.number}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-sans text-base font-bold tracking-normal text-[#172B4E] dark:text-white sm:text-[1.06rem]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#3D4C63] dark:text-[#CBD5E1]">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenQuote}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border-[1.5px] border-[#172B4E] bg-[#172B4E] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#D6AF38] hover:bg-[#D6AF38] hover:text-[#172B4E] dark:border-[#D6AF38] dark:bg-[#D6AF38] dark:text-[#091326] dark:hover:bg-white"
              >
                <span>Request Bulk / Project Quote</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
