"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AppWindow,
  ArrowRight,
  ChefHat,
  DoorOpen,
  Droplets,
  Hammer,
  KeyRound,
  Layers,
  PaintBucket,
  PhoneCall,
  Ruler,
  Search,
  SlidersHorizontal,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import type { HardwareCategory } from "@/data/catalogue";

const CATEGORY_ICON_MAP: Record<
  string,
  { icon: typeof Wrench; badgeLabel: string }
> = {
  "window-frame-systems": { icon: AppWindow, badgeLabel: "Frames" },
  "false-ceiling-systems": { icon: Layers, badgeLabel: "Ceiling" },
  "channels-drawer-slides": { icon: SlidersHorizontal, badgeLabel: "Slides" },
  "hinges-door-closers": { icon: DoorOpen, badgeLabel: "Hinges" },
  "modular-kitchen-fittings": { icon: ChefHat, badgeLabel: "Kitchen" },
  "locks-handles-security": { icon: KeyRound, badgeLabel: "Locks" },
  "architectural-profiles": { icon: Ruler, badgeLabel: "Profiles" },
  "plumbing-sanitaryware": { icon: Droplets, badgeLabel: "Plumbing" },
  "power-tools-fasteners": { icon: Hammer, badgeLabel: "Tools" },
  "paints-waterproofing": { icon: PaintBucket, badgeLabel: "Finish" },
};

