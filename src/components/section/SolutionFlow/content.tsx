import { Target, BookA, PenTool, CheckSquare, Award } from "lucide-react";
import { SolutionAnimation } from "./animation";

export function SolutionContent() {
  const steps = [
    { 
      name: "Learning Discussion", 
      desc: "Understand your current level and learning goals.",
      icon: <Target size={24} /> 
    },
    { 
      name: "Foundation Building", 
      desc: "Strengthen reading, writing, vocabulary, and pronunciation basics.",
      icon: <BookA size={24} /> 
    },
    { 
      name: "Structured Practice", 
      desc: "Regular guided learning sessions with practical exercises.",
      icon: <PenTool size={24} /> 
    },
    { 
      name: "Confidence Development", 
      desc: "Improve communication ability and exam readiness gradually.",
      icon: <CheckSquare size={24} /> 
    },
    { 
      name: "Consistent Progress", 
      desc: "Build long-term Hindi confidence through structured mentorship.",
      icon: <Award size={24} /> 
    }
  ];

  return (
    <div className="py-20 bg-black/5 relative border-b border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <SolutionAnimation 
            type="header" 
            className="font-display text-5xl md:text-6xl uppercase tracking-tighter"
          >
            LEARNING <span className="text-accent">JOURNEY</span>
          </SolutionAnimation>
        </div>

        <div className="flex flex-col md:flex-row items-start justify-between gap-4 md:gap-0 relative">
          {/* Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-10 left-0 w-full h-[2px] bg-black/10 z-0"></div>
 
          {steps.map((step, idx) => (
            <SolutionAnimation
              key={idx}
              idx={idx}
              type="step"
              className="relative z-10 flex flex-col items-center group w-full md:w-auto"
            >
              {/* Connecting Line for Mobile */}
              {idx !== 0 && <div className="block md:hidden w-[2px] h-8 bg-black/10 my-2"></div>}
              
              <div className="w-20 h-20 bg-white border-2 border-black/10 rounded-full flex items-center justify-center shadow-xl group-hover:border-accent group-hover:text-accent transition-all duration-300">
                {step.icon}
              </div>
              
              <div className="mt-6 font-bold text-center bg-white/60 backdrop-blur-sm px-4 py-3 border border-black/5 rounded-xl shadow-sm max-w-[200px] flex flex-col gap-1">
                <div className="text-sm md:text-base text-black/85 leading-tight">{step.name}</div>
                <div className="text-[10px] md:text-xs text-black/50 font-semibold leading-normal normal-case">{step.desc}</div>
              </div>
            </SolutionAnimation>
          ))}
        </div>
      </div>
    </div>
  );
}
