"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import type { HardwareCategory } from "@/data/catalogue";

export function CategoryModal({
  category,
  onClose,
  onRequestQuote,
}: {
  category: HardwareCategory | null;
  onClose: () => void;
  onRequestQuote: (categoryTitle: string) => void;
}) {
  useEffect(() => {
    if (!category) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [category, onClose]);

  return (
    <AnimatePresence>
      {category && (
        <div
          className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E1C36]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.99 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-[740px] overflow-y-auto overscroll-contain rounded-t-[28px] border border-[#172B4E]/15 bg-[#F7F8FA] shadow-2xl dark:border-[#D6AF38]/30 dark:bg-[#091326] sm:rounded-[24px]"
          >
            {/* Header Image Strip */}
            <div className="relative h-52 w-full overflow-hidden border-b border-[#172B4E]/12 bg-[#EDF1F6] sm:h-60">
              <Image
                src={category.image}
                alt={category.title}
                width={740}
                height={320}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1C36]/80 via-[#0E1C36]/25 to-transparent" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close range details"
                className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0E1C36]/80 text-white backdrop-blur-sm transition-colors hover:bg-[#D6AF38] hover:text-[#172B4E]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute right-6 bottom-5 left-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="inline-block rounded-md bg-[#D6AF38] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#172B4E] tabular-nums">
                    {category.skuCount}
                  </span>
                  <h3
                    id="category-modal-title"
                    className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl"
                  >
                    {category.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <p className="text-[15px] leading-relaxed text-[#3D4C63] dark:text-[#CBD5E1]">
                {category.description}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {category.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#172B4E]/12 bg-white px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#3D4C63] dark:border-white/15 dark:bg-[#132546] dark:text-[#CBD5E1]"
                  >
                    <Check className="h-3 w-3 text-[#2E6B4E] dark:text-[#34D399]" aria-hidden="true" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Popular SKUs & Specs */}
              <div className="mt-7">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9C7614] dark:text-[#D6AF38]">
                  Popular Stocked Specifications
                </h4>

                {category.popularItems.length === 0 ? (
                  <p className="mt-3 rounded-2xl border border-dashed border-[#172B4E]/18 bg-white p-5 text-sm text-[#52606D] dark:border-[#D6AF38]/30 dark:bg-[#0F1E3A] dark:text-[#94A3B8]">
                    Items in this range are stocked at our Ulubari counter.
                    Request a custom BOQ quote below.
                  </p>
                ) : (
                  <div className="mt-3 divide-y divide-[#172B4E]/10 overflow-hidden rounded-2xl border border-[#172B4E]/12 bg-white dark:divide-white/10 dark:border-[#D6AF38]/20 dark:bg-[#0F1E3A]">
                    {category.popularItems.map((item, idx) => (
                      <div
                        key={`${item.name}-${idx}`}
                        className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-[1.5fr_1fr_auto] sm:items-center sm:gap-4"
                      >
                        <div>
                          <p className="font-sans text-sm font-semibold text-[#172B4E] dark:text-white">
                            {item.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-[#52606D] dark:text-[#94A3B8]">
                            {item.spec}
                          </p>
                        </div>
                        <div className="font-sans text-xs text-[#3D4C63] dark:text-[#CBD5E1]">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#919BA4]">
                            Finish:{" "}
                          </span>
                          {item.finish}
                        </div>
                        <span className="inline-block w-fit rounded-md bg-[#E3EFE8] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#1F5139] dark:bg-[#2E6B4E]/30 dark:text-[#6EE7B7]">
                          {item.supply}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Sticky Thumb-Zone Footer CTA on Mobile */}
              <div className="sticky bottom-0 z-20 -mx-6 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#172B4E]/12 bg-[#F7F8FA]/95 px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md dark:border-white/10 dark:bg-[#091326]/95 sm:static sm:mx-0 sm:bg-transparent sm:px-0 sm:pt-5 sm:pb-0">
                <p className="hidden font-mono text-[11px] uppercase tracking-[0.08em] text-[#52606D] dark:text-[#94A3B8] sm:block">
                  Available for counter pickup &amp; bulk Guwahati dispatch
                </p>
                <div className="flex w-full items-center gap-2.5 sm:w-auto">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center rounded-full border border-[#172B4E]/20 bg-white px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#172B4E] dark:border-white/20 dark:bg-[#132546] dark:text-white sm:hidden"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const title = category.title;
                      onClose();
                      onRequestQuote(title);
                    }}
                    className="group inline-flex min-h-[48px] flex-[2] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#172B4E] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D6AF38] hover:text-[#172B4E] dark:bg-[#D6AF38] dark:text-[#091326] dark:hover:bg-white sm:flex-none"
                  >
                    <span>Request Best Price</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
