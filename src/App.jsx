/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import TaskManager from './views/TaskManager';
import AIPlanner from './views/AIPlanner';
import AIChat from './views/AIChat';
import Analytics from './views/Analytics';
import AdminPanel from './views/AdminPanel'; // TODO create
import useAuthStore from './stores/useAuthStore.js';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

const queryClient = new QueryClient();

const AppContent = () => {
  const { user } = useAuthStore();

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Layout currentView="DASHBOARD">
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/tasks" element={
          <ProtectedRoute>
            <Layout currentView="TASK_MANAGER">
              <TaskManager />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/planner" element={
          <ProtectedRoute>
            <Layout currentView="AI_PLANNER">
              <AIPlanner />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/chat" element={
          <ProtectedRoute>
            <Layout currentView="AI_CHAT">
              <AIChat />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/analytics" element={
          <ProtectedRoute>
            <Layout currentView="ANALYTICS">
              <Analytics />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/admin" element={
          <ProtectedRoute>
            <Layout currentView="ADMIN">
              <AdminPanel />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
      <Toaster position="top-right" />
    </Router>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AppContent />
  </QueryClientProvider>
);

export default App;

