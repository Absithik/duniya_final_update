"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Globe, Lightbulb, TrendingUp, MonitorPlay } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  { icon: Globe, title: "Global Reach", desc: "Expanding your brand presence internationally." },
  { icon: Lightbulb, title: "Innovation", desc: "Cutting edge solutions for modern problems." },
  { icon: TrendingUp, title: "Growth Analytics", desc: "Data driven approaches to scale your business." },
  { icon: MonitorPlay, title: "Digital Craft", desc: "Beautifully designed digital products." },
];

export function Services() {
  const containerRef = useRef(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".service-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-foreground/[0.02]">
      <div className="container mx-auto px-4">
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Services that scale.</h2>
          <p className="text-foreground/70 text-lg">We provide everything you need to establish a dominant online presence.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((srv, i) => {
            const Icon = srv.icon;
            return (
              <div key={i} className="service-card p-8 rounded-2xl bg-background border border-foreground/5 hover:border-foreground/10 hover:-translate-y-2 transition-all shadow-sm hover:shadow-xl dark:shadow-none">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center mb-6">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{srv.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{srv.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
