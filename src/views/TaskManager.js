import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import useTaskStore from '../stores/useTaskStore.js';
import { Plus, Filter, Search, Bolt, Check, Layers, Calendar, Bot, Sparkles, Trash2, Edit3 } from 'lucide-react';
import { motion } from 'motion/react';


export default function TaskManager() {
  const [filters, setFilters] = useState({ priority: 'all', category: 'all', status: 'pending' });
  const [search, setSearch] = useState('');
  const { tasks, loading, fetchTasks, createTask, updateTask, deleteTask } = useTaskStore();

  useEffect(() => {
    fetchTasks(filters);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value === 'All' ? 'all' : value.toLowerCase() });
  };

  const toggleComplete = async (task) => {
    await updateTask(task._id, { status: task.status === 'completed' ? 'pending' : 'completed' });
  };

  const priorityColor = (priority) => {
    const colors = { low: 'bg-green-100 text-green-800', medium: 'bg-yellow-100 text-yellow-800', high: 'bg-red-100 text-red-800' };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  if (loading) return <div>Loading tasks...</div>;

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Task Manager" subtitle={`Prioritize your cognitive flow. ${tasks.length} tasks.`} />
      
      <div className="pt-24 px-8 pb-12 max-w-7xl mx-auto w-full">
        {/* Filters & Stats */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
          <div className="md:col-span-8 bg-surface-container-low rounded-2xl p-6 flex flex-wrap items-center gap-6 border border-slate-100">
            <div className="flex items-center gap-3">
              <Filter className="text-on-surface-variant" size={20} />
              <span className="text-sm font-bold text-on-surface">Filters:</span>
            </div>
            <div className="flex gap-2">
              <select 
                value={filters.priority} 
                onChange={(e) => handleFilterChange('priority', e.target.value)}
                className="bg-surface-container-lowest border-none rounded-full px-4 py-2 text-sm font-medium text-on-surface-variant focus:ring-2 focus:ring-primary/20 cursor-pointer"
              >
                <option>All</option>
                <option>low</option>
                <option>medium</option>
                <option>high</option>
              </select>
              <select 
                value={filters.category} 
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="bg-surface-container-lowest border-none rounded-full px-4 py-2 text-sm font-medium text-on-surface-variant focus:ring-2 focus:ring-primary/20 cursor-pointer"
              >
                <option>All</option>
                <option>Strategy</option>
                <option>AI R&D</option>
                <option>Personal</option>
              </select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={16} />
                <input 
                  className="w-full bg-surface-container-lowest border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 shadow-sm" 
                  placeholder="Find a task..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-4 bg-primary text-white rounded-2xl p-6 shadow-lg shadow-primary/20">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs uppercase tracking-widest opacity-80 font-bold">Daily Completion</p>
                <h4 className="text-3xl font-headline font-extrabold">
                  {Math.round(tasks.filter(t => t.status === 'completed').length / tasks.length * 100) || 0}%
                </h4>
              </div>
              <Bolt className="text-4xl opacity-20" size={32} />
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline font-bold text-xl text-on-surface">Primary Objectives</h3>
            </div>

            {tasks
              .filter(t => t.title.toLowerCase().includes(search.toLowerCase()))
              .map((task, idx) => (
              <motion.div 
                key={task._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`bg-surface-container-lowest rounded-2xl p-6 hover:shadow-xl hover:shadow-slate-200/50 transition-all group border border-slate-100 ${task.status === 'completed' ? 'opacity-60 grayscale' : ''}`}
              >
                <div className="flex items-start gap-4">
                  <button 
                    onClick={() => toggleComplete(task)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 transition-all ${
                      task.status === 'completed' ? 'bg-primary border-primary' : 'border-slate-200 group-hover:bg-primary-container group-hover:border-primary'
                    }`}
                  >
                    {task.status === 'completed' && <Check size={12} className="text-white" strokeWidth={3} />}
                  </button>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className={`font-headline font-bold text-on-surface text-lg ${task.status === 'completed' ? 'line-through decoration-primary decoration-2' : ''}`}>
                        {task.title}
                      </h4>
                      <div className="flex gap-2">
                        <span className={`${priorityColor(task.priority)} px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider`}>
                          {task.priority}
                        </span>
                        <button onClick={() => {/* edit modal */}}>
                          <Edit3 size={14} className="text-on-surface-variant hover:text-primary" />
                        </button>
                        <button onClick={() => deleteTask(task._id)}>
                          <Trash2 size={14} className="text-on-surface-variant hover:text-error" />
                        </button>
                      </div>
                    </div>
                    {task.description && <p className={`text-on-surface-variant text-sm leading-relaxed ${task.status === 'completed' ? 'italic' : ''}`}>{task.description}</p>}
                    {task.category && (
                      <div className="flex items-center gap-4 pt-4">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low rounded-lg">
                          <Layers className="text-tertiary" size={14} />
                          <span className="text-xs font-bold text-on-secondary-fixed">{task.category}</span>
                        </div>
                        {task.dueDate && (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low rounded-lg">
                            <Calendar className="text-on-surface-variant" size={14} />
                            <span className="text-xs font-bold text-on-surface-variant">{new Date(task.dueDate).toLocaleDateString()}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
            {tasks.length === 0 && (
              <motion.div className="text-center py-24 text-on-surface-variant">
                <Bot className="mx-auto h-16 w-16 text-on-surface-variant mb-4" />
                <h3 className="text-xl font-bold mb-2">No tasks yet</h3>
                <p>Start by adding your first task or ask AI to plan your day.</p>
              </motion.div>
            )}
          </div>

          {/* Side Column: AI Insights (static for now) */}
          <div className="space-y-6">
            <h3 className="font-headline font-bold text-xl text-on-surface mb-4">AI Insights</h3>
            <div className="glass-panel p-6 rounded-2xl border border-white/40">
              <div className="absolute top-0 right-0 p-4">
                <Sparkles className="text-primary-container" size={20} />
              </div>
              <h5 className="font-headline font-bold text-primary mb-2">Optimize Now</h5>
              <p className="text-on-surface text-sm leading-relaxed mb-4 italic">
                You have {tasks.filter(t => t.priority === 'high').length} high-priority tasks. Consider blocking 2h deep work tomorrow morning.
              </p>
              <button className="text-xs font-bold bg-primary-container text-on-primary-container px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-all">
                Plan with AI
              </button>
            </div>
            {/* FAB-like for quick add */}
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 px-6 rounded-2xl font-bold shadow-lg shadow-primary/20"
              onClick={() => {/* quick add modal */}}
            >
              <Plus className="inline mr-2" size={20} />
              Quick Add Task
            </motion.button>
          </div>
        </section>
      </div>
    </div>
  );
}
