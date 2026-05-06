import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../stores/useAuthStore.js';
import { Mail, Lock, ArrowRight, Sparkles, Shield, Cloud } from "lucide-react";
import { motion } from "motion/react";




export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await register(formData.email, formData.password, formData.name);
      }
      navigate('/dashboard');
    } catch (error) {
      // toast handled in store
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative">
      {/* Background Decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-surface">
        <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-primary-container to-tertiary-container opacity-20 blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-gradient-to-tr from-secondary-container to-primary opacity-10 blur-[100px]"></div>
      </div>

      <motion.main
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="surface-container-lowest glass-panel rounded-2xl shadow-xl overflow-hidden border border-slate-200/50">
          <div className="p-8 md:p-10">
            {/* Branding */}
            <div className="flex flex-col items-center text-center mb-10">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-tertiary-container rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                <Sparkles className="text-white" size={32} />
              </div>
              <h1 className="editorial-title text-3xl text-on-surface tracking-tighter mb-2">
                PlanOra
              </h1>
              <p className="text-on-surface-variant font-medium text-sm">
                Welcome back to your Cognitive Sanctuary
              </p>
            </div>

            {/* Form */}
            <form
              className="space-y-6"
              onSubmit={handleSubmit}
            >
              {!isLogin && (
                <div className="space-y-2">
                  <label
                    className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1"
                    htmlFor="name"
                  >
                    Full Name
                  </label>
                  <input
                    className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 rounded-xl py-4 px-4 text-on-surface placeholder:text-outline transition-all duration-200"
                    id="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
              )}
              <div className="space-y-2">
                <label
                  className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline">
                    <Mail size={18} />
                  </div>
                  <input
                    className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline transition-all duration-200"
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label
                    className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <a
                    className="text-xs font-semibold text-primary hover:text-primary-dim transition-colors"
                    href="#"
                  >
                    Forgot?
                  </a>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline">
                    <Lock size={18} />
                  </div>
                  <input
                    className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline transition-all duration-200"
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="pt-2 space-y-4">
                <button
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-primary to-tertiary-container text-white font-bold text-sm tracking-wide shadow-lg shadow-primary/25 hover:shadow-primary/40 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  type="submit"
                >
                  {loading ? '...' : (isLogin ? 'Login' : 'Create Account')}
                  <ArrowRight size={18} />
                </button>
                <div className="relative flex items-center justify-center py-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200/50"></div>
                  </div>
                  <span className="relative px-4 bg-white/0 text-xs font-bold text-outline uppercase tracking-tighter">
                    or
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="w-full py-4 px-6 rounded-xl bg-surface-container-low text-on-surface font-bold text-sm tracking-wide hover:bg-surface-container-high transition-all"
                >
                  {isLogin ? 'Create New Account' : 'Back to Login'}
                </button>
              </div>
            </form>
          </div>

          {/* Footer Meta */}
          <div className="bg-surface-container-low/50 px-8 py-6 text-center border-t border-outline-variant/10">
            <p className="text-xs text-on-surface-variant leading-relaxed">
              By continuing, you agree to Planora's <br />
              <a
                className="text-on-surface font-semibold underline decoration-outline-variant/30 hover:decoration-primary transition-all"
                href="#"
              >
                Terms of Service
              </a>{" "}
              and{" "}
              <a
                className="text-on-surface font-semibold underline decoration-outline-variant/30 hover:decoration-primary transition-all"
                href="#"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>

        {/* Social Proof */}
        <div className="mt-12 flex justify-center items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2">
            <Shield size={18} />
            <span className="text-[10px] font-bold uppercase tracking-widest">
              Secure Entry
            </span>
          </div>
          <div className="w-px h-4 bg-outline-variant/30"></div>
          <div className="flex items-center gap-2">
            <Cloud size={18} />
            <span className="text-[10px] font-bold uppercase tracking-widest">
              AI Sync Active
            </span>
          </div>
        </div>
      </motion.main>
    </div>
  );
}
