"use client";

import * as React from "react";
import { Sparkles } from "lucide-react";
import { school } from "@/data/school";

/**
 * Interactive layered CSS-3D sunrise over Kanyakumari's three seas.
 * Features pointer-driven 3D perspective tilt, dynamic specular glass sheen,
 * rotating golden orbital arcs, radiant sunbeams, deep parallax silhouettes,
 * and three floating glassmorphic depth cards. Only transform and opacity animate.
 */
export default function HeroScene() {
  const stage = React.useRef<HTMLDivElement>(null);
  const sheen = React.useRef<HTMLDivElement>(null);
  const frame = React.useRef(0);

  React.useEffect(() => {
    const el = stage.current;
    const glint = sheen.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (still || !fine) return;
    const host = el.parentElement!;

    const apply = (rx: number, ry: number, gx: number, gy: number) => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        if (glint) {
          glint.style.setProperty("--gx", `${gx.toFixed(1)}%`);
          glint.style.setProperty("--gy", `${gy.toFixed(1)}%`);
        }
      });
    };

    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      el.style.transition = "transform 0.22s ease-out";
      apply(-(py - 0.5) * 12, (px - 0.5) * 16, px * 100, py * 100);
    };

    const leave = () => {
      el.style.transition = "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)";
      apply(4, -8, 35, 25);
    };

    const section = host.closest("section") ?? host;
    section.addEventListener("pointermove", move as EventListener, { passive: true });
    section.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame.current);
      section.removeEventListener("pointermove", move as EventListener);
      section.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="relative aspect-[4/5] w-full [perspective:1400px]">
      {/* Soft ambient halo behind the 3D card */}
      <div
        aria-hidden
        className="animate-glow-pulse pointer-events-none absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(circle_at_50%_55%,rgba(235,184,67,0.22),rgba(36,83,214,0.18)_45%,transparent_72%)] blur-2xl"
      />

      <div
        ref={stage}
        className="absolute inset-0 [transform-style:preserve-3d] will-change-transform"
        style={{ transform: "rotateX(4deg) rotateY(-8deg)" }}
      >
        {/* Back orbital frame for extra Z depth */}
        <div
          aria-hidden
          className="absolute -inset-3 rounded-[34px] border border-sunrise-300/20 [transform:translateZ(-32px)]"
        />

        {/* Sky, sunbeams, sun and sea, in one rounded glass frame */}
        <div className="absolute inset-0 overflow-hidden rounded-[28px] border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_60px_120px_-40px_rgba(3,10,30,0.92)]">
          <div className="absolute inset-0 bg-gradient-to-b from-[#07122c] via-[#173585] to-[#efa846]" />

          {/* Rotating radiant sunbeams */}
          <div
            aria-hidden
            className="animate-orbit-slow pointer-events-none absolute top-[58%] left-1/2 size-[170%] -translate-x-1/2 -translate-y-1/2 opacity-25 mix-blend-screen"
            style={{
              background:
                "repeating-conic-gradient(from 0deg, rgba(255,232,163,0.45) 0deg 6deg, transparent 6deg 22.5deg)",
              maskImage: "radial-gradient(circle at center, black 10%, transparent 62%)",
              WebkitMaskImage: "radial-gradient(circle at center, black 10%, transparent 62%)",
            }}
          />

          <div className="animate-glow-pulse absolute inset-0 bg-[radial-gradient(circle_at_50%_68%,rgba(255,214,120,0.62),transparent_55%)]" />

          {/* Stars */}
          <svg aria-hidden viewBox="0 0 400 200" className="absolute inset-x-0 top-0 h-1/3 w-full opacity-80">
            {[
              [30, 40, 1.4], [80, 22, 1.1], [140, 60, 1.5], [210, 30, 1.2], [260, 70, 1.6],
              [320, 26, 1.2], [360, 58, 1.4], [110, 96, 1.0], [300, 110, 1.3], [50, 120, 1.0],
              [175, 42, 0.9], [290, 48, 0.9], [340, 95, 1.1],
            ].map(([cx, cy, r]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="white" opacity={r > 1.3 ? 0.95 : 0.65} />
            ))}
          </svg>

          {/* Subtle golden orbital ring around the horizon sun */}
          <div
            aria-hidden
            className="animate-orbit-rev pointer-events-none absolute top-[58%] left-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-sunrise-200/35"
          />

          {/* Rising sun */}
          <div className="animate-sun-rise absolute top-[50%] left-1/2 size-44 -translate-x-1/2">
            <div className="size-full rounded-full bg-gradient-to-b from-[#fff7dc] via-[#ffd36a] to-[#f19728] shadow-[0_0_90px_36px_rgba(255,196,86,0.58)]" />
          </div>

          {/* Far sea + shimmering reflection */}
          <div className="absolute inset-x-0 top-[66%] bottom-0 bg-gradient-to-b from-[#1a4ea6] via-[#0e2a66] to-[#08173c]" />
          <div className="absolute top-[66%] left-1/2 h-[34%] w-28 -translate-x-1/2 bg-gradient-to-b from-[#ffd978]/85 via-[#f6b143]/35 to-transparent blur-[3px]" />
          <Wave className="top-[64%] h-10 text-[#2a5fc0]/80" speed="22s" />

          {/* Pointer-tracked specular glass sheen overlay */}
          <div
            ref={sheen}
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500"
            style={{
              background:
                "radial-gradient(360px circle at var(--gx, 35%) var(--gy, 25%), rgba(255,255,255,0.28), transparent 58%)",
            }}
          />
        </div>

        {/* Orbital accent ring suspended in front of the sky */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[12%] top-[18%] aspect-square rounded-full border border-white/12 [transform:translateZ(26px)]"
        />

        {/* Landmarks: Vivekananda Rock Memorial and Thiruvalluvar Statue */}
        <div className="absolute inset-x-[8%] top-[49%] h-[22%] [transform:translateZ(46px)]">
          <svg aria-hidden viewBox="0 0 320 120" className="size-full drop-shadow-[0_10px_20px_rgba(3,10,30,0.65)]" preserveAspectRatio="xMidYMax meet">
            <g fill="#081431">
              {/* Rock memorial */}
              <path d="M40 112 C50 96 80 92 110 96 C130 98 142 104 150 112 Z" />
              <rect x="70" y="72" width="48" height="24" />
              <path d="M66 74 L94 58 L122 74 Z" />
              <rect x="88" y="40" width="12" height="20" />
              <path d="M84 42 L94 30 L104 42 Z" />
              {/* Statue on its rock */}
              <path d="M196 112 C204 100 230 96 252 100 C262 102 270 106 276 112 Z" />
              <rect x="222" y="74" width="26" height="26" />
              <rect x="227" y="40" width="16" height="36" rx="5" />
              <circle cx="235" cy="32" r="8" />
            </g>
          </svg>
        </div>

        {/* Near waves */}
        <div className="absolute inset-x-0 bottom-0 h-[30%] overflow-hidden rounded-b-[28px] [transform:translateZ(76px)]">
          <Wave className="bottom-6 h-14 text-[#173f8c]/90" speed="16s" />
          <Wave className="-bottom-1 h-16 text-[#0a1c47]" speed="11s" reverse />
        </div>

        {/* Floating glass card 1: Admissions */}
        <div className="absolute -left-10 bottom-[16%] w-64 [transform:translateZ(136px)]">
          <div className="animate-float-a glass-obsidian rounded-2xl p-5 text-white">
            <div className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-sunrise-300" />
                <span className="relative inline-flex size-2 rounded-full bg-sunrise-400" />
              </span>
              <p className="text-[10.5px] font-semibold tracking-[0.22em] text-sunrise-200 uppercase">Admissions open</p>
            </div>
            <p className="mt-2 font-heading text-3xl leading-none tracking-tight">{school.admissionsYear}</p>
            <p className="mt-1.5 text-[13px] text-white/80">Nursery to Grade 12 · Co-educational</p>
          </div>
        </div>

        {/* Floating glass card 2: Board pill */}
        <div className="absolute -right-6 top-[9%] [transform:translateZ(176px)]">
          <div className="animate-float-b glass-obsidian flex items-center gap-2 rounded-full px-4 py-2.5 text-[11.5px] font-semibold tracking-[0.18em] text-white uppercase">
            <Sparkles aria-hidden className="size-3.5 text-sunrise-300" />
            ICSE · ISC
          </div>
        </div>

        {/* Floating glass card 3: Heritage */}
        <div className="absolute right-4 bottom-[41%] [transform:translateZ(114px)]">
          <div className="animate-float-c glass-obsidian rounded-xl px-4 py-3 text-white">
            <p className="font-heading text-2xl leading-none text-sunrise-200">Since 1980</p>
            <p className="mt-1 text-[11.5px] tracking-wide text-white/80">Kottaram, Kanyakumari</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Wave({ className, speed, reverse }: { className: string; speed: string; reverse?: boolean }) {
  return (
    <div aria-hidden className={`absolute inset-x-0 overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 800 40"
        preserveAspectRatio="none"
        className="h-full w-[200%] fill-current"
        style={{ animation: `wave-x ${speed} linear infinite${reverse ? " reverse" : ""}` }}
      >
        <path d="M0 20 Q50 4 100 20 T200 20 T300 20 T400 20 T500 20 T600 20 T700 20 T800 20 V40 H0 Z" />
      </svg>
    </div>
  );
}
