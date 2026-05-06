import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../stores/useAuthStore.js';
import { 
  Grid2X2, 
  CheckSquare, 
  LayoutGrid, 
  Bot, 
  BarChart2, 
  Plus, 
  HelpCircle, 
  LogOut,
  Sparkles,
  Calendar,
  Shield
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Grid2X2 },
    { path: '/tasks', label: 'Task Manager', icon: CheckSquare },
    { path: '/planner', label: 'AI Planner', icon: LayoutGrid },
    { path: '/chat', label: 'AI Chat', icon: Bot },
    { path: '/analytics', label: 'Analytics', icon: BarChart2 },
    { path: '/admin', label: 'Admin', icon: Shield },
  ];

  const currentPath = location.pathname;

  return (
    <nav className="h-screen w-64 fixed left-0 top-0 z-50 bg-surface-container-high flex flex-col p-6 space-y-8 border-r border-outline-variant">
      <div className="flex flex-col space-y-1">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Sparkles size={24} />
          </div>
          <div>
            <h1 className="font-headline font-extrabold text-2xl text-on-surface tracking-tighter">PlanOra</h1>
            <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold opacity-70">Cognitive Sanctuary</p>
            {user && <p className="text-xs text-on-surface-variant">{user.name || user.email}</p>}
          </div>
        </div>
      </div>

      <motion.button 
        whileHover={{ scale: 1.02 }}
        className="bg-gradient-to-r from-primary to-primary-container text-on-primary py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary/10 active:scale-95 transition-all"
      >
        <Plus size={18} />
        New Task
      </motion.button>

      <div className="flex-1 flex flex-col space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.path;
          return (
            <motion.button
              key={item.path}
              whileHover={{ x: 2 }}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium ${
                isActive 
                  ? 'bg-primary-container text-on-primary-container border-r-2 border-primary shadow-md' 
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
              }`}
            >
              <Icon size={20} className={`transition-colors ${isActive ? 'fill-primary' : ''}`} />
              {item.label}
            </motion.button>
          );
        })}
      </div>

      <div className="border-t border-outline-variant pt-6 flex flex-col space-y-2">
        <button className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low rounded-lg transition-all text-sm font-medium">
          <HelpCircle size={20} />
          Help
        </button>
        <button 
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-error hover:bg-error-container rounded-lg transition-all text-sm font-medium"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </nav>
  );
}
