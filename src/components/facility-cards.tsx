"use client";

import { motion } from "framer-motion";
import type { facilities as F } from "@/data/school";
import { facilityIcons } from "./home/sections";
import { Tbc } from "./ui/tbc";
import { Photo } from "./ui/photo";

export function FacilityCards({ items }: { items: typeof F }) {
  return (
    <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-14">
      {items.map((f, i) => {
        const Icon = facilityIcons[f.icon];
        return (
          <motion.article
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`group ${i % 2 === 1 ? "md:mt-20" : ""}`}
          >
            <div className="lift relative aspect-[4/3] overflow-hidden rounded-2xl bg-ocean-950">
              {f.photo ? (
                <Photo name={f.photo} sizes="(max-width:768px) 100vw, 45vw" className="size-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
              ) : (
                <div className="grain absolute inset-0 grid place-items-center bg-ocean-950">
                  <Icon aria-hidden className="size-14 text-sunrise-300/70" strokeWidth={1.2} />
                </div>
              )}
            </div>
            <div className="mt-6 flex items-start gap-5">
              <span className="font-heading text-sm text-sunrise-600 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="text-[1.6rem] font-normal">
                  {f.title}
                  <Tbc show={f.tbc} />
                </h2>
                <p className="mt-2 max-w-md leading-relaxed text-slate-600">{f.text}</p>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
