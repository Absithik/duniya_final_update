"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function ProjectCardAnimation({ children, idx }: { children: ReactNode, idx: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      className="group"
    >
      {children}
    </motion.div>
  );
}
