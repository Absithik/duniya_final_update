"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from 'next/link';

export function Hero() {
  const comp = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const t1 = gsap.timeline();
      t1.from("#hero-title", {
        y: "+=30",
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.2
      }).from("#hero-desc", {
        y: "+=20",
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.6").from("#hero-buttons", {
        y: "+=20",
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.6");
    }, comp);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={comp} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background elegant gradient/blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 dark:bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <h1 
          id="hero-title"
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 opacity-100"
        >
          Crafting Digital<br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Masterpieces.</span>
        </h1>
        
        <p 
          id="hero-desc"
          className="text-lg md:text-2xl text-foreground/70 max-w-2xl mx-auto mb-10"
        >
          We build premium, high-performance web experiences for modern international business brands.
        </p>
        
        <div id="hero-buttons" className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/contact"
            className="px-8 py-4 rounded-full bg-foreground text-background font-semibold hover:scale-105 transition-transform shadow-xl shadow-foreground/10"
          >
            Start a Project
          </Link>
          <Link 
            href="/courses"
            className="px-8 py-4 rounded-full bg-background border border-foreground/10 text-foreground font-semibold hover:bg-foreground/5 transition-colors"
          >
            Explore Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
