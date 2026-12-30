"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { gallery, type EventCategory } from "@/data/school";
import { GalleryArt } from "./gallery-art";
import { cn } from "@/lib/utils";

const filters: ("All" | EventCategory)[] = ["All", "Events", "Sports", "Annual Day", "Campus"];

export function GalleryGrid({ limit, showFilters = true }: { limit?: number; showFilters?: boolean }) {
  const [filter, setFilter] = React.useState<(typeof filters)[number]>("All");
  const [active, setActive] = React.useState<number | null>(null);

  const items = (filter === "All" ? gallery : gallery.filter((g) => g.category === filter)).slice(0, limit);
  const index = active === null ? -1 : items.findIndex((g) => g.id === active);
  const current = index >= 0 ? items[index] : null;

  const go = React.useCallback(
    (dir: 1 | -1) => {
      if (index < 0) return;
      const next = items[(index + dir + items.length) % items.length];
      setActive(next.id);
    },
    [index, items],
  );

  React.useEffect(() => {
    if (active === null) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, go]);

  return (
    <div>
      {showFilters && (
        <LayoutGroup id="gallery-filter">
          <div role="tablist" aria-label="Filter gallery" className="mx-auto flex w-fit flex-wrap justify-center gap-1 rounded-full bg-ocean-50 p-1.5 ring-1 ring-ocean-100">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  filter === f ? "text-white" : "text-ocean-800 hover:text-ocean-950",
                )}
              >
                {filter === f && (
                  <motion.span
                    layoutId="gallery-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-ocean-700 to-ocean-500 shadow"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      )}

      <motion.ul layout className="mt-10 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.li
              layout
              key={g.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1, transition: { delay: i * 0.04 } }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mb-3 break-inside-avoid sm:mb-4"
            >
              <button
                onClick={() => setActive(g.id)}
                className="group relative block w-full overflow-hidden rounded-2xl ring-1 ring-ocean-100 focus-visible:outline-sunrise-500"
                aria-label={`Open ${g.title}`}
              >
                <motion.div layoutId={`g-${g.id}`} className={cn("relative w-full", g.tall ? "aspect-[3/4]" : "aspect-square")}>
                  {g.image ? (
                    <Image src={g.image} alt={g.title} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover" />
                  ) : (
                    <GalleryArt scene={g.scene} className="size-full transition-transform duration-700 group-hover:scale-110" />
                  )}
                </motion.div>
                <span className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
                <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-left text-white">
                  <span>
                    <span className="block text-[10px] font-semibold tracking-wider text-sunrise-300 uppercase">{g.category}</span>
                    <span className="block text-sm font-semibold">{g.title}</span>
                  </span>
                  <Expand className="size-4 shrink-0 translate-y-2 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100" />
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ocean-950/90 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            <motion.div
              layoutId={`g-${current.id}`}
              className="relative aspect-square w-full max-w-2xl overflow-hidden rounded-3xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(1);
                if (info.offset.x > 80) go(-1);
              }}
            >
              {current.image ? (
                <Image src={current.image} alt={current.title} fill sizes="90vw" className="object-cover" />
              ) : (
                <GalleryArt scene={current.scene} className="size-full" />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 text-white">
                <p className="text-xs font-semibold tracking-wider text-sunrise-300 uppercase">{current.category}</p>
                <p className="font-heading text-xl font-bold">{current.title}</p>
                {!current.image && <p className="mt-1 text-xs text-white/70">Illustration. Real photo to be added.</p>}
              </div>
            </motion.div>
            <button onClick={() => setActive(null)} className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25" aria-label="Close">
              <X className="size-5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-3 grid size-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:left-8" aria-label="Previous">
              <ChevronLeft className="size-5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-3 grid size-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:right-8" aria-label="Next">
              <ChevronRight className="size-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
