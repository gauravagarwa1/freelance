"use client";

import Image from "next/image";
import {
  CATEGORY_MARQUEE_ITEMS,
  PRODUCT_SHOWCASE_STRIP,
} from "@/data/catalogue";

export function MarqueeRibbons({
  onSelectCategory,
}: {
  onSelectCategory: (categoryId: string) => void;
}) {
  const categoryLoop = [...CATEGORY_MARQUEE_ITEMS, ...CATEGORY_MARQUEE_ITEMS];
  const productLoop = [...PRODUCT_SHOWCASE_STRIP, ...PRODUCT_SHOWCASE_STRIP];

  return (
    <div aria-label="Featured hardware categories and products">
      {/* Ribbon 1: Category Ticker */}
      <div className="marquee-wrapper overflow-hidden border-y border-[#172B4E]/12 bg-[#EDF1F6] py-4 dark:border-[#D6AF38]/20 dark:bg-[#0F1E3A]">
        <div className="marquee-track items-center gap-12">
          {categoryLoop.map((label, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-12 whitespace-nowrap font-display text-lg italic text-[#172B4E] dark:text-[#FAF3DB] sm:text-xl"
            >
              <span>{label}</span>
              <span
                className="text-xs not-italic text-[#9C7614] dark:text-[#D6AF38]"
                aria-hidden="true"
              >
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Ribbon 2: Product Showcase Carousel */}
      <div className="marquee-wrapper overflow-hidden border-b border-[#172B4E]/12 bg-[#F7F8FA] py-7 dark:border-[#D6AF38]/20 dark:bg-[#091326]">
        <div className="marquee-track-slow gap-4 px-2">
          {productLoop.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              onClick={() => onSelectCategory(item.categoryId)}
              className="group w-[166px] shrink-0 cursor-pointer overflow-hidden rounded-xl border border-[#172B4E]/12 bg-white text-left transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#D6AF38] hover:shadow-[0_18px_36px_-24px_rgba(23,43,78,0.35)] dark:border-[#D6AF38]/20 dark:bg-[#0F1E3A] dark:hover:border-[#D6AF38] sm:w-[184px]"
            >
              <div className="relative h-[120px] w-full overflow-hidden bg-gradient-to-br from-[#EDF1F6] to-white dark:from-[#16294C] dark:to-[#0F1E3A]">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={368}
                  height={240}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-[#172B4E]/10 px-3 py-2.5 dark:border-white/10">
                <p className="truncate font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#9C7614] dark:text-[#D6AF38]">
                  {item.category}
                </p>
                <p className="mt-0.5 line-clamp-1 font-sans text-xs font-semibold text-[#172B4E] dark:text-white">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
