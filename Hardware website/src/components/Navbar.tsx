"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { StoreStatusPill } from "./StoreStatusPill";
import { ThemeToggle } from "./ThemeToggle";
import { BUSINESS_INFO } from "@/data/business";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Blueprint", href: "#blueprint" },
  { label: "Catalogue", href: "#catalogue" },
  { label: "Advantage", href: "#advantage" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenQuote }: { onOpenQuote: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[#172B4E]/12 transition-[background-color,box-shadow] duration-300 dark:border-[#D6AF38]/20 ${
        scrolled
          ? "bg-[#F7F8FA]/92 shadow-[0_10px_30px_-20px_rgba(23,43,78,0.22)] backdrop-blur-md dark:bg-[#091326]/92 dark:shadow-[0_10px_30px_-20px_rgba(0,0,0,0.65)]"
          : "bg-[#F7F8FA]/96 backdrop-blur-md dark:bg-[#091326]/96"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-7">
        {/* Brand Logo Mark + Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus-visible:rounded-lg"
          aria-label="Agarwal Hardware Home"
        >
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-white p-1 shadow-sm ring-1 ring-[#172B4E]/10 dark:ring-[#D6AF38]/30">
            <Image
              src="/images/agarwal-logo-mark.png"
              alt="Agarwal Hardware Logo"
              width={40}
              height={46}
              priority
              className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight text-[#172B4E] dark:text-white sm:text-[1.35rem]">
              AGARWAL{" "}
              <span className="text-[#9C7614] dark:text-[#D6AF38]">
                HARDWARE
              </span>
            </span>
            <span className="mt-1 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#52606D] dark:text-[#94A3B8]">
              ESTD. {BUSINESS_INFO.estdYear} · ULUBARI · GUWAHATI
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 font-mono text-[12px] uppercase tracking-[0.1em] text-[#3D4C63] transition-colors hover:text-[#172B4E] dark:text-[#CBD5E1] dark:hover:text-[#D6AF38] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#D6AF38] after:transition-[width] after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <StoreStatusPill />
          <ThemeToggle />
          <button
            type="button"
            onClick={onOpenQuote}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-[#172B4E] bg-[#172B4E] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.11em] text-white transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#D6AF38] hover:bg-[#D6AF38] hover:text-[#172B4E] dark:border-[#D6AF38] dark:bg-[#D6AF38] dark:text-[#172B4E] dark:hover:bg-white"
          >
            <span>Get Best Price</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#172B4E]/15 bg-white text-[#172B4E] dark:border-[#D6AF38]/30 dark:bg-[#132546] dark:text-[#FAF3DB]"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#172B4E]/12 bg-[#F7F8FA]/98 px-5 py-5 backdrop-blur-md dark:border-[#D6AF38]/20 dark:bg-[#091326]/98 lg:hidden"
        >
          <div className="mb-4">
            <StoreStatusPill compact />
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#172B4E] transition-colors hover:bg-[#EDF1F6] dark:text-[#F5F7FA] dark:hover:bg-[#132546]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#172B4E]/10 pt-4 dark:border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#172B4E] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white dark:bg-[#D6AF38] dark:text-[#172B4E]"
            >
              <span>Get Best Price</span>
              <ArrowRight className="h-4 w-4 text-[#D6AF38] dark:text-[#172B4E]" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
