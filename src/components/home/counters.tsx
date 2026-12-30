"use client";

import * as React from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { counters } from "@/data/school";
import { SectionHeading } from "../ui/section-heading";

function Count({ to, suffix }: { to: number; suffix?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function Counters() {
  const shown = counters.filter((c) => c.value !== null);
  return (
    <section className="relative overflow-hidden bg-ocean-950 py-24 text-white">
      <div className="blob -top-20 left-10 size-80 bg-ocean-500/40" />
      <div className="blob right-0 -bottom-24 size-96 bg-sunrise-500/30" />
      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow="Achievements"
          title={<>Decades of <span className="text-gradient-sun">learning and growth</span></>}
          text="A legacy built one child, one class and one year at a time."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="glass-dark rounded-3xl p-8 text-center"
            >
              <div className="font-heading text-5xl font-extrabold text-white sm:text-6xl">
                <Count to={c.value as number} suffix={c.suffix} />
              </div>
              <div className="mt-2 text-ocean-200">{c.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
