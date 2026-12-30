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
import { Photo } from "../ui/photo";

/**
 * 3D hero: a sunrise photo over the sea at Kanyakumari, with a smaller photo of
 * schoolchildren floating in front. The card tilts with the mouse and each layer
 * moves at its own depth (parallax), so the scene feels three-dimensional.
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
  const far = depth(10);
  const mid = depth(20);
  const front = depth(34);
  /* eslint-enable react-hooks/rules-of-hooks */

  const zero = useMotionValue(0);
  const drift = useTransform(scrollY ?? zero, [0, 600], [0, 50]);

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
        className="relative aspect-[5/4] w-full overflow-hidden rounded-[2rem] bg-ocean-900 shadow-[0_40px_80px_-30px_rgba(10,28,61,0.65)] ring-1 ring-white/40"
      >
        {/* Far layer: Kanyakumari sunrise */}
        <motion.div style={reduce ? undefined : { x: far.x, y: drift }} className="absolute -inset-[7%]">
          <motion.div
            className="size-full"
            initial={reduce ? false : { scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Photo
              name="kanyakumari-sunrise"
              priority
              sizes="(max-width:1024px) 100vw, 50vw"
              className="size-full object-[45%_50%]"
            />
          </motion.div>
        </motion.div>

        {/* Pulsing glow on the sun */}
        <motion.div
          aria-hidden
          style={reduce ? undefined : mid}
          className="pointer-events-none absolute top-[18%] left-[30%] size-[34%] rounded-full bg-[radial-gradient(circle,rgba(255,226,150,0.75),rgba(255,160,60,0.25)_45%,transparent_70%)] mix-blend-screen"
          animate={reduce ? undefined : { opacity: [0.55, 1, 0.55], scale: [0.95, 1.06, 0.95] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Soft gradient so the front card and badges stand out */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ocean-950/70 via-ocean-950/10 to-transparent" />

        {/* Moving wave lines over the sea */}
        <motion.svg
          viewBox="0 0 520 120"
          preserveAspectRatio="none"
          aria-hidden
          style={reduce ? undefined : mid}
          className="pointer-events-none absolute inset-x-[-4%] bottom-[6%] h-[22%] w-[108%]"
        >
          {[30, 60, 90].map((y, i) => (
            <motion.path
              key={y}
              d={`M0 ${y}c40 -8 80 -8 120 0s80 8 120 0 80 -8 120 0 80 8 120 0 80 -8 120 0`}
              stroke="#ffe1b0"
              strokeOpacity=".35"
              strokeWidth="2"
              fill="none"
              animate={reduce ? undefined : { x: [0, -30, 0] }}
              transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </motion.svg>

        {/* Front layer: children at school, floating above the scene */}
        <motion.figure
          style={reduce ? undefined : { x: front.x, y: front.y, z: 60, rotate: -3 }}
          initial={reduce ? false : { opacity: 0, y: 40, rotate: -8 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-[5%] bottom-[7%] w-[46%] overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_24px_50px_-16px_rgba(0,0,0,0.6)]"
        >
          <Photo
            name="students-waving"
            priority
            sizes="(max-width:1024px) 45vw, 22vw"
            className="aspect-[4/3] w-full rounded-xl"
          />
        </motion.figure>

        {/* Glossy light */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20" />
      </motion.div>
    </div>
  );
}
