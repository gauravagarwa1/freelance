"use client";

import { ArrowRight, Phone } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function EnquiryBanner({ onOpenQuote }: { onOpenQuote: () => void }) {
  const waHref = buildWhatsAppUrl(
    "Hello Agarwal Hardware (Ulubari, Guwahati), please share your latest wholesale & retail price list."
  );

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        <div className="relative overflow-hidden rounded-[26px] border border-[#172B4E] bg-[#172B4E] px-6 py-12 text-white shadow-[0_30px_60px_-32px_rgba(14,28,54,0.75)] sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#D6AF38]/22 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div data-gsap="scroll-title" className="max-w-[640px] will-change-transform">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6AF38]">
                <span className="h-[1.5px] w-7 bg-[#D6AF38]" aria-hidden="true" />
                Contractor &amp; Project Desk
              </span>
              <h2 className="mt-4 font-display text-3xl font-medium leading-[1.08] text-white sm:text-5xl">
                Get the latest{" "}
                <em className="font-display italic font-normal text-[#D6AF38]">
                  price list
                </em>{" "}
                today.
              </h2>
              <p className="mt-4 max-w-[54ch] text-base text-white/80">
                Share your carpenter&apos;s hardware list, interior BOQ, or home
                renovation checklist for fast wholesale &amp; retail rates and
                same-day Guwahati counter pickup.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenQuote}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#D6AF38] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#172B4E] transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-white"
              >
                <span>Get Best Price</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/8 px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#25D366]/20"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={BUSINESS_INFO.contact.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/8 px-6 py-4 font-mono text-xs font-semibold tracking-[0.06em] text-white transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#D6AF38] hover:text-[#D6AF38]"
              >
                <Phone className="h-4 w-4 text-[#D6AF38]" aria-hidden="true" />
                <span>{BUSINESS_INFO.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
