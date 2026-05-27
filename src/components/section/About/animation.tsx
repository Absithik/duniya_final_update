"use client";

import { motion } from "framer-motion";

export function AboutHeaderAnimation() {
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
      {"About".split("").map((char, idx) => (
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
        {"the".split("").map((char, idx) => (
          <motion.span
            key={`lvl-${idx}`}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
            }}
            className="inline-block hover:text-black text-[#265590] duration-300"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
      <br />
      <span className="text-black/40">
        {"Mentor".split("").map((char, idx) => (
          <motion.span
            key={`lvl-${char}-${idx}`}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
            }}
            className="inline-block hover:text-black text-[#FAA00F] duration-300"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </motion.h1>
  );
}
