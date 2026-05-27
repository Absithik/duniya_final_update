import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FinalCTAAnimation } from "./animation";

export function FinalCTAContent() {
  return (
    <div className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Micro CTA */}
        <div className="mb-20 text-center">
           <FinalCTAAnimation type="micro">
             <h3 className="text-2xl md:text-3xl font-display uppercase mb-6">Not Sure Your Level?</h3>
             <Link 
               href="/contact" 
               className="bg-black/5 text-black px-8 py-3 rounded-full font-bold text-sm transition-all hover:bg-black/10 inline-flex items-center gap-2"
             >
               Check Your Level <ArrowRight size={16} />
             </Link>
           </FinalCTAAnimation>
        </div>

        {/* Final CTA */}
        <FinalCTAAnimation
          type="main"
          className="bg-accent rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-accent/20"
        >
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
           <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tighter text-white mb-6 leading-tight">
                Start Your Hindi Learning Journey <br className="hidden md:block"/> with Structured Guidance
              </h2>
              <p className="text-white/80 text-lg md:text-xl font-medium mb-8 leading-relaxed">
                Build Hindi confidence step-by-step through live mentor-guided online learning.
              </p>
              <a
                 href="https://wa.me/919962312656?text=Hi!%20I%20am%20interested%20in%20learning%20Hindi%20with%20Knowledge%20Duniya."
                 target="_blank"
                 rel="noopener noreferrer"
                 className="bg-white text-accent px-10 py-5 rounded-full font-bold text-lg transition-transform hover:scale-105 inline-flex items-center gap-3 shadow-xl"
              >
                 Talk to Mentor on WhatsApp <div className="w-2.5 h-2.5 bg-accent rounded-full"></div>
              </a>
           </div>
        </FinalCTAAnimation>
      </div>
    </div>
  );
}
