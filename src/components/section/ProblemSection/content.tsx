import { AlertTriangle, XCircle, HelpCircle, BookOpen } from "lucide-react";
import { ProblemAnimation } from "./animation";

export function ProblemContent() {
  const problems = [
    {
      title: "No Structured Progression",
      icon: <BookOpen className="text-white" size={24} />
    },
    {
      title: "Confusion About DBHPS Levels",
      icon: <HelpCircle className="text-white" size={24} />
    },
    {
      title: "Weak Grammar Foundation",
      icon: <AlertTriangle className="text-white" size={24} />
    },
    {
      title: "No Writing Correction",
      icon: <XCircle className="text-white" size={24} />
    }
  ];

  return (
    <div className="bg-black text-white relative py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <ProblemAnimation type="header">
              <div className="bg-white/10 px-6 py-2 rounded-full text-sm font-medium inline-block mb-6 backdrop-blur-sm border border-white/10">
                The Core Issue
              </div>
              <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-6 leading-none">
                WHY STUDENTS <span className="text-accent">STRUGGLE</span> IN HINDI
              </h2>
              <p className="text-white/60 text-lg md:text-xl max-w-lg mb-8">
                Most students learn Hindi as a chore without understanding the fundamentals. Without a proper roadmap, passing certification exams becomes incredibly difficult.
              </p>
            </ProblemAnimation>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {problems.map((prob, idx) => (
              <ProblemAnimation
                key={idx}
                idx={idx}
                type="card"
                className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors"
              >
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                  {prob.icon}
                </div>
                <h3 className="font-bold text-xl leading-tight">{prob.title}</h3>
              </ProblemAnimation>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
