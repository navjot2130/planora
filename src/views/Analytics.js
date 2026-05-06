import React from 'react';
import Header from '../components/Header';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  CheckCircle2, 
  Clock, 
  Brain, 
  Calendar,
  Search,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

const barData = [
  { name: 'Mon', value: 60 },
  { name: 'Tue', value: 45 },
  { name: 'Wed', value: 85 },
  { name: 'Thu', value: 70 },
  { name: 'Fri', value: 95 },
  { name: 'Sat', value: 30 },
  { name: 'Sun', value: 20 },
];

const pieData = [
  { name: 'Completed', value: 82, fill: '#0052dd' },
  { name: 'Remaining', value: 18, fill: 'rgba(0, 82, 221, 0.1)' },
];

export default function Analytics() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Analytics" subtitle="March 12 — March 19, 2024" />
      
      <div className="pt-24 px-8 pb-12 max-w-7xl mx-auto w-full">
        {/* Quick Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Tasks Completed', value: '128', trend: '+12%', icon: CheckCircle2, color: 'text-primary', bg: 'bg-primary/10', trendColor: 'text-emerald-600' },
            { label: 'Deep Work Hours', value: '42.5', trend: '+4.2h', icon: Clock, color: 'text-tertiary', bg: 'bg-tertiary/10', trendColor: 'text-emerald-600' },
            { label: 'Focus Score', value: '84%', trend: 'Stable', icon: Brain, color: 'text-indigo-600', bg: 'bg-indigo-100', trendColor: 'text-slate-500' },
            { label: 'Overdue Items', value: '3', trend: '-5%', icon: TrendingDown, color: 'text-error', bg: 'bg-error/10', trendColor: 'text-error' },
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 ${stat.bg} rounded-xl ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <span className={`text-[11px] font-extrabold ${stat.trendColor} px-2 py-1 bg-slate-50 rounded-full border border-slate-100`}>
                  {stat.trend}
                </span>
              </div>
              <span className="text-on-surface-variant text-[11px] font-bold uppercase tracking-widest leading-none">
                {stat.label}
              </span>
              <h3 className="text-3xl editorial-title mt-1 text-on-surface">
                {stat.value}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Main Charts Section */}
        <div className="grid grid-cols-12 gap-6">
          {/* Weekly Productivity Chart */}
          <div className="col-span-12 lg:col-span-8 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm min-h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight editorial-title">Productivity Flow</h2>
                <p className="text-on-surface-variant text-sm">Visualizing focus sessions and task output</p>
              </div>
              <div className="flex gap-2">
                <button className="text-xs font-bold bg-surface-container-low px-4 py-2 rounded-full border border-slate-200">Week</button>
                <button className="text-xs font-bold text-on-surface-variant hover:bg-slate-50 px-4 py-2 rounded-full transition-colors border border-transparent">Month</button>
              </div>
            </div>
            
            <div className="flex-grow">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f4f7" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fontWeight: 700, fill: '#586065' }} 
                    dy={10}
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#586065' }} />
                  <Tooltip 
                    cursor={{ fill: '#f8f9fb' }} 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" radius={[20, 20, 0, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.name === 'Fri' ? '#0052dd' : 'rgba(0, 82, 221, 0.4)'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Completion Rate Pie */}
          <div className="col-span-12 lg:col-span-4 bg-primary text-white p-8 rounded-[2rem] flex flex-col items-center justify-center relative overflow-hidden shadow-lg shadow-primary/20">
            <div className="relative z-10 w-full text-center">
              <h2 className="text-xl font-extrabold tracking-tight editorial-title mb-1">Completion Rate</h2>
              <p className="text-white/70 text-sm mb-6">Target: 90% Weekly Average</p>
              
              <div className="relative h-48 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={85}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                      startAngle={90}
                      endAngle={-270}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.name === 'Completed' ? '#34b5fa' : 'rgba(255, 255, 255, 0.15)'} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-extrabold ">82%</span>
                  <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">This Week</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">Scheduled</span>
                  <p className="font-bold text-lg">142 Tasks</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">Remaining</span>
                  <p className="font-bold text-lg">24 Tasks</p>
                </div>
              </div>
            </div>
            {/* Background Glow */}
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-tertiary-container/30 rounded-full blur-3xl"></div>
          </div>

          {/* AI Tips Column */}
          <div className="col-span-12 lg:col-span-5 bg-surface-container-low p-8 rounded-[2.5rem] border border-slate-100 flex flex-col">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Sparkles className="text-primary" size={24} />
              </div>
              <h3 className="font-extrabold text-lg tracking-tight editorial-title">AI Optimization Tips</h3>
            </div>
            <div className="space-y-4 flex-1">
              {[
                { title: 'Morning Peak Found', text: 'You complete 40% more tasks between 8 AM and 10 AM. Shift "Deep Work" sessions earlier.' },
                { title: 'Meeting Fatigue', text: 'Task completion drops by 22% after back-to-back meetings. Consider a 15-min gap.' },
                { title: 'Upcoming Deadline', text: 'The "Financial Q1 Report" is lagging. Allocate 2 hours on Thursday to stay on track.' },
              ].map((tip, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 5 }}
                  className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm"
                >
                  <h4 className="font-bold text-sm text-primary mb-1">{tip.title}</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{tip.text}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Focus Log */}
          <div className="col-span-12 lg:col-span-7 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-extrabold text-lg tracking-tight editorial-title">Focus Log</h3>
              <button className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                View History <ArrowRight size={14} />
              </button>
            </div>
            
            <div className="space-y-8 relative">
              <div className="absolute left-2.5 top-2 bottom-2 w-px bg-slate-100"></div>
              {[
                { time: 'Today, 10:30 AM', title: 'Completed "Project Phoenix" System Audit', desc: 'Deep work session (110 mins). Focus intensity: High.', color: 'bg-primary' },
                { time: 'Yesterday, 4:15 PM', title: 'AI Planner optimized schedule for next week', desc: 'Resolved 3 potential scheduling conflicts.', color: 'bg-tertiary' },
                { time: 'Yesterday, 11:00 AM', title: 'Started focus session: Design Review', desc: 'Session interrupted by 2 notifications.', color: 'bg-slate-300' },
              ].map((log, i) => (
                <div key={i} className="flex gap-6 items-start relative z-10">
                  <div className={`w-5 h-5 rounded-full ${log.color} ring-4 ring-white border border-white mt-1 shadow-sm`}></div>
                  <div>
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{log.time}</span>
                    <p className="text-sm font-bold text-on-surface mt-0.5">{log.title}</p>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">{log.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats FAB */}
      <motion.button 
        whileHover={{ scale: 1.1, rotate: 90 }}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-br from-primary to-tertiary-container text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-primary/40 transition-all z-50 group"
      >
        <Sparkles size={24} />
      </motion.button>
    </div>
  );
}
