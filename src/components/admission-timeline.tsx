"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { admissions } from "@/data/school";

export function AdmissionTimeline() {
  const ref = React.useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 60, damping: 26 });
  return (
    <ol ref={ref} className="relative mx-auto max-w-3xl">
      <div className="absolute top-3 bottom-3 left-[1.375rem] w-px bg-ocean-100">
        <motion.div style={{ scaleY }} className="absolute inset-0 origin-top bg-sunrise-500" />
      </div>
      {admissions.steps.map((s, i) => (
        <motion.li
          key={s.title}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex gap-7 pb-10 last:pb-0"
        >
          <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full border border-sunrise-400 bg-white font-heading text-lg text-ocean-950">
            {i + 1}
          </span>
          <div className="flex-1 border-b border-ocean-100 pb-10 pt-1.5 last:border-0">
            <h3 className="text-[1.4rem] font-normal">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
