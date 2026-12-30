"use client";

import { motion } from "framer-motion";
import type { facilities as F } from "@/data/school";
import { facilityIcons } from "./home/sections";
import { Tbc } from "./ui/tbc";
import { cn } from "@/lib/utils";

export function FacilityCards({ items }: { items: typeof F }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((f, i) => {
        const Icon = facilityIcons[f.icon];
        return (
          <motion.article
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
            whileHover={{ y: -6 }}
            className={cn(
              "group relative flex gap-5 overflow-hidden rounded-[1.75rem] p-7 ring-1",
              i % 4 === 0 || i % 4 === 3 ? "bg-white ring-ocean-100" : "bg-sunrise-50 ring-sunrise-100",
            )}
          >
            <div aria-hidden className="absolute -right-12 -bottom-12 size-44 rounded-full bg-ocean-200/40 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            <span className="relative grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-ocean-700 to-ocean-500 text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Icon className="size-8" />
            </span>
            <div className="relative">
              <h2 className="text-xl font-bold">
                {f.title}
                <Tbc show={f.tbc} />
              </h2>
              <p className="mt-2 text-slate-600">{f.text}</p>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
