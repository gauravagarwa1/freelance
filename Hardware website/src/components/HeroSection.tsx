"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import {
  LadderClimberDiorama,
  RooftopPlumbArtisan,
} from "@/components/HeroLadderDiorama";

export function HeroSection({ onOpenQuote }: { onOpenQuote: () => void }) {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-[#0E1C36] text-white"
    >
      {/* Layer 0: Twilight Sky & Full Dunes Poster Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/poster-dunes-hardware.jpg"
          alt="Sculpted golden dunes with brushed brass architectural door hardware monoliths under twilight navy sky"
          width={1344}
          height={756}
          priority
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E1C36]/70 via-[#0E1C36]/20 to-[#0E1C36]/90" />
      </div>

      {/* Top Film-Poster Billing Header Strip */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-3 px-5 pt-6 sm:px-7 sm:pt-8">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#D6AF38]">
          ULUBARI · GUWAHATI · ASSAM 781008
        </span>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/80">
          WHOLESALE · RETAIL · CONTRACTOR SUPPLY
        </span>
      </div>

      {/* Layer 1 (z-10): Monumental Film-Poster Title BEHIND the Dunes */}
      <div
        data-gsap="poster-title"
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center px-4 pt-6 pb-20 text-center will-change-transform sm:pt-8 sm:pb-28 md:pb-36"
      >
        <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.34em] text-[#D6AF38] sm:mb-4 sm:text-xs">
          DR. B.K. KAKATI ROAD · OPP. GURU NANAK SCHOOL
        </p>
        <h1 className="font-display text-[3.1rem] font-semibold uppercase leading-[0.88] tracking-[-0.03em] text-[#FAF3DB] drop-shadow-[0_12px_36px_rgba(14,28,54,0.65)] sm:text-[5.2rem] md:text-[7rem] lg:text-[8.6rem]">
          <span className="block">
            <span className="relative inline-block">
              AGARWAL
              <RooftopPlumbArtisan />
            </span>
          </span>
          <span className="block text-[#D6AF38]">
            <span className="relative inline-block">
              HARDWARE
              <LadderClimberDiorama />
            </span>
          </span>
        </h1>
      </div>

      {/* Layer 2 (z-20): Foreground Dunes + Brass Hardware Monolith Mask (sits OVER the lower title) */}
      <div
        data-gsap="poster-dunes"
        className="pointer-events-none absolute inset-0 z-20 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/images/poster-dunes-foreground.png"
          alt=""
          width={1344}
          height={756}
          priority
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#0E1C36] via-[#0E1C36]/82 to-transparent" />
      </div>

      {/* Layer 3 (z-30): Thumb-Zone Accessible Actions & Hardware Showcase Footer */}
      <div className="relative z-30 mx-auto w-full max-w-[1240px] px-5 pb-24 sm:px-7 sm:pb-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: Tagline + Thumb-Friendly CTAs */}
          <div>
            <p className="max-w-[50ch] font-display text-xl font-normal leading-snug text-white sm:text-2xl">
              Architectural fittings, aluminium window frames, false ceiling
              grids, modular kitchen hardware &amp; power tools—built for every
              Guwahati project.
            </p>

            {/* Primary CTAs — Large 48px+ Thumb Targets on Mobile */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onOpenQuote}
                className="group inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#D6AF38] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#172B4E] shadow-[0_14px_30px_-10px_rgba(214,175,56,0.6)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-white sm:w-auto"
              >
                <span>Get Best Price</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <a
                href="#catalogue"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full border border-white/30 bg-[#0E1C36]/75 px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#D6AF38] hover:bg-[#172B4E] sm:w-auto"
              >
                <span>Browse Catalogue</span>
              </a>

              <a
                href={BUSINESS_INFO.contact.phoneHref}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#D6AF38]/45 bg-white/10 px-5 py-3 font-mono text-xs font-semibold tracking-[0.06em] text-[#FAF3DB] backdrop-blur-md transition-colors hover:bg-[#D6AF38] hover:text-[#172B4E] sm:w-auto"
              >
                <Phone className="h-3.5 w-3.5 text-[#D6AF38]" aria-hidden="true" />
                <span>{BUSINESS_INFO.contact.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/15 pt-4 font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/80">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#D6AF38]" aria-hidden="true" />
                <span>Genuine Brands · Bulk &amp; Retail</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#5EEAD4]" aria-hidden="true" />
                <span>Upfront GST Billing · No Hidden Charges</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#D6AF38]" aria-hidden="true" />
                <span>Mon–Sat · 9 AM – 7 PM</span>
              </span>
            </div>
          </div>

          {/* Right: Compact 4-Item Architectural Hardware Preview Card */}
          <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-white/15 bg-[#0E1C36]/80 p-3 backdrop-blur-md sm:grid-cols-4 lg:grid-cols-2">
            {[
              {
                label: "Window Frames",
                img: "/images/window-frames.jpg",
                alt: "Aluminium sliding window frame sections, friction stays, and handles",
              },
              {
                label: "False Ceiling",
                img: "/images/false-ceiling.jpg",
                alt: "Galvanized GI ceiling grid channels, gypsum board, and WPC louver",
              },
              {
                label: "Mortice Sets",
                img: "/images/mortice-handles.jpg",
                alt: "Architectural brushed bronze mortice door handle set",
              },
              {
                label: "Soft-Close Slides",
                img: "/images/soft-close-channels.jpg",
                alt: "Telescopic stainless steel soft-close drawer channels",
              },
            ].map((tile) => (
              <a
                key={tile.label}
                href="#catalogue"
                className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] p-2 transition-colors hover:border-[#D6AF38]/60 hover:bg-white/[0.12]"
              >
                <Image
                  src={tile.img}
                  alt={tile.alt}
                  width={56}
                  height={56}
                  className="h-11 w-11 shrink-0 rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="font-mono text-[10px] font-semibold uppercase leading-tight tracking-[0.06em] text-white/90">
                  {tile.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
