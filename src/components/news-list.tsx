"use client";

import * as React from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { events, type EventCategory } from "@/data/school";
import { Photo } from "./ui/photo";
import { Tbc } from "./ui/tbc";
import { cn } from "@/lib/utils";

export function NewsList() {
  const cats = ["All", ...Array.from(new Set(events.map((e) => e.category)))] as const;
  const [cat, setCat] = React.useState<string>("All");
  const list = cat === "All" ? events : events.filter((e) => e.category === cat);
  return (
    <div>
      <LayoutGroup id="news">
        <div className="flex flex-nowrap gap-x-6 gap-y-2 overflow-x-auto border-b border-ocean-100 [scrollbar-width:none] sm:flex-wrap sm:gap-x-8">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={cn("relative whitespace-nowrap pb-3.5 text-[15px] font-medium transition-colors duration-300", cat === c ? "text-ocean-950" : "text-slate-500 hover:text-ocean-900")}>
              {cat === c && <motion.span layoutId="news-pill" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-x-0 -bottom-px h-0.5 bg-sunrise-500" />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>
      <motion.div layout className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((e) => (
            <motion.article
              layout
              key={e.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="lift aspect-[4/3] overflow-hidden rounded-2xl">
                <Photo name={e.photo} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="size-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
              </div>
              <div className="pt-6">
                <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-sunrise-600 uppercase">
                  {e.date}
                  <span className="h-px w-5 bg-sunrise-400" />
                  <span className="text-slate-500">{e.category}</span>
                </div>
                <h3 className="mt-3 text-[1.45rem] font-normal">
                  {e.title}
                  <Tbc show={e.tbc} />
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{e.text}</p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
