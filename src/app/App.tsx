/**
 * Root App Component
 * Main application component with providers and router
 */

import React from 'react';
import { AppProviders } from '@/contexts';
import { Router } from './router';
import '@/shared/styles/index.css';

const App: React.FC = () => {
  return (
    <AppProviders>
      <Router />
    </AppProviders>
  );
};

export default App;
