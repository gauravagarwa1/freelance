"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GripVertical, Lock, LockOpen, MoveHorizontal } from "lucide-react";
import { LadderClimberDiorama } from "@/components/HeroLadderDiorama";

/**
 * Interactive Architectural 3-Track Aluminium Sliding Window Frame Stage:
 * Visitors can drag either glass sash horizontally (or tap the brass handle /
 * toggle button) to physically slide open the dual window shutters, revealing
 * the monumental sculpted "AGARWAL HARDWARE" name emerging forward from inside
 * the opened frame.
 */
export function ArchitecturalWindowStage() {
  const prefersReduced = useReducedMotion();
  // 1 = wide open (default landing state after sleek entrance slide), 0 = closed over typography
  const [openAmount, setOpenAmount] = useState<number>(1);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    side: "left" | "right";
    startX: number;
    startOpen: number;
    moved: boolean;
  }>({
    active: false,
    side: "right",
    startX: 0,
    startOpen: 1,
    moved: false,
  });

  const isMostlyOpen = openAmount >= 0.55;
  const clearOpeningMm = Math.round(openAmount * 1800);

  const toggleWindow = () => {
    setOpenAmount((prev) => (prev >= 0.5 ? 0 : 1));
  };

  const handlePointerDown = (
    side: "left" | "right",
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      active: true,
      side,
      startX: e.clientX,
      startOpen: openAmount,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    const containerWidth = stageRef.current?.clientWidth ?? 900;
    const halfSpan = Math.max(containerWidth * 0.42, 160);
    const dx = e.clientX - drag.startX;

    if (Math.abs(dx) > 4) {
      drag.moved = true;
    }

    // Left sash opens leftward (-dx), right sash opens rightward (+dx)
    const directionalDelta = drag.side === "left" ? -dx : dx;
    const next = Math.min(
      1,
      Math.max(0, drag.startOpen + directionalDelta / halfSpan)
    );
    setOpenAmount(next);
  };

  const handlePointerUp = () => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    drag.active = false;

    if (!drag.moved) {
      toggleWindow();
      return;
    }

    // Magnetic architectural detent near full open or locked shut
    setOpenAmount((curr) => {
      if (curr > 0.78) return 1;
      if (curr < 0.22) return 0;
      return curr;
    });
  };

  // Left sash translates 0% -> -91%, right sash translates 0% -> +91% (resting neatly inside side pockets)
  const leftX = `${(-openAmount * 91).toFixed(2)}%`;
  const rightX = `${(openAmount * 91).toFixed(2)}%`;
  const titleScale = prefersReduced ? 1 : 0.92 + openAmount * 0.1;
  const titleBlur = prefersReduced ? 0 : (1 - openAmount) * 2.2;
  const titleBrightness = 0.72 + openAmount * 0.34;

  return (
    <div className="relative mx-auto w-full max-w-[1080px] select-none">
      {/* Main Architectural 3-Track Extruded Aluminium Window Frame */}
      <div
        ref={stageRef}
        className="relative overflow-hidden rounded-[22px] border-[3px] border-[#334155]/90 bg-gradient-to-b from-[#081122]/65 via-[#0E1C36]/45 to-[#060D1B]/80 shadow-[0_32px_70px_-20px_rgba(6,13,27,0.85),inset_0_0_0_1px_rgba(214,175,56,0.32)] backdrop-blur-[2px]"
      >
        {/* Top Extruded Aluminium Header Track + 45° Mitre Brass Corner Accents */}
        <div className="relative z-30 flex items-center justify-between border-b border-[#D6AF38]/30 bg-gradient-to-b from-[#172B4E]/95 to-[#0E1C36]/95 px-4 py-2 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                isMostlyOpen
                  ? "bg-[#5EEAD4] shadow-[0_0_10px_#5EEAD4]"
                  : "bg-[#D6AF38] shadow-[0_0_10px_#D6AF38]"
              }`}
            />
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#FAF3DB]/90 sm:text-[10.5px]">
              3-Track Architectural Sliding Frame
            </span>
          </div>

          <span className="hidden items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#D6AF38] sm:inline-flex">
            <MoveHorizontal className="h-3 w-3" aria-hidden="true" />
            <span>Drag Shutters or Tap Handle</span>
          </span>

          {/* Corner 45° Mitered Brass Brackets */}
          <span
            className="pointer-events-none absolute left-0 top-0 h-3.5 w-3.5 border-l-2 border-t-2 border-[#D6AF38]/85"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute right-0 top-0 h-3.5 w-3.5 border-r-2 border-t-2 border-[#D6AF38]/85"
            aria-hidden="true"
          />
        </div>

        {/* Window Interior Reveal Stage */}
        <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden px-4 py-8 sm:min-h-[280px] sm:px-10 sm:py-12 md:min-h-[330px] lg:min-h-[370px]">
          {/* Subtle Warm Backlit Halo Emerging From Opened Window Aperture */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: 0.2 + openAmount * 0.75,
              background:
                "radial-gradient(ellipse 68% 58% at 50% 52%, rgba(214, 175, 56, 0.22) 0%, rgba(14, 28, 54, 0) 75%)",
            }}
            aria-hidden="true"
          />

          {/* Emerging Monumental Typography ("Name Comes Out" on Slide Open) */}
          <motion.div
            className="relative z-10 text-center will-change-transform"
            animate={{
              scale: titleScale,
              filter: `blur(${titleBlur.toFixed(2)}px) brightness(${titleBrightness.toFixed(2)})`,
            }}
            transition={{
              type: "spring",
              stiffness: 175,
              damping: 24,
              mass: 0.85,
            }}
          >
            <h1 className="font-display text-[2.65rem] font-semibold uppercase leading-[0.88] tracking-[-0.03em] text-[#FAF3DB] drop-shadow-[0_14px_34px_rgba(6,13,27,0.75)] sm:text-[4.6rem] md:text-[6.2rem] lg:text-[7.8rem]">
              <span className="block">AGARWAL</span>
              <span className="block">
                <span className="relative inline-block">
                  <span className="bg-gradient-to-b from-[#FAF3DB] via-[#E5C158] to-[#9C7614] bg-clip-text text-transparent">
                    HARDWARE
                  </span>
                  <LadderClimberDiorama />
                </span>
              </span>
            </h1>
          </motion.div>

          {/* LEFT SLIDING GLASS & ALUMINIUM WINDOW SHUTTER */}
          <motion.div
            role="slider"
            tabIndex={0}
            aria-label="Left sliding window shutter — drag or press Enter to open or close"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(openAmount * 100)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleWindow();
              } else if (e.key === "ArrowLeft") {
                setOpenAmount((v) => Math.min(1, v + 0.2));
              } else if (e.key === "ArrowRight") {
                setOpenAmount((v) => Math.max(0, v - 0.2));
              }
            }}
            onPointerDown={(e) => handlePointerDown("left", e)}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            initial={prefersReduced ? false : { x: "-24%" }}
            animate={{ x: leftX }}
            transition={{
              type: "spring",
              stiffness: 145,
              damping: 22,
              mass: 0.95,
            }}
            style={{ touchAction: "pan-y" }}
            className="group/sash absolute inset-y-0 left-0 z-20 flex w-1/2 cursor-grab items-center justify-end border-r-[5px] border-[#919BA4]/80 bg-gradient-to-br from-[#172B4E]/62 via-[#0E1C36]/48 to-[#091326]/68 shadow-[8px_0_32px_rgba(6,13,27,0.65),inset_0_0_0_2px_rgba(255,255,255,0.08)] backdrop-blur-[5px] active:cursor-grabbing"
          >
            {/* Architectural Glass Specular Diagonal Glint */}
            <div
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                background:
                  "linear-gradient(122deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 34%, transparent 36%, transparent 62%, rgba(214,175,56,0.09) 76%, transparent 90%)",
              }}
              aria-hidden="true"
            />
            {/* Horizontal Brass Mullion Bars */}
            <div
              className="pointer-events-none absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-[#D6AF38]/25"
              aria-hidden="true"
            />
            {/* Tactile Vertical Brass Pull Handle on Inner Meeting Stile */}
            <div className="relative z-10 mr-2 flex flex-col items-center gap-1 rounded-full border border-[#D6AF38]/75 bg-[#0E1C36]/92 px-1.5 py-3 shadow-[0_8px_18px_rgba(6,13,27,0.7)] transition-transform duration-200 group-hover/sash:scale-105 sm:mr-3 sm:py-4">
              <span className="h-2.5 w-1 rounded-full bg-[#FAF3DB]" />
              <GripVertical
                className="h-3.5 w-3.5 text-[#D6AF38]"
                aria-hidden="true"
              />
              <span className="h-2.5 w-1 rounded-full bg-[#D6AF38]" />
            </div>
          </motion.div>

          {/* RIGHT SLIDING GLASS & ALUMINIUM WINDOW SHUTTER */}
          <motion.div
            role="slider"
            tabIndex={0}
            aria-label="Right sliding window shutter — drag or press Enter to open or close"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(openAmount * 100)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleWindow();
              } else if (e.key === "ArrowRight") {
                setOpenAmount((v) => Math.min(1, v + 0.2));
              } else if (e.key === "ArrowLeft") {
                setOpenAmount((v) => Math.max(0, v - 0.2));
              }
            }}
            onPointerDown={(e) => handlePointerDown("right", e)}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            initial={prefersReduced ? false : { x: "24%" }}
            animate={{ x: rightX }}
            transition={{
              type: "spring",
              stiffness: 145,
              damping: 22,
              mass: 0.95,
            }}
            style={{ touchAction: "pan-y" }}
            className="group/sash absolute inset-y-0 right-0 z-20 flex w-1/2 cursor-grab items-center justify-start border-l-[5px] border-[#919BA4]/80 bg-gradient-to-bl from-[#172B4E]/62 via-[#0E1C36]/48 to-[#091326]/68 shadow-[-8px_0_32px_rgba(6,13,27,0.65),inset_0_0_0_2px_rgba(255,255,255,0.08)] backdrop-blur-[5px] active:cursor-grabbing"
          >
            {/* Architectural Glass Specular Diagonal Glint */}
            <div
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                background:
                  "linear-gradient(-122deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 34%, transparent 36%, transparent 62%, rgba(214,175,56,0.09) 76%, transparent 90%)",
              }}
              aria-hidden="true"
            />
            {/* Horizontal Brass Mullion Bars */}
            <div
              className="pointer-events-none absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-[#D6AF38]/25"
              aria-hidden="true"
            />
            {/* Tactile Vertical Brass Pull Handle on Inner Meeting Stile */}
            <div className="relative z-10 ml-2 flex flex-col items-center gap-1 rounded-full border border-[#D6AF38]/75 bg-[#0E1C36]/92 px-1.5 py-3 shadow-[0_8px_18px_rgba(6,13,27,0.7)] transition-transform duration-200 group-hover/sash:scale-105 sm:ml-3 sm:py-4">
              <span className="h-2.5 w-1 rounded-full bg-[#FAF3DB]" />
              <GripVertical
                className="h-3.5 w-3.5 text-[#D6AF38]"
                aria-hidden="true"
              />
              <span className="h-2.5 w-1 rounded-full bg-[#D6AF38]" />
            </div>
          </motion.div>
        </div>

        {/* Bottom Extruded 3-Track Sill + Tandem Brass Rollers + One-Tap Shutter Control */}
        <div className="relative z-30 flex flex-wrap items-center justify-between gap-3 border-t border-[#919BA4]/35 bg-gradient-to-b from-[#0E1C36]/95 to-[#060D1B] px-4 py-2.5 sm:px-6">
          {/* Corner 45° Mitered Bottom Brass Brackets */}
          <span
            className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-[#D6AF38]/85"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 border-b-2 border-r-2 border-[#D6AF38]/85"
            aria-hidden="true"
          />

          {/* Left: Track Gauge + Spinning Roller Indicator */}
          <div className="flex items-center gap-3">
            <motion.span
              animate={{ rotate: openAmount * 360 }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              className="flex h-5 w-5 items-center justify-center rounded-full border border-[#D6AF38]/60 bg-[#172B4E]"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6AF38]" />
            </motion.span>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/75 tabular-nums">
              Aperture:{" "}
              <span className="font-semibold text-[#FAF3DB]">
                {clearOpeningMm} mm
              </span>{" "}
              <span className="hidden text-white/45 sm:inline">
                · EPDM Gasket + SS Bearings
              </span>
            </div>
          </div>

          {/* Right: Accessible Slide Open / Close Window Toggle Button (44px+ Thumb Target) */}
          <button
            type="button"
            onClick={toggleWindow}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#D6AF38]/60 bg-[#172B4E] px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#FAF3DB] transition-all hover:bg-[#D6AF38] hover:text-[#0E1C36]"
          >
            {isMostlyOpen ? (
              <>
                <Lock className="h-3.5 w-3.5 text-[#D6AF38]" aria-hidden="true" />
                <span>Slide Shut</span>
              </>
            ) : (
              <>
                <LockOpen className="h-3.5 w-3.5 text-[#5EEAD4]" aria-hidden="true" />
                <span>Slide Open</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
