"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Waves } from "./waves";
import { Photo } from "./ui/photo";
import type { PhotoKey } from "@/data/photos";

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
  const words = title.split(" ");
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ocean-950 via-ocean-900 to-ocean-700 pt-36 pb-28 text-white sm:pt-40">
      {photo && (
        <motion.div
          aria-hidden
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Photo name={photo} alt="" priority sizes="100vw" className="size-full opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-ocean-950 via-ocean-950/80 to-ocean-900/40" />
        </motion.div>
      )}
      <div className="blob -top-10 left-1/4 size-80 bg-sunrise-500/30" />
      <div className="blob right-0 bottom-0 size-96 bg-ocean-400/30" />
      <motion.div
        aria-hidden
        className="absolute top-24 right-[8%] size-28 rounded-full bg-gradient-to-b from-gold-400 to-sunrise-600 opacity-80 blur-[2px] sm:size-40"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="container-x relative">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-1 text-sm text-ocean-200"
        >
          <Link href="/" className="hover:text-white">Home</Link>
          <ChevronRight className="size-4" />
          <span className="text-sunrise-300">{crumb}</span>
        </motion.nav>
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="eyebrow mt-6 bg-white/15 text-sunrise-200"
        >
          {eyebrow}
        </motion.span>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
          {words.map((w, i) => (
            <motion.span
              key={i}
              className="mr-[0.25em] inline-block"
              initial={{ opacity: 0, y: 30, rotateX: -60 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {w === highlight ? <span className="text-gradient-sun">{w}</span> : w}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 + words.length * 0.05 }}
          className="mt-5 max-w-2xl text-lg text-ocean-100"
        >
          {text}
        </motion.p>
      </div>
      <Waves className="absolute inset-x-0 -bottom-px h-14 w-full text-white" />
    </section>
  );
}
