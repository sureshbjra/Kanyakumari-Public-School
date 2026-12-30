"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { admissions } from "@/data/school";

export function AdmissionTimeline() {
  const ref = React.useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <ol ref={ref} className="relative mx-auto max-w-3xl">
      <div className="absolute top-2 bottom-2 left-7 w-1 -translate-x-1/2 rounded-full bg-ocean-100">
        <motion.div style={{ scaleY }} className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-sunrise-400 to-ocean-600" />
      </div>
      {admissions.steps.map((s, i) => (
        <motion.li
          key={s.title}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex gap-6 pb-8 last:pb-0"
        >
          <motion.span
            initial={{ scale: 0.4, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
            className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sunrise-400 to-sunrise-600 font-heading text-xl font-extrabold text-white shadow-lg ring-4 ring-white"
          >
            {i + 1}
          </motion.span>
          <div className="glass flex-1 rounded-3xl p-5 sm:p-6">
            <h3 className="text-lg font-bold sm:text-xl">{s.title}</h3>
            <p className="mt-1 text-slate-600">{s.text}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
