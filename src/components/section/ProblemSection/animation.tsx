"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function ProblemAnimation({ children, idx, type, className }: { children: ReactNode, idx?: number, type: 'header' | 'card', className?: string }) {
  if (type === 'header') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (idx || 0) * 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
