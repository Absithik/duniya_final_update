import { PlaySquare, Award } from "lucide-react";
import { AuthorityTextAnimation } from "./animation";

export function AuthorityContent() {
  return (
    <div className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Image Side */}
          <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square bg-black/5 rounded-[3rem] p-10 flex items-end justify-center">
            <img
              src="/assets/animi_about.png"
              alt="Mentor"
              className="w-full h-[90%] object-contain relative z-10 drop-shadow-2xl"
            />
            <div className="absolute top-10 left-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-pulse">
              <PlaySquare className="text-red-600" size={24} />
              <div className="font-bold text-sm">5 Years on YouTube</div>
            </div>
            <div className="absolute bottom-10 right-10 bg-accent text-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
              <Award size={24} />
              <div className="font-bold text-sm">DBHPS Expert</div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <AuthorityTextAnimation>
              <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-8 leading-none">
                Learn with Structured <span className="text-accent">Mentor Guidance</span>
              </h2>
              <p className="text-black/60 text-lg md:text-xl mb-4 leading-relaxed">
                Knowledge Duniya was created with a simple goal — to help Tamil learners learn Hindi in a structured, comfortable, and confidence-building environment.
              </p>
              <p className="text-black/60 text-lg md:text-xl mb-4 leading-relaxed font-semibold">
                Our learning approach focuses on: patience, clarity, consistency, and practical understanding.
              </p>
              <p className="text-black/60 text-lg md:text-xl mb-8 leading-relaxed">
                Whether you are preparing for DBHPS exams, improving communication skills, or starting Hindi from the basics, the focus remains the same: structured learning with proper mentor guidance.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-8 border-t border-black/10">
                <div>
                  <div className="text-4xl font-display text-accent mb-2">10k+</div>
                  <div className="text-sm font-bold text-black/60 uppercase tracking-wider">Students Impacted</div>
                </div>
                <div>
                  <div className="text-4xl font-display text-accent mb-2">28y</div>
                  <div className="text-sm font-bold text-black/60 uppercase tracking-wider">Teaching Legacy</div>
                </div>
              </div>
            </AuthorityTextAnimation>
          </div>

        </div>
      </div>
    </div>
  );
}
