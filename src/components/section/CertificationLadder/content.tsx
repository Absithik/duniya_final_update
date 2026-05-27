import { CertificationAnimation } from "./animation";

export function CertificationContent() {
  const programs = [
    {
      name: "DBHPS Hindi Exam Program",
      desc: "Structured guidance from Prathmic to Praveen with syllabus-oriented learning and mentor support.",
      details: ["Prathmic to Praveen", "Syllabus-Oriented", "Mentor Support", "Exam Guidance"],
      color: "bg-blue-50 text-blue-600 border-blue-200"
    },
    {
      name: "Spoken Hindi Program",
      desc: "Build confidence in speaking Hindi naturally through practical conversation-based learning.",
      details: ["Natural Conversations", "Practical Speaking", "Vocabulary Building", "Pronunciation Focus"],
      color: "bg-green-50 text-green-600 border-green-200"
    },
    {
      name: "Hindi Communication Skills",
      desc: "Improve workplace and daily communication confidence with guided Hindi practice.",
      details: ["Workplace Confidence", "Daily Interaction", "Language Comfort", "Guided Practice"],
      color: "bg-orange-50 text-orange-600 border-orange-200"
    }
  ];

  return (
    <div className="py-20 relative bg-white border-b border-black/10">
      <div className="flex flex-col items-center mb-16 px-6">
        <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter text-center">
          PROGRAMS <span className="text-accent">PREVIEW</span>
        </h2>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col gap-8">
          {programs.map((prog, idx) => (
            <CertificationAnimation
              key={idx}
              idx={idx}
              className={`flex flex-col md:flex-row items-stretch border border-black/10 rounded-3xl overflow-hidden shadow-sm group hover:shadow-xl transition-shadow`}
            >
              <div className={`${prog.color} p-8 md:w-80 flex-shrink-0 flex flex-col justify-center border-r border-black/10`}>
                <h3 className="font-display text-2xl uppercase mb-2 leading-tight">{prog.name}</h3>
                <p className="text-xs font-semibold leading-relaxed opacity-80">{prog.desc}</p>
              </div>
              <div className="flex-1 p-8 bg-white grid grid-cols-2 md:flex md:flex-row items-center gap-4">
                {prog.details.map((detail, sIdx) => (
                  <div key={sIdx} className="flex-1 bg-black/5 rounded-2xl p-4 relative border border-black/5 hover:bg-black/10 transition-colors text-center">
                    <div className="font-bold text-sm text-black/80">{detail}</div>
                  </div>
                ))}
              </div>
            </CertificationAnimation>
          ))}
        </div>
      </div>
    </div>
  );
}
