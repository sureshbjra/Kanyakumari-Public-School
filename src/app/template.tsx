"use client";

import { motion } from "framer-motion";

/**
 * Fast, snappy route transition. Starts nearly opaque so pages appear
 * instantaneously on menu click instead of waiting on a slow blank fade.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0.94, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
