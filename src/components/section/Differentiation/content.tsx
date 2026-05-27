import { CheckCircle2, X } from "lucide-react";
import { DifferentiationAnimation } from "./animation";

export function DifferentiationContent() {
  const points = [
    { 
      bad: "Random Lessons & Shortcuts", 
      good: "Structured Learning Approach",
      desc: "Hindi learning designed with clear progression instead of random shortcuts."
    },
    { 
      bad: "Standard Rushed Methods", 
      good: "Tamil-Friendly Teaching",
      desc: "Concepts explained comfortably to help Tamil learners understand confidently."
    },
    { 
      bad: "Lack of Personal Guidance", 
      good: "Mentor-Led Guidance",
      desc: "Consistent support and guidance throughout the learning journey."
    },
    { 
      bad: "Single Exam-Only Focus", 
      good: "Communication + Exam Balance",
      desc: "Programs designed to improve both practical communication and academic confidence."
    }
  ];

  return (
    <div className="py-20 relative bg-black/[0.02] border-b border-black/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-16 px-6">
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter text-center">
            WHY KNOWLEDGE <span className="text-accent">DUNIYA</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-[2rem] border border-black/10 shadow-xl overflow-hidden">
          <div className="grid grid-cols-2 bg-black/5 p-6 border-b border-black/10">
            <div className="text-center font-bold text-black/40 text-lg">Traditional Centers</div>
            <div className="text-center font-display text-2xl text-accent">Knowledge Duniya</div>
          </div>
          
          <div className="flex flex-col">
            {points.map((pt, idx) => (
              <DifferentiationAnimation 
                key={idx}
                idx={idx}
                className="grid grid-cols-2 p-6 md:p-8 border-b border-black/5 last:border-0 hover:bg-black/[0.01] transition-colors items-center"
              >
                <div className="flex items-center justify-center gap-3 text-black/60 font-medium opacity-60">
                  <X className="text-red-400" size={20} />
                  <span className="text-center">{pt.bad}</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <div className="flex items-center justify-center gap-3 font-bold text-black text-lg">
                    <CheckCircle2 className="text-accent" size={24} />
                    <span className="text-center text-accent">{pt.good}</span>
                  </div>
                  <div className="text-xs text-black/50 text-center font-medium mt-1 leading-normal max-w-xs">
                    {pt.desc}
                  </div>
                </div>
              </DifferentiationAnimation>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
