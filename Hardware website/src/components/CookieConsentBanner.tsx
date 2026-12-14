"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { useConsent } from "./ConsentProvider";

export function CookieConsentBanner() {
  const { bannerOpen, acceptAll, essentialOnly } = useConsent();

  if (!bannerOpen) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie and privacy consent"
      className="fixed right-3 bottom-24 left-3 z-[85] mx-auto max-w-[820px] rounded-2xl border border-[#172B4E]/18 bg-white/98 p-4 shadow-[0_24px_60px_-20px_rgba(14,28,54,0.38)] backdrop-blur-md dark:border-[#D6AF38]/30 dark:bg-[#0F1E3A]/98 sm:right-4 sm:bottom-6 sm:left-4 sm:p-5"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#EDF1F6] text-[#172B4E] dark:bg-[#16294C]">
            <ShieldCheck className="h-5 w-5 text-[#9C7614] dark:text-[#D6AF38]" aria-hidden="true" />
          </div>
          <div className="text-xs leading-relaxed text-[#3D4C63] dark:text-[#CBD5E1]">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#172B4E] dark:text-white">
              Privacy &amp; Cookie Preferences (DPDP Act, 2023)
            </p>
            <p className="mt-1">
              We use essential browser storage for store hours and enquiry
              features, plus optional third-party embeds (Google Maps). No
              advertising trackers are used.{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#172B4E] underline underline-offset-2 hover:text-[#9C7614] dark:text-[#D6AF38]"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={essentialOnly}
            className="min-h-[44px] flex-1 cursor-pointer rounded-full border border-[#172B4E]/20 bg-[#F7F8FA] px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#172B4E] transition-colors hover:border-[#172B4E] dark:border-white/20 dark:bg-[#16294C] dark:text-white sm:flex-none"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={acceptAll}
            className="min-h-[44px] flex-1 cursor-pointer rounded-full bg-[#172B4E] px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#D6AF38] hover:text-[#172B4E] dark:bg-[#D6AF38] dark:text-[#091326] dark:hover:bg-white sm:flex-none"
          >
            Accept All
          </button>
        </div>
      </div>
    </aside>
  );
}
