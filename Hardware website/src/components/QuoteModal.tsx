"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CheckCircle2, Copy, Send, X } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/business";
import type { HardwareCategory } from "@/data/catalogue";
import { WhatsAppIcon } from "./WhatsAppIcon";

const BUYER_ROLES = [
  "Interior Contractor / Carpenter",
  "Builder / Bulk Project",
  "Homeowner / Architect",
  "Retail Counter Enquiry",
];

export function QuoteModal({
  isOpen,
  categories,
  selectedCategories,
  onToggleCategory,
  onClose,
}: {
  isOpen: boolean;
  categories: HardwareCategory[];
  selectedCategories: string[];
  onToggleCategory: (title: string) => void;
  onClose: () => void;
}) {
  const [buyerRole, setBuyerRole] = useState(BUYER_ROLES[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [requirement, setRequirement] = useState("");
  const [consentChecked, setConsentChecked] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const formattedMessage = [
    `Hello ${BUSINESS_INFO.name} (Ulubari, Guwahati),`,
    `Name: ${name.trim() || "Customer"}`,
    `Phone: ${phone.trim() || "Not provided"}`,
    `Buyer Type: ${buyerRole}`,
    `Categories: ${
      selectedCategories.length > 0
        ? selectedCategories.join(", ")
        : "General Hardware Enquiry"
    }`,
    requirement.trim() ? `Requirement: ${requirement.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg("Please enter your name so our counter team can address your quote.");
      return;
    }
    if (phone.trim().replace(/\D/g, "").length < 8) {
      setErrorMsg("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }
    if (!consentChecked) {
      setErrorMsg(
        "Please tick the privacy consent checkbox before submitting your enquiry."
      );
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMsg("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-[#0E1C36]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.99 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-[640px] overflow-y-auto overscroll-contain rounded-t-[28px] border border-[#172B4E]/15 bg-[#F7F8FA] p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl dark:border-[#D6AF38]/30 dark:bg-[#091326] sm:rounded-[24px] sm:p-8"
          >
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[#172B4E]/15 dark:bg-white/20 sm:hidden" aria-hidden="true" />
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close quote request modal"
              className="absolute top-5 right-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#172B4E]/15 bg-white text-[#172B4E] transition-colors hover:border-[#D6AF38] hover:text-[#9C7614] dark:border-white/15 dark:bg-[#132546] dark:text-white dark:hover:border-[#D6AF38]"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="eyebrow-rule">Ulubari Counter Quote Desk</span>
            <h3
              id="quote-modal-title"
              className="mt-3 pr-10 font-display text-2xl font-medium text-[#172B4E] dark:text-white sm:text-3xl"
            >
              Request Best Price
            </h3>
            <p className="mt-1.5 text-sm text-[#3D4C63] dark:text-[#CBD5E1]">
              Select your hardware categories and share your quantities for
              wholesale or retail pricing from Agarwal Hardware.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#2E6B4E]/25 bg-[#E3EFE8]/70 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#2E6B4E]"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-xl font-medium text-[#172B4E]">
                      Quote Enquiry Prepared
                    </h4>
                    <p className="mt-1 text-sm text-[#3D4C63]">
                      Your requirement list is ready. Send it directly on
                      WhatsApp for immediate counter pricing, or copy the
                      summary below.
                    </p>
                  </div>
                </div>

                <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#172B4E]/12 bg-white p-4 font-mono text-xs leading-relaxed text-[#172B4E]">
                  {formattedMessage}
                </pre>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(formattedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-white transition-transform hover:-translate-y-0.5"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-white" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#172B4E]/20 bg-white px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#172B4E] hover:border-[#D6AF38]"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{copied ? "Copied!" : "Copy Summary"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="cursor-pointer px-3 py-2 font-mono text-xs uppercase tracking-[0.08em] text-[#52606D] underline-offset-4 hover:text-[#172B4E] hover:underline"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {/* Category Multi-Select Chips */}
                <div>
                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9C7614]">
                    Product Categories (Optional)
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {categories.map((cat) => {
                      const active = selectedCategories.includes(cat.title);
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => onToggleCategory(cat.title)}
                          aria-pressed={active}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.05em] transition-colors ${
                            active
                              ? "border-[#172B4E] bg-[#172B4E] text-white dark:border-[#D6AF38] dark:bg-[#D6AF38] dark:text-[#091326]"
                              : "border-[#172B4E]/15 bg-white text-[#3D4C63] hover:border-[#D6AF38] dark:border-white/15 dark:bg-[#132546] dark:text-[#CBD5E1]"
                          }`}
                        >
                          {active && <Check className="h-3 w-3 text-[#D6AF38] dark:text-[#091326]" aria-hidden="true" />}
                          <span>{cat.shortTitle}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Buyer Type */}
                <div>
                  <label
                    htmlFor="quote-buyer-role"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9C7614] dark:text-[#D6AF38]"
                  >
                    Order Type
                  </label>
                  <select
                    id="quote-buyer-role"
                    name="buyerRole"
                    value={buyerRole}
                    onChange={(e) => setBuyerRole(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#172B4E]/15 bg-white px-4 py-3 text-sm text-[#172B4E] focus:border-[#D6AF38] focus:outline-none dark:border-white/15 dark:bg-[#132546] dark:text-white"
                  >
                    {BUYER_ROLES.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name + Phone */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9C7614] dark:text-[#D6AF38]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Sharma…"
                      className="mt-1.5 w-full rounded-xl border border-[#172B4E]/15 bg-white px-4 py-3 text-sm text-[#172B4E] placeholder:text-[#919BA4] focus:border-[#D6AF38] focus:outline-none dark:border-white/15 dark:bg-[#132546] dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9C7614] dark:text-[#D6AF38]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 92070 XXXXX…"
                      className="mt-1.5 w-full rounded-xl border border-[#172B4E]/15 bg-white px-4 py-3 text-sm text-[#172B4E] placeholder:text-[#919BA4] focus:border-[#D6AF38] focus:outline-none dark:border-white/15 dark:bg-[#132546] dark:text-white"
                    />
                  </div>
                </div>

                {/* Requirement */}
                <div>
                  <label
                    htmlFor="quote-requirement"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9C7614] dark:text-[#D6AF38]"
                  >
                    Requirement / Item List
                  </label>
                  <textarea
                    id="quote-requirement"
                    name="requirement"
                    rows={3}
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    placeholder="Mention sizes, quantities, or site location in Guwahati…"
                    className="mt-1.5 w-full resize-y rounded-xl border border-[#172B4E]/15 bg-white px-4 py-3 text-sm text-[#172B4E] placeholder:text-[#919BA4] focus:border-[#D6AF38] focus:outline-none dark:border-white/15 dark:bg-[#132546] dark:text-white"
                  />
                </div>

                {/* Transparent Pricing & DPDP Consent Checkbox */}
                <div className="space-y-3 rounded-xl border border-[#172B4E]/12 bg-white p-3.5 dark:border-white/15 dark:bg-[#0F1E3A]">
                  <p className="font-mono text-[10.5px] leading-relaxed text-[#52606D] dark:text-[#94A3B8]">
                    <strong className="text-[#172B4E] dark:text-white">Upfront Pricing:</strong>{" "}
                    Itemized product rates, applicable GST, and any local
                    Guwahati delivery charges are shared clearly before order
                    confirmation. Only essential enquiry details are collected.
                  </p>
                  <label
                    htmlFor="quote-consent"
                    className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#3D4C63] dark:text-[#CBD5E1]"
                  >
                    <input
                      id="quote-consent"
                      name="dpdpConsent"
                      type="checkbox"
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#172B4E]/30 accent-[#172B4E] dark:accent-[#D6AF38]"
                    />
                    <span>
                      I consent to Agarwal Hardware collecting my name, phone
                      number, and requirement strictly to respond to this quote
                      enquiry, in accordance with the{" "}
                      <Link
                        href="/privacy-policy"
                        onClick={resetAndClose}
                        className="font-semibold text-[#172B4E] underline underline-offset-2 hover:text-[#9C7614] dark:text-[#D6AF38]"
                      >
                        Privacy Policy
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/terms-and-conditions"
                        onClick={resetAndClose}
                        className="font-semibold text-[#172B4E] underline underline-offset-2 hover:text-[#9C7614] dark:text-[#D6AF38]"
                      >
                        Terms &amp; Conditions
                      </Link>{" "}
                      (DPDP Act, 2023).
                    </span>
                  </label>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="sticky bottom-0 z-10 -mx-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#172B4E]/12 bg-[#F7F8FA]/95 px-5 pt-3.5 pb-1 backdrop-blur-md sm:static sm:mx-0 sm:border-t-0 sm:bg-transparent sm:px-0 sm:pt-2 sm:pb-0">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#172B4E] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D6AF38] hover:text-[#172B4E]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Quote Request</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(formattedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#2E6B4E]/30 bg-[#E3EFE8] px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1F5139] transition-colors hover:bg-[#25D366] hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    <span>WhatsApp Now</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
