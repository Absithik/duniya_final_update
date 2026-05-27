import { Plus, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { ValuePropBar } from "@/components/section/ValuePropBar";
import { CoursesHeaderAnimation, CourseCardAnimation } from "./animation";
import Image from "next/image";

const courses = [
  {
    title: "DBHPS Hindi Exam Program",
    subtitle: "Prathmic to Praveen Support",
    overview: "Structured preparation guidance for Dakshina Bharat Hindi Prachar Sabha examinations from Prathmic to Praveen. Live online mentor-guided sessions with structured progression.",
    skills: ["Reading & Writing", "Grammar Foundation", "Vocabulary Development", "Exam Preparation", "Structured Practice"],
    batch: "For DBHPS learners & serious students",
    cta: "Get Program Guidance",
    link: "https://wa.me/919962312656?text=Hi!%20I'm%20interested%20in%20the%20DBHPS%20Hindi%20Exam%20Program.",
    img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Spoken Hindi Program",
    subtitle: "Natural Conversations Focus",
    overview: "Build confidence in speaking Hindi naturally through guided conversation-based learning. Live online practical communication sessions with guided support.",
    skills: ["Pronunciation Focus", "Daily Conversations", "Listening Skills", "Practical Communication", "Speaking Confidence"],
    batch: "For professionals & beginners",
    cta: "Talk to Mentor",
    link: "https://wa.me/919962312656?text=Hi!%20I'm%20interested%20in%20the%20Spoken%20Hindi%20Program.",
    img: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Hindi Communication Skills",
    subtitle: "Workplace & Everyday Comfort",
    overview: "Improve communication confidence for workplace interaction, travel, and practical usage. Structured online sessions with mentor-guided communication practice.",
    skills: ["Workplace Communication", "Professional Confidence", "Practical Usage", "Real-Life Interaction", "Language Comfort"],
    batch: "For professionals & adult learners",
    cta: "Discuss Your Goals",
    link: "https://wa.me/919962312656?text=Hi!%20I'm%20interested%20in%20the%20Hindi%20Communication%20Skills%20Program.",
    img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop"
  }
];

export function CoursesContent() {
  return (
    <div className="pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="relative flex flex-col lg:flex-row items-center justify-between min-h-[50vh] border-b border-black/5 pb-20">
          {/* Corner Markers */}
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2">
            <Plus size={20} className="rotate-45 text-black" />
          </div>
          <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2">
            <Plus size={20} className="rotate-45 text-black" />
          </div>

          {/* Left: Text */}
          <div className="z-10 max-w-7xl">
            <CoursesHeaderAnimation />
          </div>
        </div>

        <ValuePropBar />

        {/* Vertical Line Divider */}
        <div className="flex flex-col items-center mt-20">
          <div className="w-px h-20 bg-black/5"></div>
          <div className="w.1.5 h-1.5 bg-red-500 rounded-full"></div>
        </div>

        {/* Courses Sections */}
        <div className="mt-20">
          <h2 className="font-display text-[8vw] md:text-[5vw] uppercase leading-none tracking-tighter mb-12 flex items-center gap-6">
            Our Hindi Programs
            <div className="flex-1 h-px bg-black/10"></div>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {courses.map((course, cIdx) => (
              <CourseCardAnimation key={cIdx}>
                <div className="w-full aspect-[4/3] rounded-[2rem] overflow-hidden mb-8 bg-black/5 relative">
                  <img
                    src={course.img}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>

                  {/* Recommended Batch Badge */}
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-lg">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    {course.batch}
                  </div>
                </div>

                <div className="flex flex-col flex-1">
                  <div className="flex flex-col mb-4">
                    <h3 className="text-3xl font-display uppercase tracking-tight mb-1">{course.title}</h3>
                    {course.subtitle && (
                      <span className="text-black/40 text-sm font-semibold uppercase tracking-wider">{course.subtitle}</span>
                    )}
                  </div>

                  <p className="text-black/60 text-sm leading-relaxed mb-6 font-medium">
                    {course.overview}
                  </p>

                  <div className="space-y-3 mb-8 flex-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-black/40 mb-2">Focus Areas</p>
                    {course.skills.map((skill, i) => (
                      <div key={i} className="flex items-center gap-3 text-black/70">
                        <CheckCircle2 size={16} className="text-accent" />
                        <span className="font-semibold text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between w-full px-8 py-4 bg-black/5 rounded-full hover:bg-black hover:text-white transition-all group/btn text-black"
                  >
                    <span className="font-bold text-xs uppercase tracking-widest">{course.cta}</span>
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black group-hover/btn:scale-110 transition-transform shadow-md">
                      <ArrowRight size={16} />
                    </div>
                  </a>
                </div>
              </CourseCardAnimation>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-32 pt-20 border-t border-black/5 flex flex-col items-center text-center">
          <h2 className="font-display text-[8vw] md:text-[6vw] uppercase leading-none tracking-tighter mb-8">
            Ready to start learning?
          </h2>
          <p className="text-black/60 text-lg max-w-xl mb-12">
            Speak directly with our mentor to clarify any questions and find the structured learning path that is perfect for you.
          </p>
          <a
            href="https://wa.me/919962312656?text=Hi!%20I'd%20like%20to%20get%20guidance%20on%20Hindi%20learning."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-white px-10 py-5 rounded-full font-bold text-lg btn-glow flex items-center gap-3 transition-transform hover:scale-105"
          >
            Talk to Mentor <span className="w-2.5 h-2.5 bg-white rounded-full"></span>
          </a>
        </div>
      </div>
    </div>
  );
}
