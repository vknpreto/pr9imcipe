import React from 'react';
import { FunnelProvider } from './context/FunnelContext';
import FunnelController from './components/Funnel/FunnelController';

function App() {
  return (
    <FunnelProvider>
      <div className="min-h-screen bg-dark-bg text-white font-sans">
        <FunnelController />
      </div>
    </FunnelProvider>
  );
}

export default App;
