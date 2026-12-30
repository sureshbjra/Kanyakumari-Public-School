"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Original illustration: the school on the shore at Kanyakumari, the sun rising
 * over the three seas, with the Vivekananda Rock Memorial and the Thiruvalluvar
 * Statue on their rocks in the distance. Layers move at different depths with
 * the mouse (tilt + parallax) for a 3D feel.
 */
export function HeroScene({ scrollY }: { scrollY?: MotionValue<number> }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [9, -9]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-7, 7]);

  const depth = (d: number) => ({
    x: useTransform(sx, [-0.5, 0.5], [-d, d]),
    y: useTransform(sy, [-0.5, 0.5], [-d * 0.6, d * 0.6]),
  });
  /* eslint-disable react-hooks/rules-of-hooks */
  const far = depth(6);
  const mid = depth(14);
  const near = depth(26);
  const front = depth(38);
  /* eslint-enable react-hooks/rules-of-hooks */

  const zero = useMotionValue(0);
  const sunRise = useTransform(scrollY ?? zero, [0, 500], [0, -40]);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === "touch") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="relative [perspective:1200px]">
      <motion.div
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[5/4] w-full overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(10,28,61,0.65)] ring-1 ring-white/40"
      >
        {/* Sky */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1b3d7a] via-[#f7a35a] to-[#ffd9a0]" />
        <motion.div style={far} className="absolute inset-0">
          <svg viewBox="0 0 500 400" className="size-full" aria-hidden>
            <g fill="#fff" opacity=".55">
              <ellipse cx="90" cy="70" rx="46" ry="10" />
              <ellipse cx="120" cy="62" rx="30" ry="9" />
              <ellipse cx="390" cy="92" rx="52" ry="9" />
              <ellipse cx="420" cy="84" rx="26" ry="8" />
            </g>
          </svg>
        </motion.div>

        {/* Sun */}
        <motion.div style={{ x: far.x, y: sunRise }} className="absolute inset-0">
          <svg viewBox="0 0 500 400" className="size-full" aria-hidden>
            <defs>
              <radialGradient id="sun-glow">
                <stop offset="0" stopColor="#fff3c4" />
                <stop offset=".35" stopColor="#ffc268" stopOpacity=".9" />
                <stop offset="1" stopColor="#f9841a" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="sun-disc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffe08a" />
                <stop offset="1" stopColor="#ff8a2a" />
              </linearGradient>
            </defs>
            <motion.circle
              cx="250"
              cy="206"
              r="120"
              fill="url(#sun-glow)"
              animate={reduce ? undefined : { opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <circle cx="250" cy="206" r="46" fill="url(#sun-disc)" />
          </svg>
        </motion.div>

        {/* Sea: three bands for the Arabian Sea, Indian Ocean and Bay of Bengal */}
        <motion.div style={mid} className="absolute inset-x-[-4%] bottom-[-2%] h-[56%]">
          <svg viewBox="0 0 520 230" preserveAspectRatio="none" className="size-full" aria-hidden>
            <rect y="20" width="520" height="210" fill="#1758c2" />
            <path d="M0 20h520v14H0z" fill="#ffd19a" opacity=".45" />
            <rect y="20" width="175" height="210" fill="#1f6fd6" opacity=".55" />
            <rect x="345" y="20" width="175" height="210" fill="#0f3f8f" opacity=".55" />
            <path d="M220 24h60l-6 40h-48z" fill="#ffe1a8" opacity=".55" />
            {[50, 80, 110].map((y, i) => (
              <motion.path
                key={y}
                d={`M0 ${y}c40 -8 80 -8 120 0s80 8 120 0 80 -8 120 0 80 8 120 0 80 -8 120 0`}
                stroke="#b6d6ff"
                strokeOpacity=".5"
                strokeWidth="2"
                fill="none"
                animate={reduce ? undefined : { x: [0, -30, 0] }}
                transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </svg>
        </motion.div>

        {/* Monuments on the rocks */}
        <motion.div style={mid} className="absolute inset-0">
          <svg viewBox="0 0 500 400" className="size-full" aria-hidden>
            {/* Vivekananda Rock Memorial */}
            <g fill="#3b2a4a">
              <path d="M300 214c8-10 40-12 62-6 12 4 20 8 26 14h-96z" />
              <rect x="318" y="190" width="44" height="18" />
              <rect x="314" y="186" width="52" height="5" />
              <path d="M322 186c0-14 10-22 18-22s18 8 18 22z" />
              <rect x="337" y="156" width="6" height="9" />
              <rect x="300" y="198" width="14" height="10" />
              <path d="M298 198l9-10 9 10z" />
              <rect x="364" y="200" width="12" height="9" />
            </g>
            {/* Thiruvalluvar Statue */}
            <g fill="#3b2a4a">
              <path d="M398 222c4-8 22-10 34-6 6 2 10 4 12 6z" />
              <rect x="410" y="196" width="22" height="20" />
              <rect x="406" y="192" width="30" height="5" />
              <path d="M413 192l3-40h10l3 40z" />
              <circle cx="421" cy="146" r="6" />
              <path d="M426 160l8 10-3 2-8-8z" />
            </g>
          </svg>
        </motion.div>

        {/* Birds */}
        <motion.svg
          viewBox="0 0 500 400"
          className="absolute inset-0 size-full"
          aria-hidden
          animate={reduce ? undefined : { x: [0, 14, 0], y: [0, -6, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          <g stroke="#2a2340" strokeWidth="2" fill="none" strokeLinecap="round">
            <path d="M150 120q6-6 12 0q6-6 12 0" />
            <path d="M182 104q4-4 8 0q4-4 8 0" />
            <path d="M130 140q4-4 8 0q4-4 8 0" />
          </g>
        </motion.svg>

        {/* Shore + school building */}
        <motion.div style={near} className="absolute inset-x-[-6%] bottom-[-4%] h-[48%]">
          <svg viewBox="0 0 560 200" preserveAspectRatio="xMidYMax meet" className="size-full" aria-hidden>
            <defs>
              <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffe3b3" />
                <stop offset="1" stopColor="#f3c27d" />
              </linearGradient>
              <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="1" stopColor="#e8eefb" />
              </linearGradient>
            </defs>
            <path d="M0 130c90-26 200-34 300-26s180 12 260-6v102H0z" fill="url(#sand)" />
            {/* palms */}
            <g>
              <path d="M40 140c2-30 6-50 14-70" stroke="#6b4a2b" strokeWidth="5" fill="none" />
              <path d="M54 70c-18-6-34 0-42 10 16-6 28-4 42-10zm0 0c14-14 34-14 44-6-16 0-28 2-44 6zm0 0c-6-16 2-30 14-34-8 12-10 22-14 34zm0 0c20 0 32 10 34 22-10-10-22-14-34-22z" fill="#1f7a4d" />
              <path d="M520 130c-2-26-6-44-12-62" stroke="#6b4a2b" strokeWidth="5" fill="none" />
              <path d="M508 68c16-6 30 0 38 9-14-5-25-4-38-9zm0 0c-12-12-30-12-40-5 14 0 25 2 40 5zm0 0c5-14-2-27-12-30 7 10 9 19 12 30zm0 0c-18 0-29 9-31 20 9-9 20-13 31-20z" fill="#1f7a4d" />
            </g>
            {/* school */}
            <g transform="translate(150 34)">
              <rect x="0" y="54" width="260" height="92" rx="4" fill="url(#wall)" />
              <rect x="0" y="54" width="260" height="10" fill="#133b7c" />
              <path d="M92 54l38-34 38 34z" fill="#13459b" />
              <rect x="104" y="64" width="52" height="82" fill="#f9841a" />
              <circle cx="130" cy="40" r="8" fill="#fff" />
              <path d="M130 34v6l4 3" stroke="#133b7c" strokeWidth="1.6" fill="none" />
              <rect x="118" y="112" width="24" height="34" rx="12" fill="#7c3a10" />
              {[14, 48, 182, 216].map((x) =>
                [76, 106].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="26" height="20" rx="3" fill="#84b9fb" />),
              )}
              {/* flag */}
              <path d="M130 20V-6" stroke="#5b6b85" strokeWidth="2" />
              <g transform="translate(131 -6)">
                <rect width="18" height="4" fill="#ff9933" />
                <rect y="4" width="18" height="4" fill="#ffffff" />
                <rect y="8" width="18" height="4" fill="#138808" />
              </g>
              <text x="130" y="61.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#fff" fontFamily="sans-serif" letterSpacing="1">
                KANYAKUMARI PUBLIC SCHOOL
              </text>
            </g>
          </svg>
        </motion.div>

        {/* Foreground children walking to school */}
        <motion.div style={front} className="absolute inset-x-0 bottom-[3%] h-[16%]">
          <svg viewBox="0 0 500 70" className="size-full" aria-hidden>
            {[
              { x: 92, c: "#1758c2" },
              { x: 112, c: "#f9841a" },
              { x: 384, c: "#13459b" },
            ].map((k, i) => (
              <motion.g
                key={i}
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 0.8 + i * 0.1, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx={k.x} cy="30" r="6" fill="#7a4a2a" />
                <rect x={k.x - 6} y="37" width="12" height="18" rx="5" fill={k.c} />
                <rect x={k.x - 9} y="39" width="5" height="12" rx="2" fill="#e9ac1d" />
                <rect x={k.x - 5} y="54" width="4" height="10" fill="#26324a" />
                <rect x={k.x + 1} y="54" width="4" height="10" fill="#26324a" />
              </motion.g>
            ))}
          </svg>
        </motion.div>

        {/* glossy light */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20" />
      </motion.div>
    </div>
  );
}
