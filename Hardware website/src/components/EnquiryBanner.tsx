"use client";

import { useState } from "react";
import { ArrowRight, Check, Phone, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

const QUICK_LINES = [
  "Channels & Slides",
  "Hydraulic Hinges",
  "Mortice Handles",
  "Modular Kitchen",
  "Plumbing & Sanitary",
  "Power Tools & Screws",
];

export function EnquiryBanner({
  onOpenQuote,
}: {
  onOpenQuote: (categoryTitle?: string) => void;
}) {
  const [selectedLine, setSelectedLine] = useState<string>(QUICK_LINES[0]);

  const waHref = buildWhatsAppUrl(
    `Hello Agarwal Hardware (Ulubari, Guwahati), please share your latest wholesale & retail price list for ${selectedLine}.`
  );

  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <div
          data-gsap="scroll-card"
          className="relative overflow-hidden rounded-[28px] border border-[#D6AF38]/30 bg-gradient-to-br from-[#0E1C36] via-[#172B4E] to-[#0E1C36] px-6 py-10 text-white shadow-[0_32px_70px_-32px_rgba(14,28,54,0.8)] sm:px-12 sm:py-14"
        >
          {/* Ambient Brass & Navy Glows */}
          <div
            className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#D6AF38]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#919BA4]/12 blur-3xl"
            aria-hidden="true"
          />

          {/* Scroll-Rotating Hexagonal Architectural Blueprint SVG */}
          <svg
            data-gsap="scroll-rotate"
            viewBox="0 0 220 220"
            fill="none"
            className="pointer-events-none absolute top-1/2 right-6 hidden h-72 w-72 -translate-y-1/2 text-[#D6AF38]/[0.08] lg:block"
            aria-hidden="true"
          >
            <polygon
              points="110,12 195,61 195,159 110,208 25,159 25,61"
              stroke="currentColor"
              strokeWidth="2"
            />
            <polygon
              points="110,36 174,73 174,147 110,184 46,147 46,73"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle cx="110" cy="110" r="36" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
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
                Share your carpenter&apos;s hardware list, interior BOQ, or home
                renovation checklist for fast itemized wholesale &amp; retail
                rates and same-day Guwahati counter pickup.
              </p>

              {/* Direct Call Pill */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS_INFO.contact.phoneHref}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.08] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.06em] text-white backdrop-blur-sm transition-colors hover:border-[#D6AF38] hover:text-[#D6AF38]"
                >
                  <Phone className="h-4 w-4 text-[#D6AF38]" aria-hidden="true" />
                  <span>Direct Counter: {BUSINESS_INFO.contact.phoneDisplay}</span>
                </a>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#919BA4]">
                  Mon–Sat · 9 AM – 7 PM IST
                </span>
              </div>
            </div>

            {/* Right Interactive Quick-Estimate Card */}
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#D6AF38]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>1-Tap Category Rate Desk</span>
                </span>
                <span className="rounded-full bg-[#E3EFE8] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#1F5139]">
                  No Hidden Fees
                </span>
              </div>

              <p className="mt-2 text-xs text-white/75">
                Pick a hardware line to pre-fill your quote or WhatsApp enquiry:
              </p>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {QUICK_LINES.map((line) => {
                  const active = selectedLine === line;
                  return (
                    <button
                      key={line}
                      type="button"
                      onClick={() => setSelectedLine(line)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.05em] transition-colors ${
                        active
                          ? "border-[#D6AF38] bg-[#D6AF38] font-semibold text-[#172B4E]"
                          : "border-white/20 bg-white/[0.05] text-white/85 hover:border-[#D6AF38]/60 hover:text-white"
                      }`}
                    >
                      {active && <Check className="h-3 w-3" aria-hidden="true" />}
                      <span>{line}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onOpenQuote(selectedLine)}
                  className="group relative inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#D6AF38] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#172B4E] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  <span>Get Best Price</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#25D366]/60 bg-[#25D366]/15 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#25D366] hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366] group-hover:text-white" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
