"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function MentorsHeaderAnimation() {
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
      {"Meet".split("").map((char, idx) => (
        <motion.span
          key={`m1-${idx}`}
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
        {"Our".split("").map((char, idx) => (
          <motion.span
            key={`m2-${idx}`}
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
      <br />
      <span className="text-black/40">
        {"Mentors".split("").map((char, idx) => (
          <motion.span
            key={`m3-${idx}`}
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

export function MentorsCardAnimation({ children, idx }: { children: ReactNode, idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      className="group flex flex-col bg-white border border-black/10 rounded-[2rem] overflow-hidden hover:shadow-2xl hover:shadow-black/5 transition-all duration-500"
    >
      {children}
    </motion.div>
  );
}
