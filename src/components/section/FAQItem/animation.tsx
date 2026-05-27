"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQContent } from "./content";

export function FAQAnimation({ faq }: { faq: any }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="group">
      <FAQContent faq={faq} isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-12 md:px-16 pb-12 md:pb-16 text-black/60 text-lg leading-relaxed">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
