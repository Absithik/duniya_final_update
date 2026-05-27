"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ServiceContent } from "./content";

export function ServiceAnimation({ service }: { service: any }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`transition-colors duration-500 ${isOpen ? 'bg-black/[0.02]' : 'bg-white'}`}>
      <ServiceContent service={service} isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-10 pb-12 pt-0 flex flex-col md:flex-row gap-12 items-start">
              <div className="flex-1">
                <p className="text-xl text-black/60 leading-relaxed max-w-2xl mb-10">
                  {service.desc}
                </p>
                <div className="flex flex-wrap gap-3">
                  {service.tags.map((tag: string, tIdx: number) => (
                    <span key={tIdx} className="bg-black/5 px-6 py-3 rounded-full text-sm font-bold hover:bg-accent hover:text-white transition-colors cursor-default">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="w-full md:w-64 aspect-square relative">
                <motion.img 
                  initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  src={service.img} 
                  alt={service.title}
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
