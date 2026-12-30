"use client";

import * as React from "react";
import { basePath } from "@/lib/utils";

/**
 * Full-bleed interactive 3D Kanyakumari School hero background.
 * Uses the custom-generated 3D school campus & Kanyakumari sunrise image with
 * subtle pointer-driven depth parallax, luminous sun-glow aligned to the real
 * sunrise behind Vivekananda Rock Memorial & Thiruvalluvar Statue, and soft
 * ambient motion on desktop. Keeps the campus & monuments wide open.
 */
export default function HeroScene() {
  const media = React.useRef<HTMLDivElement>(null);
  const glow = React.useRef<HTMLDivElement>(null);
  const frame = React.useRef(0);

  React.useEffect(() => {
    const el = media.current;
    const sun = glow.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (still || !fine) return;

    const section = el.closest("section") ?? el.parentElement!;

    const apply = (nx: number, ny: number, smooth: boolean) => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const tr = smooth
          ? "transform 1.15s cubic-bezier(0.22, 1, 0.36, 1)"
          : "transform 0.28s ease-out";
        el.style.transition = tr;
        el.style.transform = `scale(1.025) translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px, 0) rotateX(${(-ny * 1.4).toFixed(2)}deg) rotateY(${(nx * 1.8).toFixed(2)}deg)`;
        if (sun) {
          sun.style.transition = tr;
          sun.style.transform = `translate(-50%, -50%) translate3d(${(nx * 14).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
        }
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
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden [perspective:1400px]">
      <div className="parallax-hero absolute inset-0">
        <div
          ref={media}
          className="size-full will-change-transform"
          style={{ transform: "scale(1.025)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${basePath}/photos/kanyakumari-campus-hero.jpg`}
            alt=""
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="hero-zoom size-full object-cover object-[66%_62%] sm:object-[60%_60%] lg:object-[50%_62%]"
          />
        </div>
      </div>

      {/* Subtle atmospheric golden dawn shimmer aligned with the Kanyakumari horizon */}
      <div
        ref={glow}
        className="animate-glow-pulse pointer-events-none absolute top-[43%] left-[25%] hidden size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 mix-blend-screen lg:block"
        style={{
          background:
            "radial-gradient(circle, rgba(255,232,163,0.34) 0%, rgba(255,196,74,0.12) 45%, transparent 72%)",
        }}
      />
    </div>
  );
}
