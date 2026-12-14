import { TICKER_ITEMS } from "@/data/catalogue";

export function TopTicker() {
  const loopItems = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className="marquee-wrapper relative z-[51] overflow-hidden border-b border-[#D6AF38]/25 bg-[#0E1C36] py-2 text-[#F7F8FA]"
      role="region"
      aria-label="Store announcements"
    >
      <div className="marquee-track items-center gap-8 font-mono text-[11px] uppercase tracking-[0.14em]">
        {loopItems.map((item, index) => (
          <span key={index} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span className="text-[#D6AF38]" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
