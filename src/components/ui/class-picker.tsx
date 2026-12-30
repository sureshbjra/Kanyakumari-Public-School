"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

type GradeGroup = {
  label: string;
  tag: string;
  items: string[];
};

const gradeGroups: GradeGroup[] = [
  { label: "Early Years", tag: "Pre-Primary", items: ["Nursery", "LKG", "UKG"] },
  { label: "Primary School", tag: "Grades 1–5", items: ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5"] },
  { label: "Middle School", tag: "Grades 6–8", items: ["Grade 6", "Grade 7", "Grade 8"] },
  { label: "ICSE & ISC", tag: "Grades 9–12", items: ["Grade 9", "Grade 10", "Grade 11", "Grade 12"] },
];

const allGrades = gradeGroups.flatMap((g) => g.items);

function getGroupTag(value: string) {
  return gradeGroups.find((g) => g.items.includes(value))?.tag ?? "";
}

/**
 * Branded, animated custom class picker dropdown with grouped stage sections,
 * tactile pill grid, selected checkmark badge, smooth Framer Motion popover,
 * keyboard navigation (Arrows, Enter, Space, Esc), and click-outside dismissal.
 * Works identically across Chrome, Safari, Edge, Firefox, and mobile browsers.
 */
export function ClassPicker({
  id = "grade",
  value,
  onChange,
  onBlur,
  invalid = false,
  valid = false,
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
  valid?: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const [activeIdx, setActiveIdx] = React.useState(() => Math.max(0, allGrades.indexOf(value)));
  const rootRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const listId = `${id}-listbox`;

  // Close on click outside
  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        onBlur?.();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onBlur]);

  const selectGrade = (grade: string) => {
    onChange(grade);
    setActiveIdx(allGrades.indexOf(grade));
    setOpen(false);
    onBlur?.();
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      const dir = e.key === "ArrowDown" ? 1 : -1;
      setActiveIdx((i) => (i + dir + allGrades.length) % allGrades.length);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      selectGrade(allGrades[activeIdx]);
    }
  };

  const tag = value ? getGroupTag(value) : "";

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-invalid={invalid || undefined}
        onClick={() => {
          setOpen((o) => {
            if (!o) setActiveIdx(Math.max(0, allGrades.indexOf(value)));
            return !o;
          });
        }}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          "group relative flex w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 pt-5 pb-2.5 text-left transition-[border-color,box-shadow,background-color] duration-200 outline-none focus-visible:ring-4",
          open
            ? "border-ocean-900 bg-ocean-50/40 ring-4 ring-ocean-100"
            : invalid
              ? "border-rose-300 focus-visible:border-rose-400 focus-visible:ring-rose-100"
              : valid
                ? "border-emerald-300 focus-visible:border-emerald-400 focus-visible:ring-emerald-100"
                : "border-ocean-200/80 hover:border-ocean-400 focus-visible:border-ocean-900 focus-visible:ring-ocean-100",
        )}
      >
        <span
          className={cn(
            "pointer-events-none absolute top-1.5 left-4 text-[11px] font-semibold transition-colors",
            open ? "text-sunrise-600" : "text-slate-500",
          )}
        >
          Class seeking admission
        </span>

        <span className="flex min-w-0 items-center gap-2">
          <GraduationCap
            aria-hidden
            className={cn(
              "size-4 shrink-0 transition-colors",
              value ? "text-sunrise-600" : "text-slate-400",
            )}
          />
          <span className={cn("truncate text-sm font-medium", value ? "text-ocean-950" : "text-slate-400")}>
            {value || "Select a class…"}
          </span>
          {tag && (
            <span className="hidden rounded-full bg-sunrise-100 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-sunrise-700 sm:inline">
              {tag}
            </span>
          )}
        </span>

        <ChevronDown
          aria-hidden
          className={cn(
            "size-4 shrink-0 text-ocean-600 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open && "rotate-180 text-ocean-950",
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={listId}
            role="listbox"
            aria-label="Class seeking admission"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: "#ffffff" }}
            className="absolute right-0 left-0 z-[70] mt-2 max-h-[min(360px,55vh)] overflow-y-auto rounded-2xl border border-ocean-200 bg-white p-3.5 shadow-[0_28px_64px_-16px_rgba(10,24,56,0.42),0_6px_16px_-4px_rgba(10,24,56,0.12)] sm:right-0 sm:left-auto sm:w-[348px]"
          >
            <div className="space-y-3.5">
              {gradeGroups.map((group) => (
                <div key={group.label}>
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="text-[10.5px] font-bold tracking-[0.14em] text-ocean-800 uppercase">
                      {group.label}
                    </span>
                    <span className="rounded-full bg-ocean-50 px-2 py-0.5 text-[10px] font-medium text-ocean-600">
                      {group.tag}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {group.items.map((grade) => {
                      const selected = value === grade;
                      const focused = allGrades[activeIdx] === grade;
                      return (
                        <button
                          key={grade}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onMouseEnter={() => setActiveIdx(allGrades.indexOf(grade))}
                          onClick={() => selectGrade(grade)}
                          className={cn(
                            "relative flex min-h-[38px] items-center justify-center gap-1 rounded-xl border px-2.5 py-2 text-[12.5px] font-semibold transition-[background-color,border-color,color,transform,box-shadow] duration-150 active:scale-[0.95]",
                            selected
                              ? "border-ocean-950 bg-gradient-to-b from-ocean-900 to-ocean-950 text-white shadow-[0_8px_18px_-8px_rgba(10,24,56,0.75)]"
                              : focused
                                ? "border-sunrise-400 bg-sunrise-50 text-ocean-950"
                                : "border-ocean-100 bg-ocean-50 text-ocean-900 hover:border-sunrise-300 hover:bg-sunrise-50",
                          )}
                        >
                          {selected && (
                            <Check aria-hidden className="size-3.5 shrink-0 text-sunrise-300" strokeWidth={2.5} />
                          )}
                          <span>{grade}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
