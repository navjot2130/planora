import { create } from 'zustand';
import api from '../services/api.js';
import toast from 'react-hot-toast';

const useTaskStore = create((set, get) => ({
  tasks: [],
  loading: false,
  fetchTasks: async (filters = {}) => {
    set({ loading: true });
    try {
      const params = new URLSearchParams(filters).toString();
      const { data } = await api.get(`/tasks?${params}`);
      set({ tasks: data });
    } catch (error) {
      toast.error('Failed to fetch tasks');
    } finally {
      set({ loading: false });
    }
  },
  createTask: async (taskData) => {
    try {
      const { data } = await api.post('/tasks', taskData);
      set((state) => ({ tasks: [data, ...state.tasks] }));
      toast.success('Task created');
      return data;
    } catch (error) {
      toast.error('Failed to create task');
      throw error;
    }
  },
  updateTask: async (id, updates) => {
    try {
      const { data } = await api.put(`/tasks/${id}`, updates);
      set((state) => ({
        tasks: state.tasks.map((t) => (t._id === id ? data : t)),
      }));
      toast.success('Task updated');
      return data;
    } catch (error) {
      toast.error('Failed to update task');
    }
  },
  deleteTask: async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      set((state) => ({ tasks: state.tasks.filter((t) => t._id !== id) }));
      toast.success('Task deleted');
    } catch (error) {
      toast.error('Failed to delete task');
    }
  },
}));

export default useTaskStore;

