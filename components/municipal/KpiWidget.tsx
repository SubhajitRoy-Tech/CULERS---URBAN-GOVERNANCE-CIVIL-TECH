
import React from 'react';
import { KpiData } from '../../types';

const TrendIcon: React.FC<{ trend: 'up' | 'down' | 'neutral' }> = ({ trend }) => {
    if (trend === 'up') return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12 1.586l-4.293 4.293a1 1 0 11-1.414-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L12 1.586z" clipRule="evenodd" transform="rotate(0 10 10)" /></svg>;
    if (trend === 'down') return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12 1.586l-4.293 4.293a1 1 0 11-1.414-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L12 1.586z" clipRule="evenodd" transform="rotate(180 10 10)" /></svg>;
    return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5 10a.75.75 0 01.75-.75h8.5a.75.75 0 010 1.5h-8.5A.75.75 0 015 10z" clipRule="evenodd" /></svg>;
};

const KpiWidget: React.FC<{ data: KpiData }> = ({ data }) => {
    const { title, value, trend, isAlert } = data;

    const alertClasses = isAlert ? 'border-accent-orange bg-orange-900/20' : 'border-blue-700';

    return (
        <div className={`bg-deep-blue p-5 rounded-lg shadow-lg border ${alertClasses} transition-all duration-300`}>
            <div className="flex justify-between items-start">
                <h3 className="text-sm font-medium text-blue-300 uppercase tracking-wider">{title}</h3>
                {trend && <TrendIcon trend={trend} />}
            </div>
            <p className={`mt-2 text-3xl font-bold ${isAlert ? 'text-accent-orange' : 'text-white'}`}>
                {value}
            </p>
        </div>
    );
};

export default KpiWidget;
