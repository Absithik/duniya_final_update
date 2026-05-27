"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function DifferentiationAnimation({ children, idx, className }: { children: ReactNode, idx: number, className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
