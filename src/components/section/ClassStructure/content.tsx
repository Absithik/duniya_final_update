import { Clock, CalendarDays, RotateCcw, Edit3, Speech, CheckCircle, BookOpen } from "lucide-react";
import { ClassAnimation } from "./animation";

export function ClassContent() {
  return (
    <div className="py-20 relative bg-black text-white">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <ClassAnimation>
          <div className="flex flex-col items-center mb-16 px-6 text-center">
            <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter text-white">
              HOW CLASSES <span className="text-accent">WORK</span>
            </h2>
            <p className="text-white/60 mt-4 text-lg">Structured formats optimized for retention and practice</p>
          </div>
        </ClassAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Weekday Batch */}
          <ClassAnimation>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 relative overflow-hidden group hover:bg-white/10 transition-colors h-full">
              <div className="flex justify-between items-start mb-8 border-b border-white/10 pb-8">
                <div>
                   <h3 className="font-display text-3xl mb-2">Weekly Batches</h3>
                   <p className="text-white/60">5 days a week</p>
                </div>
                <div className="w-16 h-16 rounded-full bg-accent/20 text-accent flex items-center justify-center">
                   <Clock size={28} />
                </div>
              </div>
              
              <div className="mb-6 font-bold text-xl text-accent">45 Min Session Breakup</div>
              <div className="space-y-4">
                 <div className="flex items-center gap-4"><RotateCcw className="text-white/40" /> <span>Revision of previous session</span></div>
                 <div className="flex items-center gap-4"><BookOpen className="text-white/40" /> <span>New Concept Learning</span></div>
                 <div className="flex items-center gap-4"><Edit3 className="text-white/40" /> <span>Live Practice</span></div>
                 <div className="flex items-center gap-4"><Speech className="text-white/40" /> <span>Instant Feedback</span></div>
              </div>
            </div>
          </ClassAnimation>

          {/* Weekend Batch */}
          <ClassAnimation>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 relative overflow-hidden group hover:bg-white/10 transition-colors h-full">
              <div className="flex justify-between items-start mb-8 border-b border-white/10 pb-8">
                <div>
                   <h3 className="font-display text-3xl mb-2">Weekend Batches</h3>
                   <p className="text-white/60">Saturday & Sunday</p>
                </div>
                <div className="w-16 h-16 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">
                   <CalendarDays size={28} />
                </div>
              </div>
              
              <div className="mb-6 font-bold text-xl text-blue-400">90 Min Deep Learning</div>
              <div className="space-y-4">
                 <div className="flex items-center gap-4"><CheckCircle className="text-white/40" /> <span>Intensive Grammar Focus</span></div>
                 <div className="flex items-center gap-4"><CheckCircle className="text-white/40" /> <span>Long-form Writing Correction</span></div>
                 <div className="flex items-center gap-4"><CheckCircle className="text-white/40" /> <span>Weekly Test Assignments</span></div>
                 <div className="flex items-center gap-4"><CheckCircle className="text-white/40" /> <span>Doubt Clearing Sessions</span></div>
              </div>
            </div>
          </ClassAnimation>
        </div>
      </div>
    </div>
  );
}
