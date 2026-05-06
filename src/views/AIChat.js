import React, { useState } from 'react';
import Header from '../components/Header';
import { 
  PlusCircle, 
  Mic, 
  ArrowUp, 
  Bot, 
  Sparkles,
  Clock,
  Calendar
} from 'lucide-react';
import { motion } from 'motion/react';

export default function AIChat() {
  const [messages] = useState([
    { 
      role: 'ai', 
      text: "I've analyzed your upcoming week. You have 3 high-priority deadlines. I recommend allocating 90-minute deep work blocks for \"Project Horizon\" starting tomorrow at 9 AM. Would you like me to block that time on your calendar?",
      time: '10:24 AM'
    },
    { 
      role: 'user', 
      text: "That sounds perfect. Also, can you check if I have any overlapping meetings during those blocks? I don't want to be interrupted.",
      time: '10:25 AM'
    },
    { 
      role: 'ai', 
      text: "I've checked your schedule. You had a minor conflict with the \"Weekly Sync\" on Tuesday, but I've moved your Focus Block to 10:30 AM to avoid it. Here's your updated focus summary:",
      time: '10:26 AM',
      component: 'Card'
    }
  ]);

  return (
    <div className="flex flex-col h-screen">
      <Header title="AI Chat Assistant" />
      
      <div className="flex-1 overflow-y-auto mt-16 p-8 pb-48 flex flex-col max-w-4xl mx-auto w-full space-y-10">
        
        {/* AI Welcome Intro */}
        <div className="flex flex-col items-center text-center py-12 space-y-4">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 rounded-[2rem] bg-gradient-to-tr from-primary to-tertiary-container flex items-center justify-center text-white shadow-2xl shadow-primary/20"
          >
            <Sparkles size={40} fill="white" />
          </motion.div>
          <div>
            <h1 className="editorial-title text-3xl text-on-surface tracking-tight">How can I lighten your mental load today?</h1>
            <p className="text-on-surface-variant max-w-md mx-auto mt-2">Ask me to organize your tasks, summarize complex notes, or plan your next deep work session.</p>
          </div>
        </div>

        {/* Chat Threads */}
        <div className="space-y-8">
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: msg.role === 'ai' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex gap-4 items-start ${msg.role === 'ai' ? 'max-w-[85%]' : 'max-w-[85%] flex-row-reverse self-end'}`}
            >
              {msg.role === 'ai' ? (
                <div className="w-10 h-10 rounded-full bg-slate-100 flex-shrink-0 flex items-center justify-center border border-slate-200">
                  <Bot className="text-primary" size={20} />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 shadow-sm ring-2 ring-white">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8rS9uyS2UFVtfuA45w3H1lwbH3eANT-5CJ3OOBFdvogC0FS0BprKGqdbrXJAVFNkQV8ulc2KiG0PAAExPHPu1aSqrfSz3GUOAiyxX5Wvr-VZD4J982csP-MnDs9eiHT6RbmLYTwf594UpJUOQ4PECIDmjhQr2MA8YNvnn60TXcGhB1dT6mY_BboL3Z7vWJKMrrnM1PNXmaSqJa4mkRNoa8Ez_yQeH4gNc0slq0mjSLej2py3sEz2p9E8j0GYC0wnbYt2-l6eCfIU3" className="w-full h-full object-cover" alt="User" />
                </div>
              )}
              
              <div className={`flex flex-col space-y-2 ${msg.role === 'user' ? 'items-end' : ''}`}>
                <div className={`p-5 rounded-2xl border shadow-sm ${
                  msg.role === 'ai' 
                    ? 'bg-tertiary-container/5 border-slate-100 text-on-surface' 
                    : 'bg-white border-slate-100 text-on-surface'
                }`}>
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>

                {msg.component === 'Card' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white border border-slate-100 rounded-[2rem] p-6 space-y-4 shadow-sm max-w-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                      <h4 className="font-headline font-bold text-sm text-on-surface">Deep Work Session</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-surface-container-low p-3 rounded-2xl">
                        <p className="text-[10px] text-on-surface-variant font-bold uppercase">Start Time</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Clock size={12} className="text-primary" />
                          <p className="text-sm font-semibold text-on-surface">09:00 AM</p>
                        </div>
                      </div>
                      <div className="bg-surface-container-low p-3 rounded-2xl">
                        <p className="text-[10px] text-on-surface-variant font-bold uppercase">Duration</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Calendar size={12} className="text-primary" />
                          <p className="text-sm font-semibold text-on-surface">90 Mins</p>
                        </div>
                      </div>
                    </div>
                    <button className="w-full py-2 bg-primary-container text-on-primary-container rounded-xl text-xs font-bold hover:bg-primary hover:text-white transition-all">
                      Add to Calendar
                    </button>
                  </motion.div>
                )}

                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold px-1">
                  {msg.role === 'ai' ? 'Planora AI' : 'You'} • {msg.time}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Input Layer */}
      <footer className="fixed bottom-0 right-0 left-64 p-8 bg-gradient-to-t from-background via-background/90 to-transparent pointer-events-none">
        <div className="max-w-4xl mx-auto relative group pointer-events-auto">
          {/* Glass Input Shell */}
          <div className="flex items-center gap-4 bg-white/90 backdrop-blur-xl border border-slate-200/50 p-2 rounded-[2rem] shadow-2xl transition-all group-focus-within:ring-4 group-focus-within:ring-primary/10">
            <button className="p-3 text-on-surface-variant hover:text-primary transition-colors">
              <PlusCircle size={24} />
            </button>
            <input 
              className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder-on-surface-variant/50 font-medium py-3" 
              placeholder="Tell Planora what's on your mind..." 
              type="text"
            />
            <div className="flex items-center gap-2 pr-2">
              <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
                <Mic size={24} />
              </button>
              <button className="bg-gradient-to-r from-primary to-tertiary-container w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform">
                <ArrowUp size={24} />
              </button>
            </div>
          </div>
          
          {/* Quick Suggestion Chips */}
          <div className="flex gap-2 mt-4 justify-center">
            {['Summarize my day', 'Find gaps in schedule', 'Draft an email'].map(chip => (
              <button key={chip} className="px-4 py-2 rounded-full bg-white border border-slate-100 hover:bg-slate-50 transition-colors text-xs font-semibold text-on-surface-variant shadow-sm active:scale-95">
                {chip}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
