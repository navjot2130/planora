import React from 'react';
import Header from '../components/Header';
import { 
  Plus, 
  X, 
  PlusCircle, 
  Sparkles, 
  Lightbulb, 
  Coffee, 
  Share2, 
  Timer, 
  BatteryCharging, 
  Flag
} from 'lucide-react';
import { motion } from 'motion/react';

export default function AIPlanner() {
  const timeline = [
    { 
      time: '08:00 AM', 
      duration: '90 MINS', 
      title: 'Deep Work: Strategy Phase', 
      desc: 'Concentrate on the core logic of the Q4 Roadmap. Zero notifications mode recommended.',
      tag: 'Focus Block',
      badges: ['#Strategic', '#Solo'],
      color: 'border-primary'
    },
    { 
      time: '10:00 AM', 
      duration: '45 MINS', 
      title: 'Collaborative Sync', 
      desc: 'Review initial roadmap assumptions with the Design and Engineering leads.',
      tag: 'Sync',
      color: 'border-tertiary',
      isSync: true
    },
    { 
      time: '11:00 AM', 
      duration: '15 MINS', 
      isBreak: true
    },
    { 
      time: '11:15 AM', 
      duration: '60 MINS', 
      title: 'Execution & Refinement', 
      desc: 'Implement feedback from sync and finalize the first draft documentation.',
      tag: 'Admin',
      color: 'border-primary-container'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Daily Planner" subtitle="October 24, 2023" />
      
      <div className="pt-24 px-8 pb-12 max-w-7xl mx-auto w-full grid grid-cols-12 gap-8">
        
        {/* Input Section: Goal Setting */}
        <section className="col-span-12 lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl editorial-title text-on-surface">Cognitive Alignment</h2>
            <p className="text-on-surface-variant leading-relaxed">Define your primary objectives for today. Our AI will craft an optimal flow state schedule based on your energy patterns.</p>
          </div>
          
          <div className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-sm border border-slate-100 space-y-8">
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-on-surface tracking-wide uppercase">Primary Objective</label>
              <input 
                className="w-full bg-surface-container-low border-none rounded-2xl px-4 py-4 text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" 
                placeholder="e.g., Finalize Q4 Strategic Roadmap" 
                type="text"
              />
            </div>
            
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-on-surface tracking-wide uppercase">Supporting Tasks</label>
              <div className="space-y-3">
                {[1, 2].map(i => (
                  <div key={i} className="flex gap-3">
                    <input className="flex-1 bg-surface-container-low border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 shadow-inner" placeholder={`Task ${i}`} type="text" />
                    <button className="w-12 h-11 flex items-center justify-center rounded-xl bg-surface-container-high text-on-surface-variant hover:bg-slate-200 transition-colors">
                      <X size={18} />
                    </button>
                  </div>
                ))}
                <button className="flex items-center gap-2 text-primary font-semibold text-sm hover:translate-x-1 transition-transform">
                  <PlusCircle size={18} />
                  <span>Add another task</span>
                </button>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <label className="block text-sm font-semibold text-on-surface tracking-wide uppercase">Energy Level</label>
              <div className="grid grid-cols-3 gap-3">
                <button className="py-3 rounded-xl border border-slate-200 text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container hover:border-transparent transition-all">Low</button>
                <button className="py-3 rounded-xl border border-primary text-primary bg-primary-container/20 font-bold">Optimal</button>
                <button className="py-3 rounded-xl border border-slate-200 text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container hover:border-transparent transition-all">Peak</button>
              </div>
            </div>

            <button className="w-full py-5 bg-gradient-to-r from-primary to-tertiary-container text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all">
              <Sparkles size={24} fill="currentColor" />
              Generate Plan
            </button>
          </div>

          {/* AI Insight Card */}
          <div className="glass-panel rounded-2xl p-6 border border-white shadow-sm relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-tertiary mb-3">
                <Lightbulb size={20} />
                <span className="text-xs font-bold tracking-widest uppercase">AI Insight</span>
              </div>
              <p className="text-sm text-on-secondary-container leading-relaxed italic">
                "Based on your 10:00 AM meeting density, I've reserved 8:00 AM - 9:30 AM for your Deep Work block. This aligns with your peak focus metrics from last Tuesday."
              </p>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-tertiary/10 blur-3xl rounded-full"></div>
          </div>
        </section>

        {/* Output Section: Timeline View */}
        <section className="col-span-12 lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-headline font-bold text-on-surface">Optimized Flow</h2>
            <div className="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-full border border-slate-200">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">AI Generated</span>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-[3rem] p-8 relative min-h-[600px] border border-slate-100">
            {/* Timeline Vertical Line */}
            <div className="absolute left-10 top-12 bottom-12 w-px bg-gradient-to-b from-primary via-tertiary to-slate-200"></div>
            <div className="space-y-12 relative">
              {timeline.map((item, idx) => (
                <div key={idx} className="relative pl-12 flex items-start group">
                  <div className={`absolute left-[-5px] top-1.5 w-[11px] h-[11px] rounded-full ring-4 ring-white z-10 ${item.isBreak ? 'bg-slate-300' : 'bg-primary'}`}></div>
                  
                  {item.isBreak ? (
                    <div className="flex-1 flex flex-col md:flex-row gap-6">
                      <div className="w-24 shrink-0 pt-1">
                        <span className="text-sm font-bold text-on-surface-variant opacity-60">11:00 AM</span>
                        <div className="text-[10px] text-on-surface-variant font-medium mt-1">15 MINS</div>
                      </div>
                      <div className="flex-1 py-2 flex items-center gap-4">
                        <div className="h-px flex-1 bg-slate-200"></div>
                        <div className="flex items-center gap-2 text-on-surface-variant/60 font-semibold text-xs italic tracking-widest uppercase">
                          <Coffee size={14} />
                          Cognitive Reset
                        </div>
                        <div className="h-px flex-1 bg-slate-200"></div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col md:flex-row gap-6">
                      <div className="w-24 shrink-0 pt-1">
                        <span className={`text-sm font-bold ${item.isSync ? 'text-tertiary' : 'text-primary'}`}>{item.time}</span>
                        <div className="text-[10px] text-on-surface-variant font-medium mt-1 uppercase font-bold tracking-widest">{item.duration}</div>
                      </div>
                      <div className={`flex-1 bg-white rounded-[2rem] p-6 shadow-sm border-l-4 ${item.color} group-hover:shadow-md transition-shadow`}>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-lg font-bold text-on-surface editorial-title">{item.title}</h3>
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                            item.tag === 'Focus Block' ? 'bg-primary-container/30 text-on-primary-container' : 'bg-tertiary-container/10 text-tertiary'
                          }`}>
                            {item.tag}
                          </span>
                        </div>
                        <p className="text-sm text-on-surface-variant leading-relaxed mb-4">{item.desc}</p>
                        {item.badges && (
                          <div className="flex gap-2">
                            {item.badges.map(b => (
                              <span key={b} className="text-[10px] px-2 py-1 rounded-md bg-surface-container text-on-surface-variant font-medium">{b}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom Sharing Action */}
            <div className="absolute bottom-10 right-10">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 bg-on-surface text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center"
              >
                <Share2 size={24} />
              </motion.button>
            </div>
          </div>

          {/* Footer Summary Chips */}
          <div className="flex flex-wrap gap-4 pt-4">
            <div className="bg-surface-container-highest/40 px-5 py-3 rounded-2xl flex items-center gap-3 border border-slate-100">
              <Timer className="text-primary" size={24} />
              <div>
                <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest leading-tight">Total Focus</div>
                <div className="text-sm font-bold text-on-surface">4.5 Hours</div>
              </div>
            </div>
            <div className="bg-surface-container-highest/40 px-5 py-3 rounded-2xl flex items-center gap-3 border border-slate-100">
              <BatteryCharging className="text-tertiary" size={24} />
              <div>
                <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest leading-tight">Energy Peak</div>
                <div className="text-sm font-bold text-on-surface">10:00 AM</div>
              </div>
            </div>
            <div className="bg-surface-container-highest/40 px-5 py-3 rounded-2xl flex items-center gap-3 border border-slate-100">
              <Flag className="text-secondary" size={24} />
              <div>
                <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest leading-tight">Priority</div>
                <div className="text-sm font-bold text-on-surface">High</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
