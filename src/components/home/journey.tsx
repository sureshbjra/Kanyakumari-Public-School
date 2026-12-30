"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { journey } from "@/data/school";
import { SectionHeading } from "../ui/section-heading";

/** A child's path from Nursery to Grade 12. The gold line fills as you scroll. */
export function Journey() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 22 });

  return (
    <section className="bg-ivory py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="One school, every stage"
          title={<>From Nursery to <span className="text-gradient-sun">Grade 12</span></>}
          text="A child can start in Nursery and finish Grade 12 here, with teachers who watch them grow."
        />

        <div ref={ref} className="relative mx-auto mt-16 max-w-4xl">
          <div className="absolute top-2 bottom-2 left-5 w-px bg-ocean-200 md:left-1/2">
            <motion.div style={{ scaleY: progress }} className="absolute inset-0 origin-top bg-sunrise-500" />
          </div>

          <ol className="space-y-10 sm:space-y-14">
            {journey.map((step, i) => {
              const left = i % 2 === 0;
              return (
                <li key={step.stage} className="relative md:grid md:grid-cols-2 md:gap-20">
                  <span className="absolute top-1.5 left-5 z-10 grid size-3 -translate-x-1/2 place-items-center rounded-full bg-ivory ring-1 ring-sunrise-500 md:left-1/2">
                    <span className="size-1.5 rounded-full bg-sunrise-500" />
                  </span>
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className={`ml-12 md:ml-0 ${left ? "md:col-start-1 md:text-right" : "md:col-start-2"}`}
                  >
                    <p className="font-sans text-[11px] font-semibold tracking-[0.22em] text-sunrise-600 uppercase">
                      Stage {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-2xl font-normal">{step.stage}</h3>
                    <p className="mt-2 leading-relaxed text-slate-600">{step.text}</p>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
