"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Photo } from "./ui/photo";
import type { PhotoKey } from "@/data/photos";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Banner for inner pages. Same navy treatment as the home hero, so the
 * transparent header reads the same on every page.
 */
export function PageHero({
  eyebrow,
  title,
  highlight,
  text,
  crumb,
  photo,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  text: string;
  crumb: string;
  photo?: PhotoKey;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 600], [0, 120]);
  const words = title.split(" ");

  return (
    <section className="grain surface-royal relative isolate overflow-hidden pt-40 pb-20 text-white sm:pt-48 sm:pb-28">
      {photo && (
        <motion.div aria-hidden style={reduce ? undefined : { y: photoY }} className="absolute inset-0 -z-10">
          <motion.div
            className="size-full"
            initial={reduce ? false : { scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.2, ease }}
          >
            <Photo name={photo} alt="" priority sizes="100vw" className="size-full opacity-70" />
          </motion.div>
        </motion.div>
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ocean-950/95 via-[#10265e]/80 to-royal-500/30" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ocean-950/80 to-transparent" />
      <div aria-hidden className="absolute -top-40 right-[-8%] -z-10 size-[560px] rounded-full bg-royal-400/30 blur-[120px]" />
      <div aria-hidden className="absolute -bottom-32 left-[-6%] -z-10 size-[420px] rounded-full bg-sunrise-400/15 blur-[110px]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-sunrise-500 via-sunrise-300 to-sunrise-500" />

      <div className="container-x relative">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease }}
          className="flex items-center gap-1.5 text-xs tracking-[0.18em] text-white/60 uppercase"
        >
          <Link href="/" className="transition-colors hover:text-white">Home</Link>
          <ChevronRight className="size-3.5" />
          <span className="text-sunrise-300">{crumb}</span>
        </motion.nav>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.9, ease }}
          className="eyebrow mt-10 text-sunrise-300"
        >
          {eyebrow}
        </motion.p>
        <h1 className="mt-5 max-w-3xl text-[2.6rem] leading-[1.08] font-normal text-white sm:text-6xl lg:text-[4.25rem]" aria-label={title}>
          {words.map((w, i) => (
            <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className={`mr-[0.22em] inline-block ${w === highlight ? "text-gradient-sun" : ""}`}
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.15 + i * 0.06, duration: 1, ease }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 + words.length * 0.04, duration: 0.9, ease }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
        >
          {text}
        </motion.p>
      </div>
      <div aria-hidden className="container-x relative mt-14 sm:mt-20">
        <div className="h-px bg-gradient-to-r from-sunrise-400 via-white/20 to-transparent" />
      </div>
    </section>
  );
}
