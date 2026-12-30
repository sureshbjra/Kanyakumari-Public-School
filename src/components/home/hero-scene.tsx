"use client";

import * as React from "react";
import { school } from "@/data/school";

/**
 * A layered CSS-3D sunrise over Kanyakumari's three seas. Each layer sits at its
 * own depth and the whole stage tilts gently with the pointer. Only transform and
 * opacity change, so it stays smooth. Loaded on large screens only.
 */
export default function HeroScene() {
  const stage = React.useRef<HTMLDivElement>(null);
  const frame = React.useRef(0);

  React.useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (still || !fine) return;
    const host = el.parentElement!;
    const set = (rx: number, ry: number) => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
    };
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transition = "transform 0.25s ease-out";
      set(-y * 10, x * 14);
    };
    const leave = () => {
      el.style.transition = "transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)";
      set(4, -8);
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
      <div
        ref={stage}
        className="absolute inset-0 [transform-style:preserve-3d] will-change-transform"
        style={{ transform: "rotateX(4deg) rotateY(-8deg)" }}
      >
        {/* Sky, sun and sea, in one rounded frame */}
        <div className="absolute inset-0 overflow-hidden rounded-[28px] border border-white/15 shadow-[0_60px_120px_-40px_rgba(3,10,30,0.9)]">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1838] via-[#1c3a8f] to-[#f0a948]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(255,214,120,0.55),transparent_55%)] [animation:glow-pulse_6s_ease-in-out_infinite]" />
          {/* Stars */}
          <svg aria-hidden viewBox="0 0 400 200" className="absolute inset-x-0 top-0 h-1/3 w-full opacity-70">
            {[[30, 40], [80, 22], [140, 60], [210, 30], [260, 70], [320, 26], [360, 58], [110, 96], [300, 110], [50, 120]].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.3" fill="white" />
            ))}
          </svg>
          {/* Rising sun */}
          <div className="absolute top-[52%] left-1/2 size-40 -translate-x-1/2 [animation:sun-rise_2.4s_cubic-bezier(0.22,1,0.36,1)_both]">
            <div className="size-full rounded-full bg-gradient-to-b from-[#fff4cf] via-[#ffd36a] to-[#f39a2b] shadow-[0_0_80px_30px_rgba(255,190,80,0.55)]" />
          </div>
          {/* Far sea */}
          <div className="absolute inset-x-0 top-[66%] bottom-0 bg-gradient-to-b from-[#1b4fa8] to-[#0a1d4a]" />
          <div className="absolute top-[66%] left-1/2 h-[34%] w-24 -translate-x-1/2 bg-gradient-to-b from-[#ffd36a]/80 to-transparent blur-[2px]" />
          <Wave className="top-[64%] h-10 text-[#2a5fc0]/80" speed="22s" />
        </div>

        {/* Landmarks: the rock memorial and the statue, a little in front */}
        <div className="absolute inset-x-[8%] top-[49%] h-[22%] [transform:translateZ(40px)]">
          <svg aria-hidden viewBox="0 0 320 120" className="size-full" preserveAspectRatio="xMidYMax meet">
            <g fill="#0a1838">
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
        <div className="absolute inset-x-0 bottom-0 h-[30%] overflow-hidden rounded-b-[28px] [transform:translateZ(70px)]">
          <Wave className="bottom-6 h-14 text-[#173f8c]/90" speed="16s" />
          <Wave className="-bottom-1 h-16 text-[#0b1f50]" speed="11s" reverse />
        </div>

        {/* Floating glass cards */}
        <div className="absolute -left-10 bottom-[18%] w-60 [transform:translateZ(130px)]">
          <div className="rounded-2xl border border-white/25 bg-white/12 p-5 text-white shadow-[0_30px_60px_-20px_rgba(3,10,30,0.8)] backdrop-blur-md [animation:float-y_6s_ease-in-out_infinite]">
            <p className="text-[10.5px] font-medium tracking-[0.22em] text-sunrise-200 uppercase">Admissions open</p>
            <p className="mt-1.5 font-heading text-2xl">{school.admissionsYear}</p>
            <p className="mt-1 text-[13px] text-white/80">Nursery to Grade 12</p>
          </div>
        </div>
        <div className="absolute -right-6 top-[10%] [transform:translateZ(170px)]">
          <div className="rounded-full border border-white/25 bg-ocean-950/50 px-4 py-2 text-[12px] font-medium tracking-[0.18em] text-white uppercase shadow-[0_20px_40px_-16px_rgba(3,10,30,0.8)] backdrop-blur-md [animation:float-y_7s_ease-in-out_infinite_0.8s]">
            ICSE · ISC
          </div>
        </div>
        <div className="absolute right-6 bottom-[42%] [transform:translateZ(110px)]">
          <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white backdrop-blur-md [animation:float-y_8s_ease-in-out_infinite_1.6s]">
            <p className="font-heading text-xl leading-none">Since 1980</p>
            <p className="mt-1 text-[12px] text-white/75">Kottaram, Kanyakumari</p>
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
