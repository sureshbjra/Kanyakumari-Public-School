"use client";

import * as React from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye, X } from "lucide-react";
import { gallery, type EventCategory } from "@/data/school";
import { Photo } from "./ui/photo";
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
          <div role="tablist" aria-label="Filter gallery" className="mx-auto flex w-full max-w-fit flex-nowrap justify-start gap-x-6 overflow-x-auto border-b border-ocean-100 px-1 [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:gap-x-8">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "relative whitespace-nowrap pb-3.5 text-[15px] font-medium transition-colors duration-300",
                  filter === f ? "text-ocean-950" : "text-slate-500 hover:text-ocean-900",
                )}
              >
                {filter === f && (
                  <motion.span
                    layoutId="gallery-pill"
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-sunrise-500"
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ opacity: 0 }}
              className="mb-3 break-inside-avoid sm:mb-4"
            >
              <button
                onClick={() => setActive(g.id)}
                className="group relative block w-full overflow-hidden rounded-xl focus-visible:outline-sunrise-500"
                aria-label={`Open ${g.title}`}
              >
                <motion.div layoutId={`g-${g.id}`} className={cn("relative w-full", g.tall ? "aspect-[3/4]" : "aspect-square")}>
                  <Photo name={g.photo} sizes="(max-width:768px) 50vw, (max-width:1024px) 33vw, 25vw" className="size-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]" />
                </motion.div>
                <span className="absolute inset-0 bg-gradient-to-t from-ocean-950/75 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100" />
                <span
                  aria-hidden
                  className="glass-dark absolute top-3 right-3 grid size-9 scale-90 place-items-center rounded-full border border-white/25 text-white opacity-0 transition-[opacity,transform,border-color,color] duration-300 group-hover:scale-100 group-hover:border-sunrise-300 group-hover:text-sunrise-200 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 [@media(hover:none)]:scale-100 [@media(hover:none)]:opacity-100"
                >
                  <Eye className="size-4" />
                </span>
                <span className="glass-dark absolute inset-x-2.5 bottom-2.5 flex translate-y-2 items-end justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
                  <span>
                    <span className="block text-[10px] font-semibold tracking-wider text-sunrise-300 uppercase">{g.category}</span>
                    <span className="block font-heading text-base">{g.title}</span>
                  </span>
                  <Eye className="size-4 shrink-0 text-sunrise-300" />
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
              className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-ocean-950 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(1);
                if (info.offset.x > 80) go(-1);
              }}
            >
              <Photo name={current.photo} sizes="90vw" className="max-h-[80vh] w-full object-contain" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 text-white">
                <p className="text-xs font-semibold tracking-wider text-sunrise-300 uppercase">{current.category}</p>
                <p className="font-heading text-xl">{current.title}</p>
                <p className="mt-1 text-xs text-white/70">Representative photo</p>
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
