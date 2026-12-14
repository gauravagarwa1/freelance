import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";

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
    <div className="min-h-screen bg-[#F7F8FA] text-[#172B4E]">
      <header className="border-b border-[#172B4E]/12 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[960px] items-center justify-between gap-4 px-5 py-4 sm:px-7">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/agarwal-logo-mark.png"
              alt="Agarwal Hardware Logo"
              width={38}
              height={42}
              className="h-9 w-auto object-contain"
            />
            <span className="font-display text-lg font-bold text-[#172B4E]">
              AGARWAL <span className="text-[#9C7614]">HARDWARE</span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#172B4E]/20 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#172B4E] hover:border-[#D6AF38] hover:bg-[#172B4E] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[960px] px-5 py-12 sm:px-7 sm:py-16">
        <span className="eyebrow-rule">{eyebrow}</span>
        <h1 className="mt-4 font-display text-3xl font-medium text-[#172B4E] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.1em] text-[#52606D]">
          Last Updated: {lastUpdated} · {BUSINESS_INFO.legalEntity} · Guwahati, Assam
        </p>

        <article className="mt-10 space-y-8 rounded-[24px] border border-[#172B4E]/12 bg-white p-6 text-[15px] leading-relaxed text-[#3D4C63] shadow-sm sm:p-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-[#172B4E] [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5">
          {children}
        </article>

        <nav
          aria-label="Legal documents"
          className="mt-8 flex flex-wrap gap-4 font-mono text-xs uppercase tracking-[0.08em] text-[#52606D]"
        >
          <Link href="/privacy-policy" className="hover:text-[#172B4E] underline underline-offset-4">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="hover:text-[#172B4E] underline underline-offset-4">
            Terms &amp; Conditions
          </Link>
          <Link href="/refund-cancellation" className="hover:text-[#172B4E] underline underline-offset-4">
            Refund &amp; Cancellation
          </Link>
        </nav>
      </main>
    </div>
  );
}
