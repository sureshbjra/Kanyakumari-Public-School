"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type SpotlightCardProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Maximum 3D tilt angle in degrees on pointer-fine devices (0 disables tilt). */
  maxTilt?: number;
  /** RGB triplet string for the radial cursor spotlight (default: muted gold). */
  glowRgb?: string;
  children: React.ReactNode;
};

/**
 * Interactive card wrapper with a cursor-following specular spotlight and
 * optional gentle CSS 3D tilt. Updates CSS custom properties inside rAF to
 * avoid React re-renders and keep motion on the compositor.
 */
export function SpotlightCard({
  maxTilt = 0,
  glowRgb = "235, 184, 67",
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: SpotlightCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const frame = React.useRef(0);
  const canAnimate = React.useRef(false);

  React.useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    canAnimate.current = fine && !still;
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (!canAnimate.current) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    const nx = px / r.width - 0.5;
    const ny = py / r.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${px}px`);
      el.style.setProperty("--my", `${py}px`);
      el.style.setProperty("--spot-o", "1");
      if (maxTilt > 0) {
        el.style.transform = `perspective(900px) rotateX(${(-ny * maxTilt * 2).toFixed(2)}deg) rotateY(${(nx * maxTilt * 2).toFixed(2)}deg) translateY(-4px)`;
      }
    });
  };

  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--spot-o", "0");
      if (maxTilt > 0) {
        el.style.transform = "";
      }
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ "--spot-rgb": glowRgb, ...style } as React.CSSProperties}
      className={cn(
        "spotlight-card relative transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        className,
      )}
      {...rest}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-[var(--spot-o,0)] transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(var(--spot-rgb), 0.16), transparent 65%)",
        }}
      />
    </div>
  );
}
