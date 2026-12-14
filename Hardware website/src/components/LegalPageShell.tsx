import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { ThemeToggle } from "./ThemeToggle";

export function LegalPageShell({
  eyebrow,
  title,
  lastUpdated,
  children,
}: {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#172B4E] transition-colors duration-300 dark:bg-[#091326] dark:text-[#F5F7FA]">
      <header className="border-b border-[#172B4E]/12 bg-white/95 backdrop-blur-md dark:border-[#D6AF38]/20 dark:bg-[#091326]/95">
        <div className="mx-auto flex max-w-[960px] items-center justify-between gap-4 px-5 py-4 sm:px-7">
          <Link href="/" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-white p-1 shadow-sm ring-1 ring-[#172B4E]/10">
              <Image
                src="/images/agarwal-logo-mark.png"
                alt="Agarwal Hardware Logo"
                width={38}
                height={42}
                className="h-8 w-auto object-contain"
              />
            </div>
            <span className="font-display text-lg font-bold text-[#172B4E] dark:text-white">
              AGARWAL <span className="text-[#9C7614] dark:text-[#D6AF38]">HARDWARE</span>
            </span>
          </Link>
          <div className="flex items-center gap-2.5">
            <ThemeToggle compact />
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#172B4E]/20 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#172B4E] hover:border-[#D6AF38] hover:bg-[#172B4E] hover:text-white dark:border-[#D6AF38]/30 dark:bg-[#132546] dark:text-white dark:hover:bg-[#D6AF38] dark:hover:text-[#091326]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[960px] px-5 py-12 sm:px-7 sm:py-16">
        <span className="eyebrow-rule">{eyebrow}</span>
        <h1 className="mt-4 font-display text-3xl font-medium text-[#172B4E] dark:text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.1em] text-[#52606D] dark:text-[#94A3B8]">
          Last Updated: {lastUpdated} · {BUSINESS_INFO.legalEntity} · Guwahati, Assam
        </p>

        <article className="mt-10 space-y-8 rounded-[24px] border border-[#172B4E]/12 bg-white p-6 text-[15px] leading-relaxed text-[#3D4C63] shadow-sm dark:border-[#D6AF38]/20 dark:bg-[#0F1E3A] dark:text-[#CBD5E1] sm:p-10 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-[#172B4E] dark:[&_h2]:text-white [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}
        </article>

        <nav
          aria-label="Legal documents"
          className="mt-8 flex flex-wrap gap-4 font-mono text-xs uppercase tracking-[0.08em] text-[#52606D] dark:text-[#94A3B8]"
        >
          <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-[#172B4E] dark:hover:text-[#D6AF38]">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="underline underline-offset-4 hover:text-[#172B4E] dark:hover:text-[#D6AF38]">
            Terms &amp; Conditions
          </Link>
          <Link href="/refund-cancellation" className="underline underline-offset-4 hover:text-[#172B4E] dark:hover:text-[#D6AF38]">
            Refund &amp; Cancellation
          </Link>
        </nav>
      </main>
    </div>
  );
}
