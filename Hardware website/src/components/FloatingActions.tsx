"use client";

import { motion } from "framer-motion";
import { LayoutGrid, Phone, Tag } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingActions({ onOpenQuote }: { onOpenQuote: () => void }) {
  const waHref = buildWhatsAppUrl(
    "Hello Agarwal Hardware (Dr. B.K. Kakati Road, Ulubari), I would like to enquire about hardware rates."
  );

  return (
    <>
      {/* Desktop Left Floating Call Pill (compact Navy + Gold) */}
      <motion.a
        href={BUSINESS_INFO.contact.phoneHref}
        whileHover={{ y: -3, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className="fixed bottom-5 left-5 z-40 hidden items-center gap-2.5 rounded-full border border-[#D6AF38]/40 bg-gradient-to-r from-[#172B4E] to-[#0E1C36] py-2 pr-4 pl-2.5 text-white shadow-[0_14px_30px_-8px_rgba(14,28,54,0.55)] sm:inline-flex"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#D6AF38] text-[#172B4E]">
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="flex flex-col text-left leading-tight">
          <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#D6AF38]">
            Call Counter
          </span>
          <span className="text-xs font-semibold tabular-nums">
            {BUSINESS_INFO.contact.phoneDisplay}
          </span>
        </span>
      </motion.a>

      {/* Desktop Right-Edge Vertical Quote Tab */}
      <motion.button
        type="button"
        onClick={onOpenQuote}
        whileHover={{ x: -3 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        aria-label="Open Request Best Price drawer"
        className="fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 cursor-pointer flex-col items-center gap-2 rounded-l-2xl border border-r-0 border-[#D6AF38]/40 bg-gradient-to-b from-[#172B4E] to-[#0E1C36] px-2.5 py-4 text-white shadow-[-8px_10px_26px_-10px_rgba(14,28,54,0.5)] sm:flex"
      >
        <Tag className="h-4 w-4 text-[#D6AF38]" aria-hidden="true" />
        <span
          className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Get Best Price
        </span>
      </motion.button>

      {/* Desktop Right Animated WhatsApp Logo FAB */}
      <motion.a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Agarwal Hardware"
        whileHover={{ scale: 1.09, y: -3 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 380, damping: 20 }}
        className="group fixed right-6 bottom-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,0.65)] sm:grid"
      >
        <span
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping"
          style={{ animationDuration: "2.8s" }}
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative z-10 h-7 w-7 text-white" />
      </motion.a>

      {/* Mobile Sticky Bottom Thumb-Zone Dock (48px+ touch targets) */}
      <div
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#172B4E]/15 bg-[#F7F8FA]/96 px-2.5 pt-2 pb-[max(0.65rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-15px_rgba(14,28,54,0.25)] backdrop-blur-md sm:hidden"
        role="region"
        aria-label="Thumb-zone quick actions"
      >
        <div className="grid grid-cols-4 gap-1.5">
          <a
            href={BUSINESS_INFO.contact.phoneHref}
            className="inline-flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl border border-[#172B4E]/15 bg-white px-2 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.04em] text-[#172B4E]"
          >
            <Phone className="h-4 w-4 text-[#9C7614]" aria-hidden="true" />
            <span>Call</span>
          </a>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#25D366] px-2 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.04em] text-white"
          >
            <WhatsAppIcon className="h-4 w-4 text-white" />
            <span>WhatsApp</span>
          </a>

          <a
            href="#catalogue"
            className="inline-flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl border border-[#172B4E]/15 bg-white px-2 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.04em] text-[#172B4E]"
          >
            <LayoutGrid className="h-4 w-4 text-[#172B4E]" aria-hidden="true" />
            <span>Range</span>
          </a>

          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex min-h-[46px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl bg-[#172B4E] px-2 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.04em] text-white"
          >
            <Tag className="h-4 w-4 text-[#D6AF38]" aria-hidden="true" />
            <span>Quote</span>
          </button>
        </div>
      </div>
    </>
  );
}
