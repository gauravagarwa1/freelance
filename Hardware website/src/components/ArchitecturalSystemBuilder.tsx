"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Calculator, Check, Layers, Maximize2, Wrench } from "lucide-react";

interface BuildZone {
  id: string;
  code: string;
  name: string;
  categoryTitle: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  bomItems: string[];
  estimatorKind: "ceiling" | "window" | "kitchen" | "doors";
}

const BUILD_ZONES: BuildZone[] = [
  {
    id: "ceiling",
    code: "01",
    name: "False Ceiling Grid",
    categoryTitle: "False Ceiling Grids, Gypsum & Panels",
    headline: "Suspended GI framing, gypsum & WPC ceiling systems.",
    summary:
      "Everything needed above eye-level: galvanized perimeter L-angles, ceiling sections, main/cross T-grids, 12.5mm gypsum boards, WPC louvers, anchor rods, and black drywall screws.",
    image: "/images/false-ceiling.jpg",
    imageAlt:
      "Galvanized false ceiling GI grid channels, gypsum board corner, and WPC ceiling louver panel",
    bomItems: [
      "GI Perimeter L-Angle & Ceiling Sections (0.45–0.55mm)",
      "Main-T & Cross-T 2×2 Grid Framing",
      "12.5mm Gypsum Boards & Fluted WPC / PVC Louvers",
      "Dash Fasteners, Anchor Rods, Clips & Black Drywall Screws",
    ],
    estimatorKind: "ceiling",
  },
  {
    id: "window",
    code: "02",
    name: "Window Frame System",
    categoryTitle: "Window Frame Systems & Hardware",
    headline: "Sliding & casement aluminium window profiles and locks.",
    summary:
      "Precision extruded 2-track / 3-track aluminium window sections paired with SS 304 friction stays, heavy-duty double rollers, multi-point espagnolette handles, and EPDM weather seals.",
    image: "/images/window-frames.jpg",
    imageAlt:
      "Aluminium sliding window frame sections, SS friction stay hinge, rollers, and handle",
    bomItems: [
      "2-Track & 3-Track Sliding Window Aluminium Sections",
      "SS 304 Casement Friction Stays (8\" to 24\")",
      "Heavy Nylon Bearing Rollers & Mosquito Mesh Tracks",
      "Multi-Point Espagnolette Handles, Touch Locks & EPDM Gaskets",
    ],
    estimatorKind: "window",
  },
  {
    id: "kitchen",
    code: "03",
    name: "Kitchen & Cabinetry",
    categoryTitle: "Modular Kitchen Fittings",
    headline: "Silent tandem boxes, hydraulic hinges & G-profile shutters.",
    summary:
      "Engineered cabinet motion for modular kitchens and wardrobes: 3-fold SS soft-close telescopic channels, 3D clip-on hydraulic hinges, magic corners, and handleless G/C-Gola profiles.",
    image: "/images/kitchen-fittings.jpg",
    imageAlt:
      "Modular kitchen tandem drawer box and stainless steel pull-out magic corner",
    bomItems: [
      "3-Fold Telescopic Soft-Close Channels & Slim Tandem Boxes",
      "3D Clip-On Hydraulic Hinges (0 / 8 / 16 Crank)",
      "SS 304 Magic Corners, Tall Pantries & Bottle Pull-Outs",
      "Aluminium G, J & C-Gola Handleless Profiles",
    ],
    estimatorKind: "kitchen",
  },
  {
    id: "doors",
    code: "04",
    name: "Doors, Locks & Bath",
    categoryTitle: "Locks, Handles & Security",
    headline: "Mortice door security, hydraulic closers & CPVC plumbing.",
    summary:
      "Complete architectural entrance and utility fit-out: solid brass mortice handle sets, dimple-key euro cylinders, EN-3/EN-4 overhead door closers, and CPVC/UPVC plumbing fittings.",
    image: "/images/mortice-handles.jpg",
    imageAlt:
      "Brushed bronze architectural mortice door lever handles and euro cylinder lock",
    bomItems: [
      "Architectural Mortice Lever Sets & Smart Digital Locks",
      "60mm / 70mm Solid Brass Dimple-Key Cylinders",
      "Hydraulic Overhead Door Closers (40–80 kg)",
      "CPVC / UPVC Pipes, Brass Ball Valves & Single-Lever Mixers",
    ],
    estimatorKind: "doors",
  },
];

