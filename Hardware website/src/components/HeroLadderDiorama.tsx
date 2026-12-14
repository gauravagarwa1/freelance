"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Miniature craftsman perched atop "AGARWAL" lowering a shimmering golden
 * measuring-tape plumb bob down toward "HARDWARE" to align the monumental sign.
 */
export function RooftopPlumbArtisan() {
  const prefersReduced = useReducedMotion();

  return (
    <span
      className="pointer-events-none absolute -top-[0.26em] -right-[0.08em] z-20 hidden h-[0.95em] w-[0.42em] select-none sm:inline-block"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 84 190"
        className="h-full w-full overflow-visible drop-shadow-[0_6px_14px_rgba(9,19,38,0.65)]"
        fill="none"
      >
        <defs>
          <linearGradient id="tapeGoldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAF3DB" />
            <stop offset="45%" stopColor="#D6AF38" />
            <stop offset="100%" stopColor="#9C7614" />
          </linearGradient>
        </defs>

        {/* Subtle Architectural Dimension Tick Beside Top Serif */}
        <path
          d="M6 52 H74 M6 47 V57 M74 47 V57"
          stroke="#D6AF38"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />

        {/* Swinging Brass Measuring Tape / Plumb Line */}
        <motion.g
          style={{ transformOrigin: "54px 36px" }}
          animate={
            prefersReduced
              ? undefined
              : {
                  rotate: [-2.8, 2.8, -2.8],
                }
          }
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Steel-Brass Tape Ribbon */}
          <line
            x1="54"
            y1="36"
            x2="54"
            y2="164"
            stroke="url(#tapeGoldGrad)"
            strokeWidth="2.4"
          />
          {/* Measurement Hash Marks */}
          {[56, 70, 84, 98, 112, 126, 140, 152].map((tickY) => (
            <line
              key={tickY}
              x1="50"
              y1={tickY}
              x2="54"
              y2={tickY}
              stroke="#FAF3DB"
              strokeOpacity="0.78"
              strokeWidth="1.2"
            />
          ))}
          {/* Glowing Brass Plumb Bob Weight */}
          <polygon
            points="54,179 47,165 61,165"
            fill="#D6AF38"
            stroke="#FAF3DB"
            strokeWidth="1.2"
          />
          <circle cx="54" cy="165" r="3" fill="#FAF3DB" />
        </motion.g>

        {/* Perched Craftsman Silhouette Seated on Letter L */}
        <g transform="translate(18, 6)">
          {/* Dangling Boots */}
          <motion.g
            style={{ transformOrigin: "18px 34px" }}
            animate={prefersReduced ? undefined : { rotate: [-4, 5, -4] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M14 34 L12 46 L16 47 L18 35"
              fill="#172B4E"
              stroke="#919BA4"
              strokeWidth="1"
            />
            <rect x="10" y="45" width="7" height="3.5" rx="1.5" fill="#D6AF38" />
          </motion.g>
          <path
            d="M21 34 L24 45 L28 45 L25 34"
            fill="#0E1C36"
            stroke="#919BA4"
            strokeWidth="1"
          />
          <rect x="23" y="44" width="7" height="3.5" rx="1.5" fill="#D6AF38" />

          {/* Navy Jacket & Safety Vest */}
          <path
            d="M11 21 C11 16, 25 16, 26 21 L27 35 L11 35 Z"
            fill="#172B4E"
            stroke="#FAF3DB"
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />
          <rect x="13" y="21" width="11" height="10" rx="2" fill="#D6AF38" fillOpacity="0.88" />

          {/* Extended Arm Holding Tape Reel */}
          <path
            d="M24 22 L35 28 L33 32 L22 27 Z"
            fill="#FAF3DB"
            fillOpacity="0.92"
          />
          <circle cx="36" cy="30" r="4.5" fill="#0E1C36" stroke="#D6AF38" strokeWidth="1.6" />

          {/* Head + Golden Safety Helmet */}
          <circle cx="19" cy="12" r="5" fill="#F1C27D" />
          <path
            d="M13 11 C13 5, 25 5, 25 11 Z"
            fill="#D6AF38"
            stroke="#FAF3DB"
            strokeWidth="1"
          />
          <rect x="12" y="10.2" width="15" height="2.2" rx="1" fill="#FAF3DB" />
        </g>
      </svg>
    </span>
  );
}

/**
 * Telescopic brushed-aluminium & brass extension ladder leaning against the "E"
 * of "HARDWARE", with an animated craftsman climbing rung-by-rung with a headlamp
 * and wrench to fasten the top architectural serif.
 */
export function LadderClimberDiorama() {
  const prefersReduced = useReducedMotion();

  const rungs = [176, 156, 136, 116, 96, 76, 56, 36];

  return (
    <span
      className="pointer-events-none absolute -bottom-[0.1em] -right-[0.34em] z-20 inline-block h-[1.08em] w-[0.6em] select-none sm:-right-[0.32em]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 215"
        className="h-full w-full overflow-visible drop-shadow-[0_10px_22px_rgba(6,13,27,0.75)]"
        fill="none"
      >
        <defs>
          <linearGradient id="ladderRailGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="55%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="headlampBeam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#FAF3DB" stopOpacity="0.62" />
            <stop offset="65%" stopColor="#D6AF38" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#D6AF38" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="boltGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FAF3DB" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#D6AF38" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D6AF38" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Leaning Ladder + Rungs Tilted -11deg Toward Left ("E" Edge) */}
        <g transform="rotate(-11 55 188)">
          {/* Soft Ground Contact Shadow at Base */}
          <ellipse cx="60" cy="196" rx="28" ry="4.5" fill="#060D1B" fillOpacity="0.55" />

          {/* Twin Brushed-Aluminium Extension Rails */}
          <rect
            x="40"
            y="18"
            width="5"
            height="178"
            rx="2.5"
            fill="url(#ladderRailGrad)"
          />
          <rect
            x="72"
            y="18"
            width="5"
            height="178"
            rx="2.5"
            fill="url(#ladderRailGrad)"
          />

          {/* Non-Slip Rubber Stabilizer Feet & Top Grip Caps */}
          <rect x="38.5" y="191" width="8" height="6" rx="2" fill="#0E1C36" stroke="#D6AF38" strokeWidth="1" />
          <rect x="70.5" y="191" width="8" height="6" rx="2" fill="#0E1C36" stroke="#D6AF38" strokeWidth="1" />
          <rect x="39" y="15" width="7" height="5" rx="2" fill="#D6AF38" />
          <rect x="71" y="15" width="7" height="5" rx="2" fill="#D6AF38" />

          {/* Brass Ribbed Rungs */}
          {rungs.map((ry) => (
            <g key={ry}>
              <rect
                x="44"
                y={ry}
                width="29"
                height="4"
                rx="1.5"
                fill="#D6AF38"
              />
              <line
                x1="46"
                y1={ry + 1.2}
                x2="71"
                y2={ry + 1.2}
                stroke="#FAF3DB"
                strokeOpacity="0.7"
                strokeWidth="0.9"
              />
            </g>
          ))}

          {/* Target Brass Fastener Bolt on Upper Letter Serif */}
          <circle cx="30" cy="48" r="16" fill="url(#boltGlow)" />
          <polygon
            points="30,42 35,45 35,51 30,54 25,51 25,45"
            fill="#D6AF38"
            stroke="#FAF3DB"
            strokeWidth="1.1"
          />

          {/* Sparkling Glints When Craftsman Tightens Top Bolt */}
          <motion.g
            animate={
              prefersReduced
                ? { opacity: 0.85 }
                : {
                    opacity: [0, 0, 0, 1, 0.25, 1, 0, 0],
                    scale: [0.5, 0.5, 0.5, 1.15, 0.8, 1.2, 0.5, 0.5],
                  }
            }
            style={{ transformOrigin: "30px 48px" }}
            transition={{
              duration: 9.5,
              times: [0, 0.38, 0.44, 0.5, 0.56, 0.62, 0.68, 1],
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Four-Point Star Sparkles */}
            <path d="M18 38 L19.5 42.5 L24 44 L19.5 45.5 L18 50 L16.5 45.5 L12 44 L16.5 42.5 Z" fill="#FAF3DB" />
            <path d="M40 33 L41 36 L44 37 L41 38 L40 41 L39 38 L36 37 L39 36 Z" fill="#D6AF38" />
          </motion.g>

          {/* Animated Climbing Craftsman Climbing Rung-by-Rung Along the Ladder */}
          <motion.g
            animate={
              prefersReduced
                ? { y: 50 }
                : {
                    y: [130, 110, 90, 70, 50, 50, 90, 130],
                    x: [0, -1, 1, -1, 0, 0, 1, 0],
                  }
            }
            transition={{
              duration: 9.5,
              times: [0, 0.12, 0.24, 0.36, 0.44, 0.68, 0.84, 1],
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Warm Headlamp Light Cone Aimed Upward at the Sign */}
            <polygon points="56,-6 24,-44 76,-48" fill="url(#headlampBeam)" />

            {/* Left Leg (Stepping Cycle) */}
            <motion.g
              style={{ transformOrigin: "54px 30px" }}
              animate={
                prefersReduced
                  ? undefined
                  : {
                      y: [0, -7, 0, -7, 0, 0, -5, 0],
                    }
              }
              transition={{
                duration: 9.5,
                times: [0, 0.12, 0.24, 0.36, 0.44, 0.68, 0.84, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <path
                d="M52 30 L49 46 L54 46 L56 30 Z"
                fill="#172B4E"
                stroke="#919BA4"
                strokeWidth="1"
              />
              <rect x="46.5" y="44" width="8.5" height="4" rx="1.6" fill="#D6AF38" />
            </motion.g>

            {/* Right Leg (Alternating Step Cycle) */}
            <motion.g
              style={{ transformOrigin: "63px 30px" }}
              animate={
                prefersReduced
                  ? undefined
                  : {
                      y: [-6, 0, -6, 0, -2, -2, 0, -6],
                    }
              }
              transition={{
                duration: 9.5,
                times: [0, 0.12, 0.24, 0.36, 0.44, 0.68, 0.84, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <path
                d="M61 30 L64 46 L69 46 L66 30 Z"
                fill="#0E1C36"
                stroke="#919BA4"
                strokeWidth="1"
              />
              <rect x="63.5" y="44" width="8.5" height="4" rx="1.6" fill="#D6AF38" />
            </motion.g>

            {/* Torso: Twilight Navy Overalls + Gold High-Vis Utility Belt */}
            <path
              d="M50 8 C50 3, 67 3, 68 8 L67 31 L50 31 Z"
              fill="#172B4E"
              stroke="#FAF3DB"
              strokeOpacity="0.85"
              strokeWidth="1.2"
            />
            {/* High-Vis Safety Vest Stripes */}
            <rect x="52.5" y="9" width="12.5" height="14" rx="2.5" fill="#D6AF38" />
            <rect x="50" y="25" width="17.5" height="4" rx="1.2" fill="#9C7614" />
            {/* Small Hanging Hardware Pouch */}
            <rect x="65" y="26" width="5" height="6.5" rx="1.5" fill="#FAF3DB" />

            {/* Right Climbing Hand Gripping Rail */}
            <motion.path
              d="M66 10 L75 -2 L78 0 L69 14 Z"
              fill="#FAF3DB"
              stroke="#172B4E"
              strokeWidth="0.8"
              style={{ transformOrigin: "67px 11px" }}
              animate={
                prefersReduced
                  ? undefined
                  : {
                      rotate: [-10, 6, -10, 6, 0, 0, 6, -10],
                    }
              }
              transition={{
                duration: 9.5,
                times: [0, 0.12, 0.24, 0.36, 0.44, 0.68, 0.84, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Left Arm + Brass Wrench Reaching Up to Tighten Bolt */}
            <motion.g
              style={{ transformOrigin: "51px 10px" }}
              animate={
                prefersReduced
                  ? { rotate: -18 }
                  : {
                      rotate: [8, -8, 8, -10, -24, -4, -22, 8],
                    }
              }
              transition={{
                duration: 9.5,
                times: [0, 0.12, 0.24, 0.36, 0.48, 0.56, 0.64, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <path
                d="M52 10 L41 -4 L44 -6 L55 8 Z"
                fill="#FAF3DB"
                stroke="#172B4E"
                strokeWidth="0.8"
              />
              {/* Miniature Brass Spanner / Wrench */}
              <path
                d="M42 -5 L34 -16 L36 -18 L44 -7 Z"
                fill="#CBD5E1"
                stroke="#172B4E"
                strokeWidth="0.7"
              />
              <circle cx="34.5" cy="-17" r="3" fill="#D6AF38" />
            </motion.g>

            {/* Head + Hard Hat + Illuminated Headlamp */}
            <circle cx="58.5" cy="0" r="5.4" fill="#F1C27D" />
            <path
              d="M52 -1 C52 -8, 65 -8, 65 -1 Z"
              fill="#D6AF38"
              stroke="#FAF3DB"
              strokeWidth="1"
            />
            <rect x="50.5" y="-2" width="16" height="2.4" rx="1.2" fill="#FAF3DB" />
            {/* Headlamp Lens */}
            <circle cx="54" cy="-4.5" r="2.2" fill="#FAF3DB" />
          </motion.g>
        </g>
      </svg>
    </span>
  );
}
