import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../services/api.js';
import toast from 'react-hot-toast';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      login: async (email, password) => {
        try {
          const { data } = await api.post('/auth/login', { email, password });
          set({ user: data.user, token: data.token });
          toast.success('Welcome back!');
        } catch (error) {
          toast.error(error.response?.data?.message || 'Login failed');
          throw error;
        }
      },
      register: async (email, password, name) => {
        try {
          const { data } = await api.post('/auth/register', { email, password, name });
          set({ user: data.user, token: data.token });
          toast.success('Account created!');
        } catch (error) {
          toast.error(error.response?.data?.message || 'Registration failed');
          throw error;
        }
      },
      logout: () => {
        set({ user: null, token: null });
        toast.success('Logged out');
      },
    }),
    { name: 'planora-auth' }
  )
);

export default useAuthStore;