export function ArchitecturalSystemBuilder({
  onOpenQuoteWithSpec,
}: {
  onOpenQuoteWithSpec: (categoryTitle: string) => void;
}) {
  const [activeId, setActiveId] = useState<string>("ceiling");
  const [areaSqft, setAreaSqft] = useState<number>(180);
  const [windowCount, setWindowCount] = useState<number>(4);

  const zone = BUILD_ZONES.find((z) => z.id === activeId) ?? BUILD_ZONES[0];

  // Quick practical hardware estimator calculations for contractors/homeowners
  const ceilingBoards = Math.max(1, Math.ceil(areaSqft / 24)); // 6x4ft board = 24 sq.ft
  const ceilingSections = Math.max(2, Math.ceil(areaSqft / 22));
  const perimeterAngles = Math.max(2, Math.ceil((Math.sqrt(areaSqft) * 4) / 12));
  const drywallScrews = Math.max(100, Math.ceil(areaSqft * 1.6));

  const windowRollers = windowCount * 4;
  const windowStays = windowCount * 2;
  const windowLocks = windowCount * 2;
  const windowTrackLengths = Math.max(2, Math.ceil(windowCount * 2.5));

  return (
    <section
      id="blueprint"
      className="relative overflow-hidden border-t border-[#172B4E]/12 bg-[#0E1C36] py-14 text-white sm:py-16"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #D6AF38 1px, transparent 1px), linear-gradient(to bottom, #D6AF38 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-7">
        {/* Section Heading */}
        <div
          data-gsap="scroll-title"
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end will-change-transform"
        >
          <div className="max-w-[700px]">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D6AF38]">
              <span className="h-[1.5px] w-7 bg-[#D6AF38]" aria-hidden="true" />
              Interactive Site Hardware Blueprint
            </span>
            <h2 className="mt-4 font-display text-3xl font-medium leading-[1.06] text-white sm:text-5xl">
              From false ceiling to window frames—
              <em className="font-display italic font-normal text-[#D6AF38]">
                every layer stocked.
              </em>
            </h2>
          </div>

          <p className="max-w-[44ch] text-sm leading-relaxed text-white/75 sm:text-base">
            Tap any zone of the room elevation below to inspect stocked
            materials and estimate quantities for your Guwahati site.
          </p>
        </div>

        {/* Thumb-Friendly Zone Tabs */}
        <div
          className="mt-8 flex flex-nowrap gap-2.5 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0"
          role="tablist"
          aria-label="Room architectural hardware zones"
        >
          {BUILD_ZONES.map((z) => {
            const active = z.id === zone.id;
            return (
              <button
                key={z.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(z.id)}
                className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] whitespace-nowrap transition-colors ${
                  active
                    ? "border-[#D6AF38] bg-[#D6AF38] font-semibold text-[#172B4E]"
                    : "border-white/20 bg-white/[0.06] text-white/85 hover:border-[#D6AF38]/60 hover:text-white"
                }`}
              >
                <span className="tabular-nums opacity-75">{z.code}</span>
                <span>{z.name}</span>
              </button>
            );
          })}
        </div>

        {/* Split Blueprint SVG + Active Zone Spec & Material Estimator */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-stretch">
          {/* Left: Interactive Architectural Room Cutaway SVG */}
          <div
            data-gsap="scroll-card"
            className="relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#D6AF38]/30 bg-[#172B4E]/80 p-5 shadow-[0_30px_60px_-32px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-7"
          >
            <div className="flex items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#D6AF38]">
              <span className="inline-flex items-center gap-2">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ELEVATION CUTAWAY · CLICK ZONE PIN</span>
              </span>
              <span className="text-white/60 tabular-nums">
                ACTIVE: {zone.code}
              </span>
            </div>

            <div className="my-4 w-full">
              <svg
                viewBox="0 0 640 390"
                className="h-auto w-full select-none"
                role="img"
                aria-label="Interactive architectural room cutaway showing false ceiling, window frames, modular kitchen, and door hardware zones"
              >
                {/* Outer Architectural Frame */}
                <rect
                  x="24"
                  y="24"
                  width="592"
                  height="342"
                  rx="8"
                  fill="#0E1C36"
                  stroke="#919BA4"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />

                {/* ZONE 01: FALSE CEILING GRID (TOP) */}
                <g
                  onClick={() => setActiveId("ceiling")}
                  className="cursor-pointer"
                >
                  <rect
                    x="36"
                    y="34"
                    width="568"
                    height="68"
                    rx="4"
                    fill={zone.id === "ceiling" ? "rgba(214,175,56,0.22)" : "rgba(255,255,255,0.03)"}
                    stroke={zone.id === "ceiling" ? "#D6AF38" : "#919BA4"}
                    strokeWidth={zone.id === "ceiling" ? "2" : "1"}
                    strokeOpacity={zone.id === "ceiling" ? "1" : "0.45"}
                  />
                  {/* GI Grid & Drop Rods */}
                  {[110, 210, 310, 410, 510].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="24"
                      x2={x}
                      y2="92"
                      stroke={zone.id === "ceiling" ? "#D6AF38" : "#919BA4"}
                      strokeDasharray="4 3"
                      strokeWidth="1.2"
                      strokeOpacity="0.7"
                    />
                  ))}
                  <line
                    x1="44"
                    y1="72"
                    x2="596"
                    y2="72"
                    stroke={zone.id === "ceiling" ? "#D6AF38" : "#919BA4"}
                    strokeWidth="2"
                  />
                  <text
                    x="56"
                    y="58"
                    fill={zone.id === "ceiling" ? "#FAF3DB" : "#919BA4"}
                    fontSize="11"
                    fontFamily="monospace"
                    letterSpacing="1.5"
                  >
                    01 · FALSE CEILING GI GRID · GYPSUM · WPC LOUVERS
                  </text>
                </g>

                {/* ZONE 02: WINDOW FRAME SYSTEM (LEFT-CENTER) */}
                <g
                  onClick={() => setActiveId("window")}
                  className="cursor-pointer"
                >
                  <rect
                    x="48"
                    y="124"
                    width="196"
                    height="156"
                    rx="4"
                    fill={zone.id === "window" ? "rgba(214,175,56,0.2)" : "rgba(255,255,255,0.04)"}
                    stroke={zone.id === "window" ? "#D6AF38" : "#919BA4"}
                    strokeWidth={zone.id === "window" ? "2.2" : "1.2"}
                  />
                  {/* 2-Track Sliding Window Sash + Mullions */}
                  <rect
                    x="60"
                    y="136"
                    width="84"
                    height="132"
                    fill="none"
                    stroke={zone.id === "window" ? "#FAF3DB" : "#919BA4"}
                    strokeWidth="1.3"
                  />
                  <rect
                    x="148"
                    y="136"
                    width="84"
                    height="132"
                    fill="none"
                    stroke={zone.id === "window" ? "#FAF3DB" : "#919BA4"}
                    strokeWidth="1.3"
                  />
                  {/* Espagnolette Handle + Friction Stay Lines */}
                  <rect
                    x="136"
                    y="194"
                    width="5"
                    height="22"
                    rx="2"
                    fill="#D6AF38"
                  />
                  <line
                    x1="152"
                    y1="140"
                    x2="226"
                    y2="202"
                    stroke="#D6AF38"
                    strokeOpacity="0.65"
                    strokeDasharray="4 4"
                    strokeWidth="1.2"
                  />
                  <text
                    x="52"
                    y="300"
                    fill={zone.id === "window" ? "#FAF3DB" : "#919BA4"}
                    fontSize="10.5"
                    fontFamily="monospace"
                    letterSpacing="1"
                  >
                    02 · WINDOW FRAME &amp; STAYS
                  </text>
                </g>

                {/* ZONE 03: MODULAR KITCHEN & CABINETRY (CENTER-RIGHT) */}
                <g
                  onClick={() => setActiveId("kitchen")}
                  className="cursor-pointer"
                >
                  <rect
                    x="266"
                    y="124"
                    width="196"
                    height="218"
                    rx="4"
                    fill={zone.id === "kitchen" ? "rgba(214,175,56,0.2)" : "rgba(255,255,255,0.03)"}
                    stroke={zone.id === "kitchen" ? "#D6AF38" : "#919BA4"}
                    strokeWidth={zone.id === "kitchen" ? "2.2" : "1.2"}
                  />
                  {/* Upper Cabinets + Tandem Drawers */}
                  <rect
                    x="278"
                    y="136"
                    width="82"
                    height="72"
                    fill="none"
                    stroke={zone.id === "kitchen" ? "#FAF3DB" : "#919BA4"}
                    strokeWidth="1.2"
                  />
                  <rect
                    x="368"
                    y="136"
                    width="82"
                    height="72"
                    fill="none"
                    stroke={zone.id === "kitchen" ? "#FAF3DB" : "#919BA4"}
                    strokeWidth="1.2"
                  />
                  {[240, 274, 308].map((y) => (
                    <rect
                      key={y}
                      x="278"
                      y={y}
                      width="172"
                      height="26"
                      rx="2"
                      fill="none"
                      stroke={zone.id === "kitchen" ? "#D6AF38" : "#919BA4"}
                      strokeWidth="1.2"
                    />
                  ))}
                  <text
                    x="274"
                    y="357"
                    fill={zone.id === "kitchen" ? "#FAF3DB" : "#919BA4"}
                    fontSize="10.5"
                    fontFamily="monospace"
                    letterSpacing="1"
                  >
                    03 · KITCHEN &amp; CABINETRY
                  </text>
                </g>

                {/* ZONE 04: DOORS, LOCKS & BATH (FAR RIGHT) */}
                <g
                  onClick={() => setActiveId("doors")}
                  className="cursor-pointer"
                >
                  <rect
                    x="484"
                    y="114"
                    width="112"
                    height="232"
                    rx="4"
                    fill={zone.id === "doors" ? "rgba(214,175,56,0.22)" : "rgba(255,255,255,0.03)"}
                    stroke={zone.id === "doors" ? "#D6AF38" : "#919BA4"}
                    strokeWidth={zone.id === "doors" ? "2.2" : "1.2"}
                  />
                  {/* Door Closer Arm + Mortice Lever */}
                  <line
                    x1="502"
                    y1="126"
                    x2="554"
                    y2="138"
                    stroke="#D6AF38"
                    strokeWidth="2"
                  />
                  <rect
                    x="496"
                    y="218"
                    width="18"
                    height="6"
                    rx="3"
                    fill="#D6AF38"
                  />
                  <circle cx="500" cy="236" r="4" stroke="#D6AF38" strokeWidth="1.5" fill="none" />
                  <text
                    x="486"
                    y="359"
                    fill={zone.id === "doors" ? "#FAF3DB" : "#919BA4"}
                    fontSize="10"
                    fontFamily="monospace"
                    letterSpacing="0.8"
                  >
                    04 · DOORS &amp; BATH
                  </text>
                </g>
              </svg>
            </div>

            <p className="font-mono text-[10.5px] text-[#919BA4]">
              All framing sections, tracks, channels, locks &amp; fasteners available
              for same-day counter pickup on Dr. B.K. Kakati Road, Ulubari.
            </p>
          </div>

          {/* Right: Zone Details + Interactive Material Quantity Estimator */}
          <div
            data-gsap="scroll-card"
            className="flex flex-col justify-between rounded-[24px] border border-white/15 bg-white p-6 text-[#172B4E] shadow-2xl dark:border-[#D6AF38]/30 dark:bg-[#0F1E3A] dark:text-[#F5F7FA] sm:p-8"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <Image
                    src={zone.image}
                    alt={zone.imageAlt}
                    width={72}
                    height={72}
                    className="h-16 w-16 rounded-2xl border border-[#172B4E]/12 object-cover dark:border-[#D6AF38]/25"
                  />
                  <div>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9C7614] dark:text-[#D6AF38]">
                      Zone {zone.code} · {zone.name}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-medium leading-tight text-[#172B4E] dark:text-white">
                      {zone.headline}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#3D4C63] dark:text-[#CBD5E1]">
                {zone.summary}
              </p>

              {/* Zone Bill of Materials Checklist */}
              <ul className="mt-5 space-y-2.5">
                {zone.bomItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-[#172B4E]/10 bg-[#F7F8FA] px-3.5 py-2.5 text-xs font-medium text-[#172B4E] dark:border-white/10 dark:bg-[#16294C] dark:text-[#F5F7FA]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E6B4E] dark:text-[#34D399]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Interactive Estimator for False Ceiling & Window Frames */}
              {zone.estimatorKind === "ceiling" && (
                <div className="mt-5 rounded-2xl border border-[#D6AF38]/45 bg-[#FAF3DB]/65 p-4 dark:bg-[#16294C]/90">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#172B4E] dark:text-[#FAF3DB]">
                      <Calculator className="h-3.5 w-3.5 text-[#9C7614] dark:text-[#D6AF38]" aria-hidden="true" />
                      <span>Quick False Ceiling Estimator</span>
                    </span>
                    <label htmlFor="ceiling-sqft" className="font-mono text-[11px] font-semibold text-[#172B4E] dark:text-white">
                      Area:{" "}
                      <span className="text-[#9C7614] dark:text-[#D6AF38] tabular-nums">{areaSqft} sq.ft</span>
                    </label>
                  </div>
                  <input
                    id="ceiling-sqft"
                    type="range"
                    min={60}
                    max={1200}
                    step={20}
                    value={areaSqft}
                    onChange={(e) => setAreaSqft(Number(e.target.value))}
                    className="mt-3 w-full accent-[#172B4E] dark:accent-[#D6AF38]"
                  />
                  <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px] text-[#172B4E] dark:text-white sm:grid-cols-4">
                    <div className="rounded-lg bg-white px-2.5 py-2 dark:bg-[#091326]">
                      <span className="block text-[9px] text-[#52606D] dark:text-[#94A3B8]">BOARDS</span>
                      <strong className="tabular-nums">~{ceilingBoards} pcs</strong>
                    </div>
                    <div className="rounded-lg bg-white px-2.5 py-2 dark:bg-[#091326]">
                      <span className="block text-[9px] text-[#52606D] dark:text-[#94A3B8]">GI CEILING</span>
                      <strong className="tabular-nums">~{ceilingSections} len</strong>
                    </div>
                    <div className="rounded-lg bg-white px-2.5 py-2 dark:bg-[#091326]">
                      <span className="block text-[9px] text-[#52606D] dark:text-[#94A3B8]">L-PERIMETER</span>
                      <strong className="tabular-nums">~{perimeterAngles} len</strong>
                    </div>
                    <div className="rounded-lg bg-white px-2.5 py-2 dark:bg-[#091326]">
                      <span className="block text-[9px] text-[#52606D] dark:text-[#94A3B8]">SCREWS</span>
                      <strong className="tabular-nums">~{drywallScrews} pcs</strong>
                    </div>
                  </div>
                </div>
              )}

              {zone.estimatorKind === "window" && (
                <div className="mt-5 rounded-2xl border border-[#D6AF38]/45 bg-[#FAF3DB]/65 p-4 dark:bg-[#16294C]/90">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#172B4E] dark:text-[#FAF3DB]">
                      <Maximize2 className="h-3.5 w-3.5 text-[#9C7614] dark:text-[#D6AF38]" aria-hidden="true" />
                      <span>Quick Window Hardware Estimator</span>
                    </span>
                    <label htmlFor="window-count" className="font-mono text-[11px] font-semibold text-[#172B4E] dark:text-white">
                      Windows:{" "}
                      <span className="text-[#9C7614] dark:text-[#D6AF38] tabular-nums">{windowCount} units</span>
                    </label>
                  </div>
                  <input
                    id="window-count"
                    type="range"
                    min={1}
                    max={25}
                    step={1}
                    value={windowCount}
                    onChange={(e) => setWindowCount(Number(e.target.value))}
                    className="mt-3 w-full accent-[#172B4E] dark:accent-[#D6AF38]"
                  />
                  <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px] text-[#172B4E] dark:text-white sm:grid-cols-4">
                    <div className="rounded-lg bg-white px-2.5 py-2 dark:bg-[#091326]">
                      <span className="block text-[9px] text-[#52606D] dark:text-[#94A3B8]">SECTIONS</span>
                      <strong className="tabular-nums">~{windowTrackLengths} len</strong>
                    </div>
                    <div className="rounded-lg bg-white px-2.5 py-2 dark:bg-[#091326]">
                      <span className="block text-[9px] text-[#52606D] dark:text-[#94A3B8]">ROLLERS</span>
                      <strong className="tabular-nums">{windowRollers} pcs</strong>
                    </div>
                    <div className="rounded-lg bg-white px-2.5 py-2 dark:bg-[#091326]">
                      <span className="block text-[9px] text-[#52606D] dark:text-[#94A3B8]">STAYS</span>
                      <strong className="tabular-nums">{windowStays} pairs</strong>
                    </div>
                    <div className="rounded-lg bg-white px-2.5 py-2 dark:bg-[#091326]">
                      <span className="block text-[9px] text-[#52606D] dark:text-[#94A3B8]">LOCKS</span>
                      <strong className="tabular-nums">{windowLocks} sets</strong>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 border-t border-[#172B4E]/10 pt-5 dark:border-white/10">
              <button
                type="button"
                onClick={() => onOpenQuoteWithSpec(zone.categoryTitle)}
                className="group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#172B4E] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D6AF38] hover:text-[#172B4E] dark:bg-[#D6AF38] dark:text-[#091326] dark:hover:bg-white"
              >
                <Wrench className="h-4 w-4 text-[#D6AF38] transition-colors group-hover:text-[#172B4E]" aria-hidden="true" />
                <span>Get Best Price for {zone.name}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
