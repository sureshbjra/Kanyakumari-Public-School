"use client";

import * as React from "react";
import { Photo } from "../ui/photo";

/**
 * ONE unified full-bleed 3D Hero stage combining:
 * 1. Back layer (deep Z): luminous sunrise gradient, rotating golden sunbeams,
 *    counter-tilted 3D orbital rings, glowing sun sphere & constellation sky.
 * 2. Front monument layer: the real Kanyakumari Vivekananda Rock Memorial &
 *    Thiruvalluvar Statue photo blended with `mix-blend-multiply` so both dark
 *    monuments remain razor-sharp IN FRONT of the spinning 3D layers while the
 *    sky stays radiant and animated directly behind them.
 *
 * Moving the pointer shifts both layers in subtle opposite 3D depth for a true
 * cinematic parallax feel.
 */
export default function HeroScene() {
  const skyLayer = React.useRef<HTMLDivElement>(null);
  const photoLayer = React.useRef<HTMLDivElement>(null);
  const frame = React.useRef(0);

  React.useEffect(() => {
    const sky = skyLayer.current;
    const photo = photoLayer.current;
    if (!sky || !photo) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (still || !fine) return;

    const section = sky.closest("section") ?? sky.parentElement!;

    const apply = (nx: number, ny: number, smooth: boolean) => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const tr = smooth
          ? "transform 1.15s cubic-bezier(0.22, 1, 0.36, 1)"
          : "transform 0.28s ease-out";
        sky.style.transition = tr;
        photo.style.transition = tr;
        // Back 3D sky swings slightly further and tilts in perspective
        sky.style.transform = `translate3d(${(-nx * 28).toFixed(1)}px, ${(-ny * 18).toFixed(1)}px, 0) rotateX(${(-ny * 7).toFixed(2)}deg) rotateY(${(nx * 9).toFixed(2)}deg)`;
        // Foreground Vivekananda Rock Memorial & Statue glide subtly opposite for stereoscopic depth
        photo.style.transform = `scale(1.06) translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 6).toFixed(1)}px, 0)`;
      });
    };

    const move = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      apply(nx, ny, false);
    };

    const leave = () => apply(0, 0, true);

    section.addEventListener("pointermove", move as EventListener, { passive: true });
    section.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame.current);
      section.removeEventListener("pointermove", move as EventListener);
      section.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden [perspective:1200px]"
    >
      {/* Base luminous sunset canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 62% at 50% 38%, #fffdf5 0%, #ffe6ad 30%, #f3c16e 62%, #b7c8ee 100%)",
        }}
      />

      {/* BACK 3D LAYER: Rotating sunbeams, tilted orbital rings & sunrise halo */}
      <div
        ref={skyLayer}
        className="absolute inset-0 [transform-style:preserve-3d] will-change-transform"
      >
        <div
          className="animate-orbit-slow absolute top-[36%] left-[48%] size-[145vmax] -translate-x-1/2 -translate-y-1/2 opacity-60"
          style={{
            background:
              "repeating-conic-gradient(from 0deg, rgba(255,255,255,0.94) 0deg 6deg, rgba(215,148,42,0.3) 6deg 14deg, transparent 14deg 24deg)",
            maskImage: "radial-gradient(circle at center, black 4%, black 36%, transparent 68%)",
            WebkitMaskImage: "radial-gradient(circle at center, black 4%, black 36%, transparent 68%)",
          }}
        />

        {/* Deep tilted 3D orbital ring spanning behind both monuments */}
        <div
          className="absolute top-[37%] left-[52%] size-[min(78vw,820px)] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-ocean-700/40 shadow-[0_0_55px_rgba(36,83,214,0.22)]"
          style={{ transform: "rotateX(68deg) rotateY(-12deg) translateZ(-40px)" }}
        >
          <div className="animate-orbit-slow size-full rounded-full border border-dashed border-white/85" />
        </div>

        {/* Counter-tilted golden astrolabe ring */}
        <div
          className="absolute top-[36%] left-[50%] size-[min(58vw,600px)] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-sunrise-600/50 shadow-[0_0_45px_rgba(235,184,67,0.38)]"
          style={{ transform: "rotateX(58deg) rotateY(18deg) translateZ(-10px)" }}
        >
          <div className="animate-orbit-rev size-full rounded-full border border-dotted border-ocean-800/35" />
        </div>

        {/* Radiant sunrise sphere directly behind the horizon between the two monuments */}
        <div
          className="animate-glow-pulse absolute top-[35%] left-[45%] size-[min(42vw,440px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(255,233,166,0.82) 30%, rgba(235,184,67,0.28) 58%, transparent 75%)",
            transform: "translateZ(20px)",
          }}
        />

        {/* Upright celestial arc framing Vivekananda Rock Memorial & Thiruvalluvar Statue */}
        <div
          className="absolute top-[38%] left-[51%] size-[min(68vw,700px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80"
          style={{
            maskImage: "linear-gradient(to bottom, black 0%, black 52%, transparent 66%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 52%, transparent 66%)",
            transform: "translateZ(-25px)",
          }}
        />

        {/* Subtle constellation nodes in the open upper sky */}
        <svg
          viewBox="0 0 1200 500"
          className="absolute inset-x-0 top-0 h-[55%] w-full opacity-80"
          preserveAspectRatio="xMidYMid slice"
        >
          {[
            [180, 95, 2.2], [320, 62, 1.8], [460, 118, 2.6], [590, 48, 2.0],
            [710, 92, 2.4], [840, 56, 2.2], [960, 110, 2.8], [1080, 74, 1.8],
            [260, 170, 1.5], [780, 152, 1.9], [1010, 168, 2.0],
          ].map(([cx, cy, r]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r={r * 2.6} fill="rgba(255,255,255,0.45)" />
              <circle cx={cx} cy={cy} r={r} fill="#1f3d8a" opacity="0.45" />
            </g>
          ))}
        </svg>

        {/* Right-sky astrolabe accent */}
        <div
          className="absolute top-[10%] right-[5%] hidden size-72 rounded-full border border-ocean-700/20 lg:block"
          style={{ transform: "rotateY(-22deg) rotateX(12deg) translateZ(-30px)" }}
        >
          <div className="animate-orbit-rev absolute inset-4 rounded-full border border-dashed border-sunrise-600/35" />
        </div>
      </div>

      {/* FRONT MONUMENT LAYER: `mix-blend-multiply` sits directly on the outer
          sibling so the entire photo blends against the 3D sky layer behind it.
          Dark silhouettes (Vivekananda Rock Memorial & Thiruvalluvar Statue) stay
          solid IN FRONT while the 3D rings & sunbeams shine vividly through the sky. */}
      <div className="parallax-hero absolute inset-x-0 -top-[10%] -bottom-[4%] mix-blend-multiply">
        <div
          ref={photoLayer}
          className="size-full will-change-transform"
          style={{ transform: "scale(1.06)" }}
        >
          <Photo
            name="kanyakumari-sunrise"
            priority
            sizes="100vw"
            className="hero-zoom size-full object-[52%_42%] contrast-[1.06] brightness-[1.05]"
          />
        </div>
      </div>
    </div>
  );
}
