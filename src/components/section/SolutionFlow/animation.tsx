"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function SolutionAnimation({ children, type, idx, className }: { children: ReactNode, type: 'header' | 'step', idx?: number, className?: string }) {
  if (type === 'header') {
    return (
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={className}
      >
        {children}
      </motion.h2>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (idx || 0) * 0.15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
