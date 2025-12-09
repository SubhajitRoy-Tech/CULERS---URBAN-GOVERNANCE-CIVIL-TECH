
import React, { useState } from 'react';
import RealTimeMonitor from './RealTimeMonitor';
import IncidentTable from './IncidentTable';
import AiConfigPanel from './AiConfigPanel';

type MunicipalView = 'monitor' | 'incidents' | 'config';

const icons = {
  monitor: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  incidents: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
  config: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.096 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
};

const Sidebar: React.FC<{ setView: (view: MunicipalView) => void; activeView: MunicipalView }> = ({ setView, activeView }) => {
    const navItemClass = (view: MunicipalView) => 
        `flex items-center px-4 py-3 rounded-lg cursor-pointer transition-colors ${
            activeView === view
                ? 'bg-accent-orange text-white'
                : 'text-blue-200 hover:bg-blue-800 hover:text-white'
        }`;
    
    return (
        <div className="flex flex-col w-64 bg-deep-blue text-blue-100">
            <div className="flex items-center justify-center h-20 border-b border-blue-800">
                <h1 className="text-2xl font-bold font-display">CityFlow</h1>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-4">
                <a onClick={() => setView('monitor')} className={navItemClass('monitor')}>
                    {icons.monitor}
                    <span className="ml-3 font-medium">Real-time Monitor</span>
                </a>
                <a onClick={() => setView('incidents')} className={navItemClass('incidents')}>
                    {icons.incidents}
                    <span className="ml-3 font-medium">Incident Management</span>
                </a>
                <a onClick={() => setView('config')} className={navItemClass('config')}>
                    {icons.config}
                    <span className="ml-3 font-medium">AI Configuration</span>
                </a>
            </nav>
        </div>
    );
};

const MunicipalDashboard: React.FC = () => {
    const [view, setView] = useState<MunicipalView>('monitor');

    const renderContent = () => {
        switch(view) {
            case 'incidents': return <IncidentTable />;
            case 'config': return <AiConfigPanel />;
            case 'monitor':
            default:
                return <RealTimeMonitor />;
        }
    };

    return (
        <div className="flex h-screen bg-gray-800 font-sans">
            <Sidebar setView={setView} activeView={view} />
            <main className="flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto bg-gray-900">
                    {renderContent()}
                </div>
            </main>
        </div>
    );
};

export default MunicipalDashboard;