export function CatalogueSection({
  categories,
  activeCategory,
  onSelectCategoryFilter,
  onExploreCategory,
  onOpenQuote,
}: {
  categories: HardwareCategory[];
  activeCategory: string;
  onSelectCategoryFilter: (id: string) => void;
  onExploreCategory: (category: HardwareCategory) => void;
  onOpenQuote?: () => void;
}) {
  const [query, setQuery] = useState("");

  const filteredCategories = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return categories.filter((cat) => {
      const matchesFilter =
        activeCategory === "all" || cat.id === activeCategory;
      if (!matchesFilter) return false;
      if (!normalized) return true;
      const searchable = [
        cat.title,
        cat.subtitle,
        cat.description,
        ...cat.tags,
        ...cat.popularItems.map((i) => `${i.name} ${i.spec} ${i.finish}`),
      ]
        .join(" ")
        .toLowerCase();
      return searchable.includes(normalized);
    });
  }, [categories, activeCategory, query]);

  return (
    <section
      id="catalogue"
      className="drafting-grid border-t border-[#172B4E]/12 bg-[#EDF1F6]/75 py-14 dark:border-[#D6AF38]/20 dark:bg-[#0D1A33] sm:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#172B4E]/10 pb-8 dark:border-white/10 lg:flex-row lg:items-end">
          <div data-gsap="scroll-title" className="max-w-[680px] will-change-transform">
            <span className="eyebrow-rule">The Agarwal Hardware Range</span>
            <h2 className="mt-3.5 font-display text-3xl font-medium leading-[1.06] text-[#172B4E] dark:text-white sm:text-5xl">
              One wholesale &amp; retail catalogue for{" "}
              <em className="font-display italic font-normal text-[#9C7614] dark:text-[#D6AF38]">
                the entire build.
              </em>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="max-w-[40ch] text-sm leading-relaxed text-[#3D4C63] dark:text-[#CBD5E1] sm:text-base lg:text-right">
              Filter by hardware line or inspect technical specifications across
              our {categories.length} stocked departments.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#D6AF38]/55 bg-[#FAF3DB] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#172B4E] tabular-nums dark:bg-[#16294C] dark:text-[#FAF3DB]">
                {categories.length} Active Ranges
              </span>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-full border border-[#172B4E]/20 bg-white px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#172B4E] transition-colors hover:border-[#D6AF38] hover:bg-[#172B4E] hover:text-white dark:border-[#D6AF38]/30 dark:bg-[#132546] dark:text-[#FAF3DB] dark:hover:bg-[#D6AF38] dark:hover:text-[#091326]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#9C7614] dark:text-[#D6AF38]" aria-hidden="true" />
                <span>Add / Manage Products</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Search + Filter Bar */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#172B4E]/12 bg-white/95 p-4 shadow-[0_12px_30px_-24px_rgba(23,43,78,0.2)] dark:border-[#D6AF38]/20 dark:bg-[#0F1E3A]/95">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex min-w-[240px] flex-1 items-center rounded-full border border-[#172B4E]/15 bg-[#F7F8FA] px-4 py-2.5 focus-within:border-[#D6AF38] focus-within:bg-white dark:border-white/15 dark:bg-[#16294C] dark:focus-within:bg-[#1B325B]">
              <Search
                className="mr-3 h-4 w-4 shrink-0 text-[#9C7614] dark:text-[#D6AF38]"
                aria-hidden="true"
              />
              <label htmlFor="catalogue-search" className="sr-only">
                Search hardware categories, channels, hinges, locks, or plumbing
              </label>
              <input
                id="catalogue-search"
                type="search"
                name="catalogueSearch"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search channels, hydraulic hinges, mortice locks, CPVC…"
                className="w-full bg-transparent text-sm text-[#172B4E] placeholder:text-[#52606D] focus:outline-none dark:text-white dark:placeholder:text-[#94A3B8]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="ml-2 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#52606D] hover:bg-[#EDF1F6] hover:text-[#172B4E] dark:text-[#94A3B8] dark:hover:bg-[#1B325B] dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#52606D] tabular-nums dark:text-[#94A3B8]">
              Showing {filteredCategories.length} of {categories.length} ranges
            </span>
          </div>

          {/* Filter Pills — Thumb-Friendly Horizontal Swipe on Mobile */}
          <div
            className="flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="group"
            aria-label="Filter product range by category"
          >
            <button
              type="button"
              onClick={() => onSelectCategoryFilter("all")}
              aria-pressed={activeCategory === "all"}
              className={`min-h-[44px] shrink-0 cursor-pointer rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.06em] whitespace-nowrap transition-colors ${
                activeCategory === "all"
                  ? "border-[#172B4E] bg-[#172B4E] text-white dark:border-[#D6AF38] dark:bg-[#D6AF38] dark:text-[#091326]"
                  : "border-[#172B4E]/15 bg-[#F7F8FA] text-[#3D4C63] hover:border-[#D6AF38] hover:text-[#172B4E] dark:border-white/15 dark:bg-[#16294C] dark:text-[#CBD5E1] dark:hover:text-white"
              }`}
            >
              All Ranges
            </button>
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategoryFilter(cat.id)}
                  aria-pressed={active}
                  className={`min-h-[44px] shrink-0 cursor-pointer rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.06em] whitespace-nowrap transition-colors ${
                    active
                      ? "border-[#172B4E] bg-[#172B4E] text-white dark:border-[#D6AF38] dark:bg-[#D6AF38] dark:text-[#091326]"
                      : "border-[#172B4E]/15 bg-[#F7F8FA] text-[#3D4C63] hover:border-[#D6AF38] hover:text-[#172B4E] dark:border-white/15 dark:bg-[#16294C] dark:text-[#CBD5E1] dark:hover:text-white"
                  }`}
                >
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Cards Grid */}
        {filteredCategories.length === 0 ? (
          <div className="mt-12 rounded-[22px] border border-dashed border-[#172B4E]/20 bg-white px-6 py-16 text-center dark:border-[#D6AF38]/30 dark:bg-[#0F1E3A]">
            <p className="font-display text-2xl italic text-[#3D4C63] dark:text-[#CBD5E1]">
              No matching hardware category for &ldquo;{query}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[#52606D] dark:text-[#94A3B8]">
              Try clearing your filter or request custom items directly at our
              Ulubari counter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                onSelectCategoryFilter("all");
              }}
              className="mt-5 cursor-pointer rounded-full border border-[#172B4E] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#172B4E] hover:bg-[#172B4E] hover:text-white dark:border-[#D6AF38] dark:text-[#FAF3DB] dark:hover:bg-[#D6AF38] dark:hover:text-[#091326]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {filteredCategories.map((cat) => {
              const iconMeta = CATEGORY_ICON_MAP[cat.id] ?? {
                icon: Wrench,
                badgeLabel: "Hardware",
              };
              const CategoryIcon = iconMeta.icon;

              return (
                <motion.article
                  key={cat.id}
                  data-gsap="scroll-card"
                  layout
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="cat-card group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[22px] border border-[#172B4E]/12 bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-[#D6AF38] hover:shadow-[0_24px_50px_-30px_rgba(23,43,78,0.3)] dark:border-[#D6AF38]/20 dark:bg-[#0F1E3A] sm:p-6"
                >
                  {/* Subtle Background Product Photo on Hover */}
                  <div
                    className="cat-card-photo pointer-events-none absolute inset-0 z-0"
                    aria-hidden="true"
                  >
                    <Image
                      src={cat.image}
                      alt=""
                      width={420}
                      height={420}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Top Content */}
                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-3">
                      <div className="relative">
                        <div className="h-14 w-14 overflow-hidden rounded-xl border border-[#172B4E]/12 bg-[#EDF1F6] dark:border-[#D6AF38]/25 dark:bg-[#16294C]">
                          <Image
                            src={cat.image}
                            alt={cat.title}
                            width={112}
                            height={112}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        {/* Cute Floating Hardware Product Icon Badge */}
                        <span
                          title={iconMeta.badgeLabel}
                          className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-lg border border-[#172B4E]/15 bg-[#FAF3DB] text-[#172B4E] shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:border-[#D6AF38]/40 dark:bg-[#172B4E] dark:text-[#D6AF38]"
                        >
                          <CategoryIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>

                      <div className="flex flex-col items-end gap-1.5">
                        <span className="rounded-md bg-[#FAF3DB] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#172B4E] tabular-nums dark:bg-[#16294C] dark:text-[#D6AF38]">
                          {cat.skuCount}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.06em] text-[#64748B] dark:text-[#94A3B8]">
                          <CategoryIcon className="h-3 w-3 text-[#9C7614] dark:text-[#D6AF38]" aria-hidden="true" />
                          {iconMeta.badgeLabel}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-[1.45rem] font-medium leading-tight text-[#172B4E] dark:text-white">
                      {cat.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-xs font-semibold text-[#9C7614] dark:text-[#D6AF38]">
                      {cat.subtitle}
                    </p>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#3D4C63] dark:text-[#CBD5E1]">
                      {cat.description}
                    </p>
                  </div>

                  {/* Bottom Tags + Explore Button */}
                  <div className="relative z-10 mt-6 border-t border-[#172B4E]/10 pt-4 dark:border-white/10">
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {cat.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#172B4E]/12 bg-[#F7F8FA]/95 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.04em] text-[#3D4C63] dark:border-white/15 dark:bg-[#16294C] dark:text-[#CBD5E1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onExploreCategory(cat)}
                      className="inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#172B4E] transition-colors group-hover:text-[#9C7614] dark:text-[#FAF3DB] dark:group-hover:text-[#D6AF38]"
                    >
                      <span>Explore Range</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })}

            {/* Adaptive 3D Craftsman Mascot & Cute 3D Tools Card — Fills remaining grid columns seamlessly */}
            {(() => {
              const lgRem = filteredCategories.length % 4;
              const lgSpanClass =
                lgRem === 2
                  ? "lg:col-span-2"
                  : lgRem === 1
                    ? "lg:col-span-3"
                    : lgRem === 3
                      ? "lg:col-span-1"
                      : "lg:col-span-4";
              const mdSpanClass =
                filteredCategories.length % 2 === 0
                  ? "md:col-span-2"
                  : "md:col-span-1";
              const isCompact = lgRem === 3;

              return (
                <motion.aside
                  data-gsap="scroll-card"
                  layout
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  aria-label="Hardware Counter Expert & 3D Toolset Desk"
                  className={`group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[22px] border border-[#D6AF38]/40 bg-gradient-to-br from-[#FAF3DB] via-white to-[#EDF1F6] p-6 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-[#D6AF38] hover:shadow-[0_24px_50px_-30px_rgba(23,43,78,0.28)] dark:border-[#D6AF38]/35 dark:from-[#0F1E3A] dark:via-[#16294C] dark:to-[#091326] sm:p-7 ${mdSpanClass} ${lgSpanClass}`}
                >
                  {/* Subtle Architectural Blueprint Accent */}
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#D6AF38]/15 blur-2xl"
                    aria-hidden="true"
                  />

                  <div
                    className={`relative z-10 flex h-full flex-col justify-between gap-6 ${
                      isCompact ? "" : "sm:flex-row sm:items-center"
                    }`}
                  >
                    {/* Left Copy + Cute Tool Chips + CTAs */}
                    <div className={`flex flex-1 flex-col justify-between ${isCompact ? "" : "max-w-md"}`}>
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#172B4E]/15 bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#172B4E] dark:border-[#D6AF38]/35 dark:bg-[#172B4E] dark:text-[#D6AF38]">
                          <Sparkles className="h-3 w-3 text-[#9C7614] dark:text-[#D6AF38]" aria-hidden="true" />
                          <span>Ulubari Counter Desk</span>
                        </span>

                        <h3 className="mt-4 font-display text-[1.55rem] font-medium leading-tight text-[#172B4E] dark:text-white sm:text-[1.75rem]">
                          Need a quick match for your{" "}
                          <span className="italic text-[#9C7614] dark:text-[#D6AF38]">
                            site list?
                          </span>
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#3D4C63] dark:text-[#CBD5E1]">
                          Send your carpenter&rsquo;s list, window frame sizes, or
                          false-ceiling GI grid specs—our counter pairs genuine
                          brands &amp; exact gauges fast.
                        </p>

                        {/* Cute Mini Hardware Icon Chips */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {[
                            { icon: AppWindow, label: "Frames" },
                            { icon: DoorOpen, label: "Hinges" },
                            { icon: KeyRound, label: "Locks" },
                            { icon: Hammer, label: "Tools" },
                          ].map((chip) => {
                            const ChipIcon = chip.icon;
                            return (
                              <span
                                key={chip.label}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[#172B4E]/12 bg-white/85 px-2.5 py-1 font-mono text-[10px] font-medium text-[#172B4E] transition-transform duration-200 group-hover:-translate-y-0.5 dark:border-white/15 dark:bg-[#172B4E]/90 dark:text-[#FAF3DB]"
                              >
                                <ChipIcon className="h-3 w-3 text-[#9C7614] dark:text-[#D6AF38]" aria-hidden="true" />
                                {chip.label}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {/* Mobile Thumb-Friendly Dual Action Buttons */}
                      <div className="mt-6 flex flex-wrap items-center gap-2.5">
                        {onOpenQuote && (
                          <button
                            type="button"
                            onClick={onOpenQuote}
                            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#172B4E] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-white transition-all hover:bg-[#0E1C36] hover:shadow-md dark:bg-[#D6AF38] dark:text-[#091326] dark:hover:bg-[#E7C65E]"
                          >
                            <span>Send Site List</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                        <a
                          href="tel:+919207016976"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#172B4E]/20 bg-white/90 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#172B4E] transition-colors hover:border-[#172B4E] hover:bg-white dark:border-[#D6AF38]/35 dark:bg-[#091326]/70 dark:text-[#FAF3DB] dark:hover:border-[#D6AF38]"
                        >
                          <PhoneCall className="h-3.5 w-3.5 text-[#9C7614] dark:text-[#D6AF38]" aria-hidden="true" />
                          <span>Call Counter</span>
                        </a>
                      </div>
                    </div>

                    {/* Right 3D Mascot & Cute 3D Tools Visual Cluster */}
                    <div
                      className={`relative flex shrink-0 items-center justify-center ${
                        isCompact ? "pt-2" : "sm:w-56 md:w-64"
                      }`}
                    >
                      <div className="relative">
                        <div className="overflow-hidden rounded-2xl border-2 border-[#D6AF38]/50 bg-[#FAF3DB] shadow-md transition-transform duration-500 group-hover:scale-[1.03] dark:border-[#D6AF38]/40 dark:bg-[#16294C]">
                          <Image
                            src="/images/mascot-craftsman-3d.jpg"
                            alt="3D hardware craftsman mascot holding a brass door handle and measuring tape"
                            width={560}
                            height={560}
                            className={`object-cover ${
                              isCompact ? "h-44 w-full" : "h-52 w-52 sm:h-56 sm:w-56"
                            }`}
                          />
                        </div>

                        {/* Floating Cute 3D Toolset Badge */}
                        <div className="absolute -bottom-3 -left-3 h-20 w-20 overflow-hidden rounded-2xl border-2 border-white bg-[#FAF3DB] shadow-lg transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-3 dark:border-[#091326] dark:bg-[#16294C]">
                          <Image
                            src="/images/cute-3d-tools.jpg"
                            alt="3D hardware tool icons including cordless drill, wrench, brass lock, paint roller and hinge"
                            width={400}
                            height={400}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <span className="absolute -right-2 top-3 rounded-full border border-[#172B4E]/15 bg-[#172B4E] px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#FAF3DB] shadow-sm dark:bg-[#D6AF38] dark:text-[#091326]">
                          Mon–Sat · 9–7
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.aside>
              );
            })()}
          </div>
        )}
      </div>
    </section>
  );
}
