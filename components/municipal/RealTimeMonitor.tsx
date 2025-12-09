
import React, { useState, useEffect } from 'react';
import { KpiData } from '../../types';
import KpiWidget from './KpiWidget';
import { getPredictiveWarning } from '../../services/geminiService';

const initialKpiData: KpiData[] = [
    { title: 'Live Average Traffic Speed', value: '32 MPH', trend: 'down' },
    { title: 'Total Open Incidents', value: '147', trend: 'up' },
    { title: 'System Health Score', value: '88%', trend: 'neutral' },
    { title: 'AI Predictive Warning', value: 'Loading prediction...', isAlert: true },
];

const RealTimeMonitor: React.FC = () => {
    const [kpiData, setKpiData] = useState<KpiData[]>(initialKpiData);

    useEffect(() => {
        const fetchWarning = async () => {
            const staticDataForPrompt = kpiData.slice(0, 3);
            const warning = await getPredictiveWarning(staticDataForPrompt);
            setKpiData(prevData =>
                prevData.map(kpi =>
                    kpi.title === 'AI Predictive Warning' ? { ...kpi, value: warning } : kpi
                )
            );
        };

        fetchWarning();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    return (
        <div className="text-white">
            <h1 className="text-3xl font-bold mb-6 font-display">Operations Command Center</h1>
            
            {/* KPI Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {kpiData.map(kpi => <KpiWidget key={kpi.title} data={kpi} />)}
            </div>

            {/* Main Map View */}
            <div className="bg-deep-blue p-6 rounded-lg shadow-lg">
                 <h2 className="text-xl font-semibold mb-4">City-Wide Real-time Map</h2>
                 <div className="h-[60vh] bg-gray-800 rounded-md flex items-center justify-center relative overflow-hidden">
                    <img src="https://picsum.photos/1600/900?grayscale&blur=2" alt="city map" className="w-full h-full object-cover opacity-50" />
                    <div className="absolute text-center text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 10h6" /></svg>
                        <p>Live Map Data Loading...</p>
                        <p className="text-sm">Displaying critical alerts and unit positions.</p>
                    </div>
                 </div>
            </div>
        </div>
    );
};

export default RealTimeMonitor;
