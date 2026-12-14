"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Phone, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface QuickLineOption {
  label: string;
  specs: string;
}

const QUICK_LINES: QuickLineOption[] = [
  {
    label: "Window Frames",
    specs: "2/3-Track Aluminium Sections · SS Friction Stays · Rollers · Handles",
  },
  {
    label: "False Ceiling",
    specs: "GI Ceiling & Perimeter Channels · Main/Cross T-Grid · Gypsum · WPC",
  },
  {
    label: "Channels & Slides",
    specs: "3-Fold SS Soft-Close Channels · Slim Tandem Boxes · Undermount Slides",
  },
  {
    label: "Hydraulic Hinges",
    specs: "3D Clip-On Soft-Close Hinges · 165° Corner Hinges · EN-3/4 Door Closers",
  },
  {
    label: "Mortice Handles",
    specs: "Architectural Lever Sets · 60/70mm Brass Cylinders · Digital Smart Locks",
  },
  {
    label: "Modular Kitchen",
    specs: "SS 304 Magic Corners · Tall Pantry Units · Dish Racks · G/C-Gola Profiles",
  },
];

export function EnquiryBanner({
  onOpenQuote,
}: {
  onOpenQuote: (categoryTitle?: string) => void;
}) {
  const [selected, setSelected] = useState<QuickLineOption>(QUICK_LINES[0]);

  const waHref = buildWhatsAppUrl(
    `Hello Agarwal Hardware (Ulubari, Guwahati), please share your latest wholesale & retail price list for ${selected.label}.`
  );

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <div
          data-gsap="scroll-card"
          className="relative overflow-hidden rounded-[28px] border border-[#D6AF38]/40 bg-gradient-to-br from-[#0E1C36] via-[#172B4E] to-[#0B162C] px-6 py-10 text-white shadow-[0_36px_80px_-30px_rgba(14,28,54,0.85)] sm:px-12 sm:py-14"
        >
          {/* Animated Top Edge Brass Light Beam */}
          <div
            className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] overflow-hidden"
            aria-hidden="true"
          >
            <div className="animate-sheen h-full w-1/2 bg-gradient-to-r from-transparent via-[#D6AF38] to-transparent" />
          </div>

          {/* Subtle Architectural Grid Backdrop */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #D6AF38 1px, transparent 1px), linear-gradient(to bottom, #D6AF38 1px, transparent 1px)",
              backgroundSize: "38px 38px",
            }}
            aria-hidden="true"
          />

          {/* Ambient Brass & Navy Glows */}
          <div
            className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#D6AF38]/22 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#919BA4]/14 blur-3xl"
            aria-hidden="true"
          />

          {/* Continuously Rotating + Scroll-Boosted Hexagonal Blueprint Precision Gear */}
          <div
            data-gsap="scroll-rotate"
            className="pointer-events-none absolute top-1/2 right-4 hidden -translate-y-1/2 lg:block"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 240 240"
              fill="none"
              className="animate-slow-spin h-80 w-80 text-[#D6AF38]/[0.11]"
            >
              <polygon
                points="120,12 214,66 214,174 120,228 26,174 26,66"
                stroke="currentColor"
                strokeWidth="2"
              />
              <polygon
                points="120,38 191,79 191,161 120,202 49,161 49,79"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="8 6"
              />
              <circle cx="120" cy="120" r="46" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="120" cy="120" r="14" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.06fr_0.94fr]">
            {/* Left Copy */}
            <div data-gsap="scroll-title" className="will-change-transform">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6AF38]">
                <span className="h-[1.5px] w-7 bg-[#D6AF38]" aria-hidden="true" />
                Contractor &amp; Project Desk
              </span>
              <h2 className="mt-4 font-display text-3xl font-medium leading-[1.06] text-white sm:text-5xl">
                Get the latest{" "}
                <em className="font-display italic font-normal text-[#D6AF38]">
                  price list
                </em>{" "}
                today.
              </h2>
              <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-white/80">
                Share your carpenter&apos;s hardware list, window &amp; false
                ceiling BOQ, or home renovation checklist for itemized
                wholesale &amp; retail rates and same-day Guwahati pickup.
              </p>

              {/* Direct Call Pill */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.a
                  href={BUSINESS_INFO.contact.phoneHref}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.08] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.06em] text-white backdrop-blur-sm transition-colors hover:border-[#D6AF38] hover:text-[#D6AF38]"
                >
                  <Phone className="h-4 w-4 text-[#D6AF38]" aria-hidden="true" />
                  <span>Direct Counter: {BUSINESS_INFO.contact.phoneDisplay}</span>
                </motion.a>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#919BA4]">
                  Mon–Sat · 9 AM – 7 PM IST
                </span>
              </div>
            </div>

            {/* Right Interactive Quick-Estimate Card */}
            <div className="relative overflow-hidden rounded-2xl border border-[#D6AF38]/30 bg-[#0B162C]/75 p-5 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.75)] backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#D6AF38]">
                  <span className="h-2 w-2 rounded-full bg-[#D6AF38] animate-pulse" aria-hidden="true" />
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>1-Tap Category Rate Desk</span>
                </span>
                <span className="rounded-full bg-[#E3EFE8] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#1F5139]">
                  No Hidden Fees
                </span>
              </div>

              <p className="mt-2 text-xs text-white/75">
                Tap a hardware department to preview specs and pre-fill your quote:
              </p>

              {/* Gliding layoutId Pill Selector */}
              <div className="mt-3.5 flex flex-wrap gap-2">
                {QUICK_LINES.map((item) => {
                  const active = selected.label === item.label;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setSelected(item)}
                      aria-pressed={active}
                      className={`relative inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.05em] transition-colors ${
                        active
                          ? "border-[#D6AF38] font-semibold text-[#172B4E]"
                          : "border-white/20 bg-white/[0.04] text-white/85 hover:border-[#D6AF38]/60 hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="boq-active-chip"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-[#D6AF38]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        {active && <Check className="h-3 w-3" aria-hidden="true" />}
                        <span>{item.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Live Stocked Specs Readout */}
              <div className="mt-4 min-h-[54px] overflow-hidden rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selected.label}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#D6AF38]">
                      Included in {selected.label}:
                    </p>
                    <p className="mt-0.5 text-xs text-white/90">
                      {selected.specs}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Primary Actions with Shimmer Sweep */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <motion.button
                  type="button"
                  onClick={() => onOpenQuote(selected.label)}
                  whileHover={{ y: -2, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#D6AF38] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#172B4E] shadow-[0_14px_30px_-10px_rgba(214,175,56,0.55)] transition-colors hover:bg-white"
                >
                  <span
                    className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="relative z-10">Get Best Price</span>
                  <ArrowRight
                    className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.button>

                <motion.a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#25D366]/65 bg-[#25D366]/18 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#25D366] hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  <span>WhatsApp Us</span>
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
