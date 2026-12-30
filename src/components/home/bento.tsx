"use client";

import { motion } from "framer-motion";
import {
  Award, BookOpen, Bus, FlaskConical, GraduationCap, Library, Palette, ShieldCheck, Trophy,
} from "lucide-react";
import { whyChoose, type BentoIcon } from "@/data/school";
import { SectionHeading } from "../ui/section-heading";
import { fadeUp, stagger } from "../ui/reveal";
import { cn } from "@/lib/utils";
import { Photo } from "../ui/photo";

const icons: Record<BentoIcon, React.ElementType> = {
  trust: Award,
  curriculum: BookOpen,
  teachers: GraduationCap,
  labs: FlaskConical,
  library: Library,
  sports: Trophy,
  culture: Palette,
  transport: Bus,
  safe: ShieldCheck,
};

const span = { lg: "md:col-span-2 md:row-span-2", md: "md:col-span-2", sm: "" };

export function Bento() {
  return (
    <section className="relative py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why families choose us"
          title={<>Why <span className="text-gradient-sun">Kanyakumari Public School</span></>}
          text="Everything a child needs to grow: strong academics, caring teachers and a campus full of life."
        />
        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid auto-rows-[minmax(170px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4"
        >
          {whyChoose.map((item, i) => {
            const Icon = icons[item.icon];
            const big = item.size === "lg";
            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className={cn(
                  "group relative overflow-hidden rounded-[1.75rem] p-6 ring-1 transition-shadow duration-300",
                  span[item.size],
                  big
                    ? "bg-gradient-to-br from-ocean-900 via-ocean-800 to-ocean-600 text-white ring-ocean-700 hover:shadow-[0_30px_60px_-20px_rgba(19,69,155,0.7)]"
                    : i % 3 === 1
                      ? "bg-sunrise-50 ring-sunrise-100 hover:shadow-[0_24px_50px_-22px_rgba(249,132,26,0.55)]"
                      : "bg-white ring-ocean-100 hover:shadow-[0_24px_50px_-22px_rgba(38,114,224,0.45)]",
                )}
              >
                {big && (
                  <>
                    <Photo name="students-waving" alt="" sizes="(max-width:768px) 100vw, 50vw" className="absolute inset-0 size-full opacity-45 transition-transform duration-1000 group-hover:scale-105" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-ocean-950/95 via-ocean-900/70 to-ocean-800/20" />
                  </>
                )}
                <div
                  aria-hidden
                  className={cn(
                    "absolute -right-10 -bottom-10 size-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100",
                    big ? "bg-sunrise-400/40" : "bg-ocean-300/40",
                  )}
                />
                <span
                  className={cn(
                    "relative grid size-12 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6",
                    big ? "bg-white/15 text-sunrise-300" : "bg-gradient-to-br from-ocean-500 to-ocean-700 text-white",
                  )}
                >
                  <Icon className="size-6" />
                </span>
                <h3 className={cn("relative mt-5 font-bold", big ? "text-3xl text-white sm:text-4xl" : "text-lg")}>
                  {item.title}
                </h3>
                <p className={cn("relative mt-2 leading-relaxed", big ? "max-w-sm text-lg text-ocean-100" : "text-sm text-slate-600")}>
                  {item.text}
                </p>
                {big && (
                  <svg viewBox="0 0 200 60" className="absolute right-4 bottom-4 w-40 text-white/20" aria-hidden>
                    <path d="M0 30c25-16 50-16 75 0s50 16 75 0 35-12 50-6" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path d="M0 48c25-16 50-16 75 0s50 16 75 0 35-12 50-6" stroke="currentColor" strokeWidth="4" fill="none" />
                  </svg>
                )}
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
