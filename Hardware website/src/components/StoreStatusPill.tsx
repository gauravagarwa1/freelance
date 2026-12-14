"use client";

import { useEffect, useState } from "react";
import { BUSINESS_INFO } from "@/data/business";

interface IstStatus {
  isOpen: boolean;
  label: string;
}

function computeIstStatus(now: Date): IstStatus {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hourRaw = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const hour = hourRaw === 24 ? 0 : hourRaw;

  const isSunday = weekday === "Sun";
  const isOpen =
    !isSunday &&
    hour >= BUSINESS_INFO.hours.openHourIST &&
    hour < BUSINESS_INFO.hours.closeHourIST;

  return {
    isOpen,
    label: isOpen
      ? "Open Now · Closes 7:00 PM"
      : "Closed for the Day · Opens 9:00 AM",
  };
}

export function StoreStatusPill({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<IstStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(computeIstStatus(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!status) {
    return (
      <span
        className="inline-flex items-center gap-2 rounded-full border border-[#172B4E]/14 bg-[#EDF1F6] px-3 py-1.5 font-mono text-[11px] font-medium tracking-wide text-[#3D4C63] dark:border-white/15 dark:bg-[#132546] dark:text-[#CBD5E1]"
        aria-live="polite"
      >
        <span className="h-2 w-2 rounded-full bg-[#919BA4]" aria-hidden="true" />
        <span>Mon–Sat · 9 AM – 7 PM IST</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium tracking-wide transition-colors ${
        status.isOpen
          ? "border-[#2E6B4E]/25 bg-[#E3EFE8] text-[#1F5139] dark:border-[#34D399]/30 dark:bg-[#2E6B4E]/25 dark:text-[#6EE7B7]"
          : "border-[#D6AF38]/40 bg-[#FAF3DB] text-[#172B4E] dark:border-[#D6AF38]/35 dark:bg-[#16294C] dark:text-[#FAF3DB]"
      } ${compact ? "text-[10px] px-2.5 py-1" : ""}`}
      aria-live="polite"
      title="Live India Standard Time (IST) Store Status"
    >
      <span
        className={`h-2 w-2 shrink-0 rounded-full ${
          status.isOpen ? "bg-[#2E6B4E] animate-pulse" : "bg-[#D6AF38]"
        }`}
        aria-hidden="true"
      />
      <span className="whitespace-nowrap">{status.label}</span>
    </span>
  );
}
