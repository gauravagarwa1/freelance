"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Architectural twilight poster diorama:
 * A slender brushed-titanium & antique-brass extension ladder rises from
 * behind the foreground golden sand dune crest up against the monumental "E"
 * of "HARDWARE". Rendered at true architectural scale (~3.5-storey monoliths),
 * an editorial rim-lit craftsperson silhouette ascends the rungs with a warm
 * inspection beam illuminating the brushed brass surface.
 */
export function LadderClimberDiorama() {
  const prefersReduced = useReducedMotion();

  // Rungs run from deep behind the golden dune ridge (y=278) up to the top serif of "E" (y=26)
  const rungs = [278, 256, 234, 212, 190, 168, 146, 124, 102, 80, 58, 36];

  // Atmospheric golden dust motes drifting across the inspection beam
  const motes = [
    { cx: 18, cy: 38, r: 1.1, delay: 0, dx: -6, dy: -14 },
    { cx: 34, cy: 52, r: 0.9, delay: 1.1, dx: 5, dy: -16 },
    { cx: 24, cy: 76, r: 1.2, delay: 2.2, dx: -4, dy: -12 },
    { cx: 46, cy: 28, r: 0.85, delay: 0.7, dx: 6, dy: -15 },
    { cx: 12, cy: 62, r: 1.0, delay: 1.7, dx: -5, dy: -10 },
  ];

  return (
    <span
      className="pointer-events-none absolute -bottom-[0.85em] -right-[0.38em] z-10 inline-block h-[1.76em] w-[0.72em] select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 130 320"
        className="h-full w-full overflow-visible"
        fill="none"
      >
        <defs>
          {/* Brushed Titanium Rail Gradient */}
          <linearGradient id="archRailGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#64748B" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.75" />
          </linearGradient>

          {/* Antique Brass Rung Gradient */}
          <linearGradient id="archRungGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9C7614" />
            <stop offset="50%" stopColor="#FAF3DB" />
            <stop offset="100%" stopColor="#D6AF38" />
          </linearGradient>

          {/* Soft Volumetric Inspection Lamp Cone */}
          <linearGradient id="lanternConeGrad" x1="0.85" y1="0.9" x2="0.1" y2="0.05">
            <stop offset="0%" stopColor="#FAF3DB" stopOpacity="0.52" />
            <stop offset="45%" stopColor="#D6AF38" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#D6AF38" stopOpacity="0" />
          </linearGradient>

          {/* Ambient Rim Specular Halo */}
          <radialGradient id="lanternCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFBEB" stopOpacity="1" />
            <stop offset="35%" stopColor="#FDE68A" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#D6AF38" stopOpacity="0" />
          </radialGradient>

          {/* Subtle Horizon Shadow Cast Behind Ladder Rails */}
          <linearGradient id="railShadowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#060D1B" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#060D1B" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Minimal Architectural Blueprint Reference Marks Around Upper Serif of "E" */}
        <g opacity="0.5">
          <line
            x1="-14"
            y1="20"
            x2="26"
            y2="20"
            stroke="#D6AF38"
            strokeOpacity="0.45"
            strokeWidth="0.7"
            strokeDasharray="2.5 2.5"
          />
          <circle cx="8" cy="20" r="2.2" stroke="#D6AF38" strokeWidth="0.7" />
          <line x1="8" y1="14" x2="8" y2="26" stroke="#D6AF38" strokeWidth="0.65" />
        </g>

        {/* Grounded Extension Ladder Tilted -10deg Into Upper Serif of "E" */}
        <g transform="rotate(-10 82 305)">
          {/* Soft Cast Shadow Projected Leftward Behind Rails */}
          <rect
            x="56"
            y="18"
            width="2.4"
            height="292"
            fill="url(#railShadowGrad)"
          />
          <rect
            x="80"
            y="18"
            width="2.4"
            height="292"
            fill="url(#railShadowGrad)"
          />

          {/* Twin Slender Brushed-Titanium Rails (Lower ends sink behind z-20 dune ridge) */}
          <rect
            x="61"
            y="14"
            width="3.2"
            height="296"
            rx="1.6"
            fill="url(#archRailGrad)"
          />
          <rect
            x="85"
            y="14"
            width="3.2"
            height="296"
            rx="1.6"
            fill="url(#archRailGrad)"
          />

          {/* Top Architectural Wall-Stoppers */}
          <rect x="60.4" y="12" width="4.4" height="3.2" rx="1" fill="#D6AF38" />
          <rect x="84.4" y="12" width="4.4" height="3.2" rx="1" fill="#D6AF38" />

          {/* Ribbed Brass Rungs */}
          {rungs.map((ry) => (
            <rect
              key={ry}
              x="64"
              y={ry}
              width="21.5"
              height="2.1"
              rx="0.9"
              fill="url(#archRungGrad)"
              opacity="0.94"
            />
          ))}

          {/* Floating Golden Dust Motes Caught in Twilight Light */}
          {!prefersReduced &&
            motes.map((m, idx) => (
              <motion.circle
                key={idx}
                cx={m.cx}
                cy={m.cy}
                r={m.r}
                fill="#FAF3DB"
                animate={{
                  opacity: [0, 0.75, 0],
                  x: [0, m.dx],
                  y: [0, m.dy],
                }}
                transition={{
                  duration: 4.5,
                  delay: m.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}

          {/* GSAP Scroll-Linked Wrapper Elevates Climber Gently as User Scrolls */}
          <g data-gsap="climber-scroll-lift">
            {/* Editorial Backlit Craftsman Silhouette — True Architectural Scale */}
            <motion.g
              animate={
                prefersReduced
                  ? { y: 46 }
                  : {
                      y: [112, 90, 68, 46, 46, 72, 112],
                    }
              }
              transition={{
                duration: 11,
                times: [0, 0.14, 0.28, 0.42, 0.72, 0.88, 1],
                repeat: Infinity,
                ease: [0.45, 0.05, 0.55, 0.95],
              }}
            >
              {/* Volumetric Warm Brass Inspection Light Cone Cast Toward Letter "E" */}
              <motion.polygon
                points="60,22 -4,-24 38,-36"
                fill="url(#lanternConeGrad)"
                animate={
                  prefersReduced
                    ? { opacity: 0.75 }
                    : {
                        opacity: [0.55, 0.65, 0.75, 0.95, 0.78, 0.62, 0.55],
                      }
                }
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Trailing Leg (Lower Foot Stepping Firmly on Rung) */}
              <motion.path
                d="M74 39 L78 51 L75.5 61 L78.5 61.8 L81.8 50.5 L77.5 38.5 Z"
                fill="#071022"
                stroke="#D6AF38"
                strokeOpacity="0.55"
                strokeWidth="0.65"
                strokeLinejoin="round"
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        y: [0, -3, 0, -2, 0, -3, 0],
                      }
                }
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Leading Leg (Bent Knee Ascending Next Rung) */}
              <motion.path
                d="M70 38.5 L64.5 47.5 L66.5 56.5 L69.8 56.5 L68.5 48.2 L73.5 39.5 Z"
                fill="#09152B"
                stroke="#FAF3DB"
                strokeOpacity="0.6"
                strokeWidth="0.65"
                strokeLinejoin="round"
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        y: [-2.5, 0, -2.5, 0, 0, -2, -2.5],
                      }
                }
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Slim Architectural Torso Leaning Slightly Inward */}
              <path
                d="M70 21 C72 18.5, 76.5 19, 78.2 22 L77.5 39 L69.5 39.5 Z"
                fill="#081226"
                stroke="#D6AF38"
                strokeOpacity="0.65"
                strokeWidth="0.75"
                strokeLinejoin="round"
              />

              {/* Gripping Arm Reaching Up Right Ladder Rail */}
              <motion.path
                d="M76.5 22.5 L83.5 14 L85.5 15.2 L78.5 24.5 Z"
                fill="#081226"
                stroke="#FAF3DB"
                strokeOpacity="0.55"
                strokeWidth="0.6"
                style={{ transformOrigin: "77px 23px" }}
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        rotate: [-8, 5, -8, 4, 0, 5, -8],
                      }
                }
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Extended Arm Holding Illuminated Brass Inspection Lantern / Level */}
              <motion.g
                style={{ transformOrigin: "70.5px 22px" }}
                animate={
                  prefersReduced
                    ? { rotate: -6 }
                    : {
                        rotate: [4, -5, 4, -10, -4, 3, 4],
                      }
                }
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              >
                <path
                  d="M71 21.5 L61.5 21 L60.5 23.2 L70.5 24.5 Z"
                  fill="#081226"
                  stroke="#FAF3DB"
                  strokeOpacity="0.68"
                  strokeWidth="0.65"
                />
                {/* Warm Lantern Halo & Brass Core */}
                <circle cx="59.5" cy="22" r="10" fill="url(#lanternCore)" />
                <circle cx="59.5" cy="22" r="2.2" fill="#FFFBEB" />
              </motion.g>

              {/* Sculpted Head & Hard-Hat Brim Rim-Lit by Golden Backlight */}
              <circle
                cx="73.2"
                cy="15.8"
                r="3.2"
                fill="#071022"
                stroke="#D6AF38"
                strokeOpacity="0.65"
                strokeWidth="0.65"
              />
              {/* Sleek Architectural Helmet Crown + Visor */}
              <path
                d="M69 14.5 C69.4 10.6, 76.8 10.6, 77 14.5 Z"
                fill="#0A162D"
                stroke="#FAF3DB"
                strokeOpacity="0.75"
                strokeWidth="0.7"
              />
              <line
                x1="67.5"
                y1="14.6"
                x2="77.8"
                y2="14.9"
                stroke="#FAF3DB"
                strokeWidth="1.15"
                strokeLinecap="round"
              />
            </motion.g>
          </g>
        </g>
      </svg>
    </span>
  );
}
