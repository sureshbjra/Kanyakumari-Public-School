"use client";

import * as React from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { events, type EventCategory } from "@/data/school";
import { GalleryArt } from "./gallery-art";
import { Tbc } from "./ui/tbc";
import { cn } from "@/lib/utils";

const sceneFor: Record<EventCategory, "stage" | "track" | "lab" | "building"> = {
  "Annual Day": "stage",
  Sports: "track",
  Events: "lab",
  Campus: "building",
};

export function NewsList() {
  const cats = ["All", ...Array.from(new Set(events.map((e) => e.category)))] as const;
  const [cat, setCat] = React.useState<string>("All");
  const list = cat === "All" ? events : events.filter((e) => e.category === cat);
  return (
    <div>
      <LayoutGroup id="news">
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={cn("relative rounded-full px-4 py-2 text-sm font-semibold ring-1 transition", cat === c ? "text-white ring-transparent" : "bg-white text-ocean-800 ring-ocean-100 hover:ring-ocean-300")}>
              {cat === c && <motion.span layoutId="news-pill" className="absolute inset-0 rounded-full bg-ocean-800" />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>
      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((e) => (
            <motion.article
              layout
              key={e.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-ocean-100 transition-shadow hover:shadow-xl"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <GalleryArt scene={sceneFor[e.category]} className="size-full transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-sunrise-600">
                  <CalendarDays className="size-4" /> {e.date}
                  <span className="ml-auto rounded-full bg-ocean-50 px-2.5 py-0.5 text-ocean-700">{e.category}</span>
                </div>
                <h3 className="mt-3 text-xl font-bold">
                  {e.title}
                  <Tbc show={e.tbc} />
                </h3>
                <p className="mt-2 text-sm text-slate-600">{e.text}</p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
