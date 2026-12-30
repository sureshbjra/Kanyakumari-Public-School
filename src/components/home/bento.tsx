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

const span = { lg: "sm:col-span-2 md:row-span-2", md: "md:col-span-2", sm: "" };

export function Bento() {
  return (
    <section className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <SectionHeading
            center={false}
            eyebrow="Why families choose us"
            title={<>An education that is <span className="text-gradient-sun">personal</span>, and proven</>}
          />
          <p className="max-w-md text-[17px] leading-relaxed text-slate-600 lg:justify-self-end">
            Strong academics, teachers who know every child, and a campus with room to play, perform and explore.
          </p>
        </div>
        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4"
        >
          {whyChoose.map((item) => {
            const Icon = icons[item.icon];
            const big = item.size === "lg";
            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                className={cn(
                  "group relative rounded-2xl border border-ocean-100 p-7 shadow-[0_12px_32px_-20px_rgba(16,38,94,0.35)] transition-[transform,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  span[item.size],
                  big ? "grain surface-royal flex flex-col justify-end overflow-hidden text-white" : "bg-white hover:z-10 hover:-translate-y-1 hover:shadow-[0_28px_60px_-24px_rgba(16,38,94,0.45)]",
                )}
              >
                {big && (
                  <>
                    <Photo
                      name="students-waving"
                      alt=""
                      sizes="(max-width:768px) 100vw, 50vw"
                      className="absolute inset-0 size-full opacity-60 transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-[#10265e]/60 to-royal-500/10" />
                  </>
                )}
                {big ? (
                  <Icon aria-hidden strokeWidth={1.4} className="relative size-7 text-sunrise-300" />
                ) : (
                  <span className="relative grid size-12 place-items-center rounded-full bg-sunrise-50 text-sunrise-600 ring-1 ring-sunrise-200 transition-colors duration-500 group-hover:bg-sunrise-400 group-hover:text-ocean-950 group-hover:shadow-[0_8px_24px_-6px_rgba(235,184,67,0.8)]">
                    <Icon aria-hidden strokeWidth={1.6} className="size-5" />
                  </span>
                )}
                <h3 className={cn("relative mt-6 font-normal", big ? "max-w-sm text-3xl text-white sm:text-[2.4rem] sm:leading-tight" : "text-xl")}>
                  {item.title}
                </h3>
                <p className={cn("relative mt-2.5 leading-relaxed", big ? "max-w-sm text-[17px] text-white/75" : "text-[15px] text-slate-600")}>
                  {item.text}
                </p>
                {!big && (
                  <span
                    aria-hidden
                    className="absolute inset-x-7 bottom-0 h-0.5 origin-left scale-x-0 bg-sunrise-400 transition-transform duration-700 group-hover:scale-x-100"
                  />
                )}
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
