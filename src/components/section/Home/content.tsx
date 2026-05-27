import { HomeHeroSection } from "./animation";
import { ValuePropBar } from "@/components/section/ValuePropBar";
import { UserSegmentation } from "@/components/section/UserSegmentation";
import { ProblemSection } from "@/components/section/ProblemSection";
import { SolutionFlow } from "@/components/section/SolutionFlow";
import { CertificationLadder } from "@/components/section/CertificationLadder";
import { Differentiation } from "@/components/section/Differentiation";
import { AuthoritySection } from "@/components/section/AuthoritySection";
import { ClassStructure } from "@/components/section/ClassStructure";
import { TestimonialSection } from "@/components/section/TestimonialSection";
import { FinalCTASection } from "@/components/section/FinalCTASection";
import { FAQItem } from "@/components/section/FAQItem";

const FAQS = [
  { q: "Are the classes conducted online?", a: "Yes. All classes are conducted through structured live online sessions with mentor guidance." },
  { q: "Is this suitable for beginners?", a: "Yes. Programs are designed for learners starting from basic Hindi levels as well." },
  { q: "Are DBHPS exams covered?", a: "Yes. Guidance is available for Dakshina Bharat Hindi Prachar Sabha exams from Prathmic to Praveen." },
  { q: "Is spoken Hindi included?", a: "Yes. Communication confidence and spoken Hindi practice are part of the learning approach." },
  { q: "Are classes suitable for working professionals?", a: "Yes. The learning structure is designed to support both students and working professionals." },
  { q: "Will mentor support be available?", a: "Yes. The focus is on guided learning with consistent mentor support throughout the program." }
];

export function HomeContent() {
  return (
    <div className="pb-20 px-6">
      <div className="max-w-8xl mx-auto">
        <HomeHeroSection />
        <ValuePropBar />
      </div>

      <UserSegmentation />
      <ProblemSection />
      <SolutionFlow />
      <CertificationLadder />
      <Differentiation />
      <AuthoritySection />
      <ClassStructure />

      <div className="max-w-7xl mx-auto px-6 mt-20 border-t border-black/10">
        <TestimonialSection />
      </div>

      <div className="max-w-4xl mx-auto mt-28 mb-10 px-6">
        <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter text-center mb-16">
          FAQ <span className="text-accent">Section</span>
        </h2>
        <div className="border-t border-black/10 divide-y divide-black/10">
          {FAQS.map((faq, idx) => (
            <FAQItem key={idx} faq={faq} />
          ))}
        </div>
      </div>

      <FinalCTASection />
    </div>
  );
}
