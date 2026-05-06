/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Layout from './components/Layout';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import TaskManager from './views/TaskManager';
import AIPlanner from './views/AIPlanner';
import AIChat from './views/AIChat';
import Analytics from './views/Analytics';

export default function App() {
  const [view, setView] = useState('LOGIN');

  const renderView = () => {
    switch (view) {
      case 'DASHBOARD':
        return <Dashboard />;
      case 'TASK_MANAGER':
        return <TaskManager />;
      case 'AI_PLANNER':
        return <AIPlanner />;
      case 'AI_CHAT':
        return <AIChat />;
      case 'ANALYTICS':
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  if (view === 'LOGIN') {
    return <Login onLogin={() => setView('DASHBOARD')} />;
  }

  return (
    <Layout currentView={view} setView={setView}>
      {renderView()}
    </Layout>
  );
}
