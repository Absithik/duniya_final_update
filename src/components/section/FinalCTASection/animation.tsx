"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function FinalCTAAnimation({ children, type, className }: { children: ReactNode, type: 'micro' | 'main', className?: string }) {
  if (type === 'micro') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
