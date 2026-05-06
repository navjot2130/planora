import React from 'react';
import Header from '../components/Header';
import { 
  TrendingUp, 
  Check, 
  MoreVertical, 
  ArrowRight, 
  ShieldAlert, 
  Clock, 
  Verified,
  Sparkles,
  Command,
  Brain
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  const protocol = [
    { title: 'Synthesize Q3 Strategy Document', time: '9:30 AM - 11:00 AM', tag: 'Strategic', type: 'Deep Work Session' },
    { title: 'Review AI Architecture Proposal', time: '1:00 PM - 2:00 PM', tag: 'Technical', type: 'Collaborative' },
    { title: 'Inbox Zero Maintenance', time: 'Completed at 8:45 AM', tag: 'Admin', completed: true },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Good morning, Julian." subtitle="Your cognitive workspace is optimized. You have 4 focus-heavy tasks today." />
      
      <div className="pt-24 px-8 pb-12 max-w-7xl mx-auto w-full">
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-12 gap-6">
          
          {/* Motivational AI Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="col-span-12 lg:col-span-8 relative overflow-hidden rounded-[2.5rem] bg-surface-container-lowest p-8 flex flex-col md:flex-row items-center gap-8 group shadow-sm border border-slate-100"
          >
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-tertiary-container/10 rounded-full blur-3xl group-hover:bg-tertiary-container/20 transition-colors"></div>
            <div className="relative z-10 w-24 h-24 flex-shrink-0 bg-gradient-to-br from-primary to-tertiary-container rounded-3xl flex items-center justify-center transform -rotate-6 group-hover:rotate-0 transition-transform duration-500">
              <Sparkles className="text-white" size={48} fill="white" />
            </div>
            <div className="relative z-10">
              <div className="inline-flex items-center px-3 py-1 bg-primary-container text-on-primary-container text-xs font-bold rounded-full mb-4 tracking-wider uppercase">AI Insights</div>
              <p className="text-2xl font-bold text-on-surface leading-tight italic">
                "Productivity isn't about doing more, it's about doing what matters most. Today, your peak cognitive window is between 10 AM and 12 PM. Shield it."
              </p>
              <div className="mt-4 flex items-center text-primary font-bold text-sm cursor-pointer group/btn">
                Learn more about your focus cycle 
                <ArrowRight className="ml-1 group-hover/btn:translate-x-1 transition-transform" size={16} />
              </div>
            </div>
          </motion.div>

          {/* Productivity Score Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="col-span-12 lg:col-span-4 bg-surface-container-low rounded-[2.5rem] p-8 flex flex-col justify-between shadow-sm border border-slate-100"
          >
            <div>
              <h3 className="text-on-surface-variant text-sm font-bold uppercase tracking-widest mb-6">Cognitive Load</h3>
              <div className="flex items-end justify-between mb-4">
                <span className="text-5xl font-black text-on-surface">82%</span>
                <span className="text-primary text-sm font-bold pb-1 flex items-center">
                  <TrendingUp className="mr-1" size={16} /> +12%
                </span>
              </div>
              <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '82%' }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="h-full bg-gradient-to-r from-primary to-tertiary-container rounded-full"
                ></motion.div>
              </div>
            </div>
            <p className="text-on-surface-variant text-xs mt-6 leading-relaxed">
              You are in the <span className="text-on-surface font-semibold">"Deep Work" zone</span>. Your focus levels are significantly higher than your weekly average.
            </p>
          </motion.div>

          {/* Today's Tasks Overview */}
          <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-extrabold text-on-surface editorial-title">Today's Protocol</h3>
              <div className="flex space-x-2">
                <button className="px-4 py-2 text-sm font-bold text-primary hover:bg-primary-container rounded-full transition-colors">Active</button>
                <button className="px-4 py-2 text-sm font-bold text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors">Upcoming</button>
              </div>
            </div>
            <div className="space-y-2">
              {protocol.map((item, idx) => (
                <div 
                  key={idx}
                  className={`flex items-center p-4 hover:bg-surface-container-low rounded-full transition-all cursor-pointer group ${item.completed ? 'opacity-50 grayscale' : ''}`}
                >
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center mr-6 transition-colors ${item.completed ? 'bg-primary border-primary' : 'border-slate-200 group-hover:bg-primary-container'}`}>
                    {item.completed && <Check size={14} className="text-white" strokeWidth={3} />}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-on-surface font-bold text-lg ${item.completed ? 'line-through' : ''}`}>{item.title}</h4>
                    <p className="text-on-surface-variant text-sm">{item.time} {item.type && `• ${item.type}`}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className={`px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-tighter ${
                      item.tag === 'Strategic' ? 'bg-indigo-100 text-indigo-700' : 
                      item.tag === 'Technical' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {item.tag}
                    </div>
                    <MoreVertical className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity" size={18} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 border-t border-slate-50 pt-6 text-center">
              <button className="text-on-surface-variant hover:text-primary font-bold text-sm flex items-center justify-center mx-auto transition-colors">
                View all 12 tasks
              </button>
            </div>
          </div>

          {/* Right Column Stats */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <div className="bg-primary p-8 rounded-[2.5rem] text-white flex flex-col justify-between h-48 group cursor-default shadow-lg shadow-primary/20">
              <div className="flex justify-between items-start">
                <Verified size={40} fill="white" className="text-primary" />
                <span className="text-xs font-bold uppercase tracking-widest opacity-80">Completed</span>
              </div>
              <div>
                <div className="text-5xl font-black mb-1 group-hover:scale-110 transition-transform origin-left">24</div>
                <div className="text-sm font-medium opacity-90">Tasks finalized this week</div>
              </div>
            </div>

            <div className="bg-surface-container-low p-8 rounded-[2.5rem] text-on-surface flex flex-col justify-between h-48 group cursor-default shadow-sm border border-slate-100">
              <div className="flex justify-between items-start">
                <Clock size={40} className="text-tertiary" fill="currentColor" opacity={0.1} />
                <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Pending</span>
              </div>
              <div>
                <div className="text-5xl font-black mb-1 group-hover:scale-110 transition-transform origin-left text-on-surface">08</div>
                <div className="text-sm font-medium text-on-surface-variant">Items awaiting resolution</div>
              </div>
            </div>

            <div className="relative h-48 rounded-[2.5rem] overflow-hidden group shadow-sm">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAovHvbpX9LpHpZImGso3fqj2ffF4SPQBeuvRt-jwtJFW9r1Q_QAn4aaiQ6K0SuA1n1GUKVEKLlUX57HKoJ1dDJVLwMAy5e67uSQt1uCkUCS54Hnd2s1tW-9-zwN1y5jgjiukeD9-5zKn2pyouVNzRRyo6aBX-t0akziVO_f29jlsB8BNIh0lKdA2YPeChrBpwkLFJQDGNHDkiPxPTiAESVdIa7xjEpMwtVpS_q1zoqhVzLHRO2U_KnawGh-c_G4hToW0pOn4E97ho1" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white">
                  <h5 className="font-bold text-lg">Next Focus Milestone</h5>
                  <p className="text-xs text-white/80">Project Phoenix Architecture Review</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Utility */}
        <div className="fixed bottom-10 right-10 flex flex-col items-end space-y-4 z-40">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel px-6 py-3 rounded-full shadow-2xl border border-white/20 flex items-center space-x-4 cursor-pointer hover:-translate-y-1 transition-transform"
          >
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            <div className="text-sm font-bold text-on-surface flex items-center gap-2">
              Press <div className="px-2 py-1 bg-surface-container rounded-md text-[10px] flex items-center gap-0.5"><Command size={10} /> + K</div> for AI command
            </div>
          </motion.div>
          <motion.button 
            whileHover={{ scale: 1.1, rotate: 12 }}
            whileTap={{ scale: 0.9 }}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-tertiary-container text-white shadow-2xl shadow-primary/40 flex items-center justify-center"
          >
            <Brain size={32} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
