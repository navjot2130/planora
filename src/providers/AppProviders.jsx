import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from '../stores/useAuthStore.js';

const queryClient = new QueryClient();

const AppProviders = ({ children }) => (
  <QueryClientProvider client={queryClient}>
    <Toaster position="top-right" />
    {children}
  </QueryClientProvider>
);

export default AppProviders;

