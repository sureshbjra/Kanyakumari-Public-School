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
    <section className="bg-white py-24 sm:py-32">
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
          className="mt-14 grid auto-rows-[minmax(180px,auto)] grid-cols-1 overflow-hidden rounded-2xl border-t border-l border-ocean-100 sm:grid-cols-2 md:grid-cols-4"
        >
          {whyChoose.map((item) => {
            const Icon = icons[item.icon];
            const big = item.size === "lg";
            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                className={cn(
                  "group relative overflow-hidden border-r border-b border-ocean-100 p-7 transition-colors duration-500",
                  span[item.size],
                  big ? "grain flex flex-col justify-end bg-ocean-950 text-white" : "bg-white hover:bg-ivory",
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
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/60 to-ocean-950/10" />
                  </>
                )}
                <Icon
                  aria-hidden
                  strokeWidth={1.4}
                  className={cn("relative size-7", big ? "text-sunrise-300" : "text-sunrise-500")}
                />
                <h3 className={cn("relative mt-6 font-normal", big ? "max-w-sm text-3xl text-white sm:text-[2.4rem] sm:leading-tight" : "text-xl")}>
                  {item.title}
                </h3>
                <p className={cn("relative mt-2.5 leading-relaxed", big ? "max-w-sm text-[17px] text-white/75" : "text-[15px] text-slate-600")}>
                  {item.text}
                </p>
                {!big && (
                  <span
                    aria-hidden
                    className="absolute inset-x-7 bottom-0 h-px origin-left scale-x-0 bg-sunrise-400 transition-transform duration-700 group-hover:scale-x-100"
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
