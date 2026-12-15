"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ExternalLink, MapPin, Phone, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/business";
import type { HardwareCategory } from "@/data/catalogue";
import { useConsent } from "./ConsentProvider";
import { StoreStatusPill } from "./StoreStatusPill";
import { WhatsAppIcon } from "./WhatsAppIcon";

function SocialIconSvg({ id }: { id: string }) {
  switch (id) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
  }
}

export function FooterSection({
  categories,
  onOpenQuote,
}: {
  categories: HardwareCategory[];
  onOpenQuote: () => void;
}) {
  const { thirdPartyEmbeds, enableThirdPartyEmbeds, reopenBanner } =
    useConsent();
  const waHref = buildWhatsAppUrl(
    "Hello Agarwal Hardware (Ulubari, Guwahati), I would like to connect regarding hardware rates."
  );

  return (
    <footer
      id="contact"
      className="mt-10 bg-[#0E1C36] pt-16 pb-28 text-[#F7F8FA] sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        {/* Top Store Location & Consent-Aware Map Panel */}
        <div className="grid grid-cols-1 gap-8 rounded-[24px] border border-white/12 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:items-stretch">
          <div className="flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6AF38]">
                  Visit Our Ulubari Store
                </span>
                <StoreStatusPill compact />
              </div>

              <h2 className="mt-4 font-display text-3xl font-medium text-white sm:text-4xl">
                Agarwal Hardware,{" "}
                <em className="font-display italic font-normal text-[#D6AF38]">
                  Guwahati
                </em>
              </h2>

              <div className="mt-6 space-y-5 divide-y divide-white/10">
                <div className="flex items-start gap-3.5 pt-1">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-[#D6AF38]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#919BA4]">
                      Registered Store &amp; Trade Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-white/90 sm:text-[15px]">
                      <strong>{BUSINESS_INFO.legalEntity}</strong>,{" "}
                      {BUSINESS_INFO.address.line1},{" "}
                      {BUSINESS_INFO.address.line2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <Clock
                    className="mt-1 h-5 w-5 shrink-0 text-[#D6AF38]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#919BA4]">
                      Operating Hours
                    </p>
                    <p className="mt-1 text-sm text-white/90 sm:text-[15px]">
                      {BUSINESS_INFO.hours.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <Phone
                    className="mt-1 h-5 w-5 shrink-0 text-[#D6AF38]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#919BA4]">
                      Trade &amp; Counter Desk
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-white/90">
                      <a
                        href={BUSINESS_INFO.contact.phoneHref}
                        className="font-mono transition-colors hover:text-[#D6AF38]"
                      >
                        Call: {BUSINESS_INFO.contact.phoneDisplay}
                      </a>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#5EEAD4] transition-colors hover:text-[#D6AF38]"
                      >
                        WhatsApp: {BUSINESS_INFO.contact.whatsappDisplay}
                      </a>
                      <a
                        href={`mailto:${BUSINESS_INFO.contact.email}`}
                        className="text-xs text-[#919BA4] transition-colors hover:text-white"
                      >
                        {BUSINESS_INFO.contact.email}
                      </a>
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#D6AF38]/90">
                      GSTIN: {BUSINESS_INFO.gstin} · Estd. {BUSINESS_INFO.estdYear}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={BUSINESS_INFO.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#D6AF38] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#172B4E] transition-colors hover:bg-white"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenQuote}
                className="cursor-pointer rounded-full border border-white/25 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#D6AF38] hover:text-[#D6AF38]"
              >
                Request Price List
              </button>
            </div>
          </div>

          {/* Consent-Gated Google Map */}
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-white/15 bg-[#172B4E] lg:min-h-[340px]">
            {thirdPartyEmbeds ? (
              <iframe
                title="Agarwal Hardware Location on Dr. B.K. Kakati Road, Ulubari, Guwahati"
                src={BUSINESS_INFO.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[280px] w-full border-0 lg:min-h-[340px]"
              />
            ) : (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center p-6 text-center lg:min-h-[340px]">
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#D6AF38]/35 bg-white/8 text-[#D6AF38]">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-4 font-display text-xl font-medium text-white">
                  Dr. B.K. Kakati Road, Ulubari
                </p>
                <p className="mt-1.5 max-w-[38ch] text-xs leading-relaxed text-[#919BA4]">
                  Opposite Guru Nanak School, Guwahati – 781008. Interactive
                  Google Maps embeds load only with your consent.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={enableThirdPartyEmbeds}
                    className="cursor-pointer rounded-full bg-[#D6AF38] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#172B4E] transition-colors hover:bg-white"
                  >
                    Load Interactive Map
                  </button>
                  <a
                    href={BUSINESS_INFO.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-white hover:border-[#D6AF38]"
                  >
                    <span>Open Google Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 4-Column Professional Footer Links Grid */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.55fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3.5">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white p-1.5 shadow-sm">
                <Image
                  src="/images/agarwal-logo-mark.png"
                  alt="Agarwal Hardware Emblem"
                  width={42}
                  height={48}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-bold tracking-tight text-white">
                  AGARWAL <span className="text-[#D6AF38]">HARDWARE</span>
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#919BA4]">
                  ESTD. {BUSINESS_INFO.estdYear} · GUWAHATI
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-white/70">
              Architectural hardware, modular kitchen fittings, locks,
              aluminium profiles, plumbing supplies, and power tools in Ulubari /
              Sarabhati, Guwahati.
            </p>

            {/* Grievance Officer Summary */}
            <div className="mt-5 rounded-xl border border-white/12 bg-white/[0.03] p-4 text-xs text-white/75">
              <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D6AF38]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Grievance Officer (India IT &amp; DPDP Rules)</span>
              </p>
              <p className="mt-1.5 text-white/90">
                {BUSINESS_INFO.grievanceOfficer.name}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#919BA4]">
                {BUSINESS_INFO.grievanceOfficer.email} ·{" "}
                {BUSINESS_INFO.grievanceOfficer.phone}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6AF38]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <a
                  href="#home"
                  className="inline-block transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="inline-block transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                >
                  Why Agarwal Hardware
                </a>
              </li>
              <li>
                <a
                  href="#catalogue"
                  className="inline-block transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                >
                  Product Catalogue
                </a>
              </li>
              <li>
                <a
                  href="#advantage"
                  className="inline-block transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                >
                  The Advantage
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-block transition-[color,padding] duration-300 hover:pl-1.5 hover:text-[#D6AF38]"
                >
                  Manage Catalogue
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6AF38]">
              Policies &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link
                  href="/privacy-policy"
                  className="inline-block transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                >
                  Privacy Policy (DPDP)
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="inline-block transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-cancellation"
                  className="inline-block transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                >
                  Refund &amp; Cancellation
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={reopenBanner}
                  className="cursor-pointer text-left transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                >
                  Cookie Preferences
                </button>
              </li>
              {categories[0] && (
                <li>
                  <a
                    href="#catalogue"
                    className="inline-block transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                  >
                    Browse All {categories.length} Ranges
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6AF38]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <a
                  href={BUSINESS_INFO.contact.phoneHref}
                  className="inline-flex items-center gap-2 font-mono text-xs transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D6AF38]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  <span>WhatsApp ({BUSINESS_INFO.contact.whatsappDisplay})</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="cursor-pointer text-left transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                >
                  Get Best Price
                </button>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-[color,padding] duration-300 hover:pl-1.5 hover:text-white"
                >
                  Ulubari Store Map
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Animated Social Media Icons */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-white/14 pt-7">
          <p className="font-mono text-[11px] tracking-[0.06em] text-[#919BA4]">
            © 2026 {BUSINESS_INFO.legalEntity} · GSTIN {BUSINESS_INFO.gstin} · Estd.{" "}
            {BUSINESS_INFO.estdYear} · Dr. B.K. Kakati Road, Ulubari, Guwahati – 781008
          </p>

          <div className="flex items-center gap-3 pr-0 sm:pr-16">
            {BUSINESS_INFO.socials.map((social) => (
              <motion.a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Agarwal Hardware on ${social.label}`}
                whileHover={{ y: -4, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 380, damping: 20 }}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-[#919BA4] transition-colors duration-300 hover:border-[#D6AF38] hover:bg-[#D6AF38]/12 hover:text-[#D6AF38]"
              >
                <SocialIconSvg id={social.id} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
