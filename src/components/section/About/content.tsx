import Image from "next/image";
import { AboutHeaderAnimation } from "./animation";

export function AboutContent() {
  return (
    <div className="pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Left: Text */}
        <div className="z-10 max-w-7xl">
          <AboutHeaderAnimation />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mt-10 lg:mt-20">
          <div className="aspect-square bg-black/5 rounded-3xl order-2 lg:order-1 relative">
            <div className="absolute top-0 left-0 -translate-y-1/2 -translate-x-1/2 text-black z-20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z" />
              </svg>
            </div>
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 text-black z-20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z" />
              </svg>
            </div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 text-black z-20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z" />
              </svg>
            </div>
            <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2 text-black z-20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z" />
              </svg>
            </div>

            <img
              src="/assets/animi.png"
              alt="Dhunya"
              className="w-full h-full object-cover p-10 relative z-10"
            />
            <div className="absolute top-8 left-8 bg-white px-6 py-3 rounded-2xl shadow-xl z-20 font-bold border border-black/5">
              28 Years Experience
            </div>
            <div className="absolute bottom-8 right-8 bg-accent text-white px-6 py-3 rounded-2xl shadow-xl z-20 font-bold">
              5 Years on YouTube
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="font-display text-4xl uppercase mb-6">About the Mentor</h2>
            <p className="text-2xl font-medium leading-relaxed mb-8">
              Structured Hindi learning guided with patience, clarity, and practical understanding for Tamil learners.
            </p>
            <p className="text-black/60 text-lg leading-relaxed mb-8">
              Learning a new language becomes easier when the guidance is structured, supportive, and easy to understand. Knowledge Duniya was created to help Tamil learners approach Hindi with confidence instead of fear or hesitation.
            </p>
            <p className="text-black/60 text-lg leading-relaxed mb-12">
              Our teaching approach focuses on: step-by-step learning, practical understanding, communication confidence, and long-term consistency.
            </p>

            <div className="space-y-6">
              <h3 className="font-display text-2xl uppercase border-b border-black/10 pb-2">Who the Programs are Designed For</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-black/70 text-base font-bold">
                <li className="flex items-center gap-2">✓ DBHPS exam learners</li>
                <li className="flex items-center gap-2">✓ Working professionals</li>
                <li className="flex items-center gap-2">✓ College students</li>
                <li className="flex items-center gap-2">✓ Spoken Hindi learners</li>
                <li className="flex items-center gap-2 md:col-span-2">✓ Tamil learners starting from basics</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          <div className="bg-black/5 p-10 lg:p-12 rounded-3xl flex flex-col justify-center">
            <h2 className="font-display text-3xl uppercase mb-6">Calm Learning. Clear Understanding. <br/><span className="text-accent">Consistent Progress.</span></h2>
            <p className="text-black/80 text-lg leading-relaxed mb-6">
              The goal is not rushed learning or memorization. The focus is: understanding concepts clearly, improving confidence gradually, and building practical language ability through structured learning.
            </p>
            <p className="text-black/80 text-lg leading-relaxed font-bold">
              Every learner progresses differently. The teaching style is designed to support that journey patiently.
            </p>
          </div>

          <div className="bg-black text-white p-10 lg:p-12 rounded-3xl">
            <h2 className="font-display text-4xl uppercase mb-8">Learning Approach</h2>
            <ul className="space-y-6 text-base">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 font-bold text-accent mt-1">1</div>
                <div>
                  <div className="font-bold text-lg mb-1 text-accent">Structured Foundation</div>
                  <div className="text-white/70 text-sm leading-normal">Build strong basics before moving toward advanced communication and exams.</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 font-bold text-accent mt-1">2</div>
                <div>
                  <div className="font-bold text-lg mb-1 text-accent">Practical Communication</div>
                  <div className="text-white/70 text-sm leading-normal">Focus on real understanding instead of theoretical memorization alone.</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 font-bold text-accent mt-1">3</div>
                <div>
                  <div className="font-bold text-lg mb-1 text-accent">Guided Support</div>
                  <div className="text-white/70 text-sm leading-normal">Consistent mentor guidance throughout the learning process.</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-28 bg-accent rounded-[3rem] p-12 md:p-16 text-center text-white shadow-2xl">
          <h2 className="font-display text-4xl uppercase mb-4">Discuss Your Learning Goals</h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-8 font-medium">
            Get guidance on choosing the right learning path based on your current level and goals.
          </p>
          <a
             href="https://wa.me/919962312656?text=Hi!%20I'd%20like%20to%20discuss%20my%20Hindi%20learning%20goals."
             target="_blank"
             rel="noopener noreferrer"
             className="bg-white text-accent px-10 py-5 rounded-full font-bold text-lg transition-transform hover:scale-105 inline-block shadow-lg"
          >
             Talk to Mentor
          </a>
        </div>

      </div>
    </div>
  );
}
