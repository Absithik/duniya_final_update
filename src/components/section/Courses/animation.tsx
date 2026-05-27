"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function CoursesHeaderAnimation() {
  return (
    <motion.h1
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.05, delayChildren: 0.1 }
        }
      }}
      className="font-display text-[12vw] lg:text-[8vw] uppercase leading-[0.9] tracking-tighter"
    >
      {"Hindi".split("").map((char, idx) => (
        <motion.span
          key={`cert-${idx}`}
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
          }}
          className="inline-block hover:text-accent transition-colors duration-300"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
      <br />
      <span className="text-black/40">
        {"Programs".split("").map((char, idx) => (
          <motion.span
            key={`lvl-${idx}`}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
            }}
            className="inline-block hover:text-black transition-colors duration-300"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </motion.h1>
  );
}

export function CourseCardAnimation({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex flex-col h-full"
    >
      {children}
    </motion.div>
  );
}
