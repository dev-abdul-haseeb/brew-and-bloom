"use client";

import { motion } from "motion/react";

// 06 slow in / slow out — every route eases in rather than popping
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.65, 0.05, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
