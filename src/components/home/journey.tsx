"use client";

import * as React from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { journey } from "@/data/school";
import { SectionHeading } from "../ui/section-heading";

/** A student's journey from Nursery to Grade 12, drawn as a path along the shore that fills as you scroll. */
export function Journey() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const walkerY = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-ocean-50/70 to-white py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="One school, every step"
          title={<>A journey from <span className="text-gradient-sun">Nursery to Grade 12</span></>}
          text="Scroll along the shore to follow a child's path through our school."
        />

        <div ref={ref} className="relative mx-auto mt-16 max-w-4xl">
          {/* the path */}
          <div className="absolute top-0 bottom-0 left-6 w-1.5 -translate-x-1/2 rounded-full bg-ocean-100 md:left-1/2">
            <motion.div
              style={{ scaleY: progress }}
              className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-sunrise-400 via-sunrise-500 to-ocean-600"
            />
            <motion.div
              style={{ top: walkerY }}
              className="absolute left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-lg ring-4 ring-sunrise-300"
              aria-hidden
            >
              <span className="text-lg">🎒</span>
            </motion.div>
          </div>

          <ol className="space-y-12">
            {journey.map((step, i) => {
              const left = i % 2 === 0;
              return (
                <li key={step.stage} className="relative md:grid md:grid-cols-2 md:gap-16">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-120px" }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="absolute top-6 left-6 z-10 grid size-10 -translate-x-1/2 place-items-center rounded-full bg-ocean-800 font-heading text-sm font-bold text-white ring-4 ring-white md:left-1/2"
                  >
                    {i + 1}
                  </motion.span>
                  <motion.div
                    initial={{ opacity: 0, x: left ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-120px" }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={`ml-16 md:ml-0 ${left ? "md:col-start-1 md:text-right" : "md:col-start-2"}`}
                  >
                    <div className="glass rounded-3xl p-6 transition-shadow hover:shadow-xl">
                      <h3 className="text-xl font-bold">{step.stage}</h3>
                      <p className="mt-2 text-slate-600">{step.text}</p>
                    </div>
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
