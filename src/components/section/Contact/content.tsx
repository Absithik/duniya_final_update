import { FAQItem } from "@/components/section/FAQItem";

export function ContactContent() {
  return (
    <div className="pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="font-display text-[12vw] lg:text-[8vw] uppercase leading-none tracking-tighter mb-6">Contact Knowledge Duniya</h1>
          <p className="text-xl text-black/60 max-w-3xl mx-auto leading-relaxed">
            Discuss your learning goals and get guidance on choosing the right Hindi learning program. Whether you are preparing for DBHPS exams, improving spoken Hindi, or building communication confidence, guidance is available to help you choose the right learning path.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left Column: Form */}
          <div className="bg-black/5 p-10 lg:p-12 rounded-3xl">
            <h2 className="font-display text-4xl uppercase mb-3">Program Inquiry</h2>
            <p className="text-black/60 mb-8 text-sm font-semibold leading-relaxed">
              Share your learning goals and current level for personalized guidance.
            </p>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest text-black/60 mb-2">Name</label>
                <input type="text" className="w-full bg-white border border-black/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors" placeholder="Your full name" />
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest text-black/60 mb-2">WhatsApp Number</label>
                <input type="tel" className="w-full bg-white border border-black/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors" placeholder="Your WhatsApp number" />
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest text-black/60 mb-2">Learning Goal</label>
                <input type="text" className="w-full bg-white border border-black/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors" placeholder="e.g., Speak fluently, pass exams, school basics" />
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest text-black/60 mb-2">Program Interest</label>
                <select className="w-full bg-white border border-black/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors appearance-none" defaultValue="">
                  <option value="" disabled>Select a program</option>
                  <option value="exam">DBHPS Hindi Exam Program</option>
                  <option value="spoken">Spoken Hindi Program</option>
                  <option value="communication">Hindi Communication Skills Program</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest text-black/60 mb-2">Current Hindi Level</label>
                <select className="w-full bg-white border border-black/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors appearance-none" defaultValue="">
                  <option value="" disabled>Select your level</option>
                  <option value="beginner">Absolute Beginner</option>
                  <option value="read-write">Basic Reading & Writing</option>
                  <option value="intermediate">Intermediate Level</option>
                  <option value="advanced">Advanced Level</option>
                </select>
              </div>
              <button type="button" className="w-full bg-accent text-white px-8 py-5 rounded-xl font-bold text-lg btn-glow mt-4">
                Begin Your Hindi Learning Journey
              </button>
            </form>
          </div>

          {/* Right Column: Contact Info & FAQ */}
          <div className="space-y-16">
            <div>
              <h2 className="font-display text-4xl uppercase mb-8">Contact Options</h2>
              <div className="space-y-8">
                <div className="flex items-center gap-6 bg-black/5 p-6 rounded-3xl border border-black/5 hover:border-accent transition-all">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center text-3xl">
                    📱
                  </div>
                  <div>
                    <div className="text-sm font-bold uppercase tracking-widest text-black/40 mb-1">WhatsApp Support</div>
                    <div className="text-xs text-black/50 font-semibold mb-2">Talk directly for program guidance and learning questions.</div>
                    <a href="https://wa.me/919962312656?text=Hi!%20I'm%20looking%20for%20Hindi%20program%20guidance." target="_blank" rel="noopener noreferrer" className="text-2xl font-bold hover:text-accent transition-colors">
                      +91 99623 12656
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-4xl uppercase mb-8">Quick Support FAQ</h2>
              <div className="space-y-4">
                {[
                  { q: "Are the classes conducted online?", a: "Yes. All classes are conducted through structured live online sessions with mentor guidance." },
                  { q: "Is this suitable for beginners?", a: "Yes. Programs are designed for learners starting from basic Hindi levels as well." },
                  { q: "Are DBHPS exams covered?", a: "Yes. Guidance is available for Dakshina Bharat Hindi Prachar Sabha exams from Prathmic to Praveen." }
                ].map((faq, idx) => (
                  <FAQItem key={idx} faq={faq} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
