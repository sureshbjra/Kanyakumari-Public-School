"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { journey } from "@/data/school";
import { SectionHeading } from "../ui/section-heading";
import { SpotlightCard } from "../ui/spotlight-card";

/**
 * A child's path from Nursery to Grade 12.
 * Scroll-driven golden progress rail fills smoothly as you scroll through each glassmorphic stage.
 */
export function Journey() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 24 });

  return (
    <section className="relative overflow-hidden bg-ivory py-16 sm:py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-96 w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(36,83,214,0.06),transparent_70%)] blur-3xl"
      />

      <div className="container-x">
        <SectionHeading
          eyebrow="One school, every stage"
          title={<>From Nursery to <span className="text-gradient-sun">Grade 12</span></>}
          text="A child can start in Nursery and finish Grade 12 here, with teachers who watch them grow."
        />

        <div ref={ref} className="relative mx-auto mt-16 max-w-4xl">
          <div className="absolute top-4 bottom-4 left-5 w-0.5 rounded-full bg-ocean-200/80 md:left-1/2 md:-translate-x-1/2">
            <motion.div
              style={{ scaleY: progress }}
              className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-sunrise-300 via-sunrise-500 to-royal-500 shadow-[0_0_16px_rgba(235,184,67,0.6)]"
            />
          </div>

          <ol className="space-y-8 sm:space-y-12">
            {journey.map((step, i) => {
              const left = i % 2 === 0;
              return (
                <li key={step.stage} className="relative md:grid md:grid-cols-2 md:gap-16">
                  <motion.span
                    initial={{ scale: 0.7, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-7 left-5 z-10 grid size-4 -translate-x-1/2 place-items-center rounded-full bg-ivory ring-2 ring-sunrise-500 shadow-[0_0_0_6px_rgba(235,184,67,0.18)] md:left-1/2"
                  >
                    <span className="size-1.5 rounded-full bg-sunrise-500" />
                  </motion.span>

                  <motion.div
                    initial={{ opacity: 0, x: left ? -18 : 18, y: 12 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-90px" }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className={`ml-12 md:ml-0 ${left ? "md:col-start-1" : "md:col-start-2"}`}
                  >
                    <SpotlightCard
                      maxTilt={2.5}
                      className={`glass-panel group rounded-2xl p-6 hover:border-sunrise-300/70 hover:shadow-[0_24px_48px_-22px_rgba(16,38,94,0.32)] ${
                        left ? "md:text-right" : ""
                      }`}
                    >
                      <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-sunrise-600 uppercase">
                        Stage {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 text-2xl font-normal text-ocean-950">{step.stage}</h3>
                      <p className="mt-2 leading-relaxed text-slate-600">{step.text}</p>
                    </SpotlightCard>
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
