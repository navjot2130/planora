import { create } from 'zustand';
import api from '../services/api.js';

// NOTE:
// This is NOT a React hook store that calls React hooks internally.
// Components should call React Query hooks directly (useQuery), or call fetchers here.
const useDashboardStore = create((set) => ({
  stats: null,
  loading: false,
  error: null,

  fetchStats: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get('/dashboard/stats');
      set({ stats: res.data, loading: false });
      return res.data;
    } catch (err) {
      const message = err?.response?.data?.message || err.message || 'Failed to fetch stats';
      set({ error: message, loading: false });
      throw err;
    }
  },
}));

export default useDashboardStore;


