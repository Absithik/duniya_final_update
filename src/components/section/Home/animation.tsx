"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function HomeHeroSection() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[70vh] border-y border-black/10 py-20 mt-10">
      {/* Corner Markers */}
      <div className="absolute top-0 left-0 -translate-y-1/2 -translate-x-1/2">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-black">
          <path d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z" />
        </svg>
      </div>
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-black">
          <path d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-black">
          <path d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-black">
          <path d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z" />
        </svg>
      </div>

      {/* Top Pill */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-black/5 px-6 py-2 rounded-full text-sm font-medium text-black/80 mb-12"
      >
        Structured Online Hindi Learning
      </motion.div>

      {/* Massive Headline with Avatar */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-8 w-full">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-[5vw] uppercase leading-none tracking-tighter"
        >
          KNOWLEDGE
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
          className="w-40 h-40 md:w-56 md:h-56 relative z-10 -my-8 md:my-0"
        >
          <img
            src="/assets/animi.png"
            alt="Teacher Avatar"
            className="w-full h-full object-contain drop-shadow-2xl"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="font-display text-[5vw] uppercase leading-none tracking-tighter"
        >
          DUNIYA
        </motion.h1>
      </div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-black/60 text-lg md:text-xl max-w-2xl text-center mb-12 leading-relaxed"
      >
        Live mentor-guided Hindi classes focused on Dakshina Bharat Hindi Prachar Sabha exams, spoken Hindi, and communication confidence for working professionals, students, and serious learners.
      </motion.p>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col sm:flex-row items-center gap-4"
      >
        <Link
          href="/contact"
          className="bg-accent text-white px-10 py-5 rounded-full font-bold text-lg transition-all btn-glow flex items-center gap-3"
        >
          Talk to Mentor <span className="w-2.5 h-2.5 bg-white rounded-full"></span>
        </Link>
        <Link
          href="/courses"
          className="bg-black/5 text-black px-10 py-5 rounded-full font-bold text-lg transition-all hover:bg-black/10 flex items-center gap-3"
        >
          Explore Programs <span className="w-2.5 h-2.5 bg-black rounded-full"></span>
        </Link>
      </motion.div>

      {/* Trust Points */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-12 text-sm font-semibold text-black/60 dark:text-white/60"
      >
        <span className="flex items-center gap-1.5">✓ Live Online Classes</span>
        <span className="flex items-center gap-1.5">✓ Prathmic to Praveen Guidance</span>
        <span className="flex items-center gap-1.5">✓ Spoken Hindi & Communication Skills</span>
        <span className="flex items-center gap-1.5">✓ Tamil-Friendly Teaching Approach</span>
      </motion.div>
    </div>
  );
}
