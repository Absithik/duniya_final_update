import { Users, GraduationCap, Building2, Briefcase } from "lucide-react";
import { UserAnimation } from "./animation";

export function UserSegmentationContent() {
  const segments = [
    {
      title: "DBHPS Learners",
      desc: "Structured preparation support from Prathmic to Praveen with syllabus-focused guided learning.",
      icon: <GraduationCap className="w-8 h-8" />,
      color: "bg-blue-50 text-blue-600 border-blue-200"
    },
    {
      title: "Working Professionals",
      desc: "Practical Hindi communication training designed for workplace confidence and everyday interaction.",
      icon: <Briefcase className="w-8 h-8" />,
      color: "bg-purple-50 text-purple-600 border-purple-200"
    },
    {
      title: "Serious Learners",
      desc: "Step-by-step Hindi learning for learners who want strong reading, writing, and speaking foundations.",
      icon: <Users className="w-8 h-8" />,
      color: "bg-accent/10 text-accent border-accent/20"
    },
    {
      title: "Spoken Hindi Learners",
      desc: "Natural conversation-based learning to build speaking confidence and comfort in everyday interactions.",
      icon: <Building2 className="w-8 h-8" />,
      color: "bg-green-50 text-green-600 border-green-200"
    }
  ];

  return (
    <div className="mt-20 relative bg-white border-t border-black/10 pt-20">
      <div className="flex flex-col items-center mb-16 px-6">
        <UserAnimation className="bg-black/5 px-6 py-2 rounded-full text-sm font-medium mb-6">
          Target Audience
        </UserAnimation>
        
        <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter text-center">
          WHO IS THIS FOR?
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-y border-black/10">
        {segments.map((seg, idx) => (
          <div key={idx} className={`relative p-10 border-b lg:border-b-0 lg:border-r border-black/10 last:border-r-0 last:border-b-0 group hover:bg-black/[0.02] transition-colors flex flex-col items-center text-center`}>
             <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border ${seg.color}`}>
                {seg.icon}
             </div>
             <h3 className="font-display text-3xl mb-3 tracking-tight">{seg.title}</h3>
             <p className="text-black/60 font-medium leading-relaxed">{seg.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
