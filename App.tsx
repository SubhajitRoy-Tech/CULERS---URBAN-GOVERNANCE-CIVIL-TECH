
import React, { useState } from 'react';
import CitizenPortal from './components/citizen/CitizenPortal';
import MunicipalDashboard from './components/municipal/MunicipalDashboard';

type PortalView = 'citizen' | 'municipal';

const App: React.FC = () => {
  const [view, setView] = useState<PortalView>('citizen');

  const ToggleSwitch = () => (
    <div className="fixed bottom-4 right-4 z-50 bg-white shadow-2xl rounded-full p-2 flex items-center space-x-2 border-2 border-gray-200">
      <button
        onClick={() => setView('citizen')}
        className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
          view === 'citizen' ? 'bg-vibrant-teal text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        Citizen View
      </button>
      <button
        onClick={() => setView('municipal')}
        className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
          view === 'municipal' ? 'bg-deep-blue text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        Municipal View
      </button>
    </div>
  );

  return (
    <>
      <ToggleSwitch />
      {view === 'citizen' ? <CitizenPortal /> : <MunicipalDashboard />}
    </>
  );
};

export default App;
