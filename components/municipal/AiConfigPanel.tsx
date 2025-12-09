import React, { useState } from 'react';
import { getAIWeightSuggestions } from '../../services/geminiService';

const AiConfigPanel: React.FC = () => {
    // Traffic State
    const [transitPriority, setTransitPriority] = useState(30);
    const [congestionSensitivity, setCongestionSensitivity] = useState(75);
    const [eventImpactFactor, setEventImpactFactor] = useState(50);
    
    // Public Service State
    const [wasteOptimization, setWasteOptimization] = useState(60);
    const [potholeUrgency, setPotholeUrgency] = useState(80);

    // Citizen Engagement State
    const [photoImpact, setPhotoImpact] = useState(40);
    const [multiReportEscalation, setMultiReportEscalation] = useState(70);

    const [historyLog] = useState([
        '2023-11-04 14:30 - Admin changed Mass Transit Priority to 30%.',
        '2023-11-02 09:15 - System auto-adjusted emergency vehicle priority based on event data.',
        '2023-10-28 11:00 - Admin set Pedestrian Safety Weight to 80%.',
    ]);

    const [optimizationGoal, setOptimizationGoal] = useState('Minimize Traffic Congestion');
    const [isSuggesting, setIsSuggesting] = useState(false);

    const handleGetSuggestions = async () => {
        setIsSuggesting(true);
        const suggestions = await getAIWeightSuggestions(optimizationGoal);
        if (suggestions) {
            setTransitPriority(suggestions.transitPriority ?? transitPriority);
            setCongestionSensitivity(suggestions.congestionSensitivity ?? congestionSensitivity);
            setEventImpactFactor(suggestions.eventImpactFactor ?? eventImpactFactor);
            setWasteOptimization(suggestions.wasteOptimization ?? wasteOptimization);
            setPotholeUrgency(suggestions.potholeUrgency ?? potholeUrgency);
            setPhotoImpact(suggestions.photoImpact ?? photoImpact);
            setMultiReportEscalation(suggestions.multiReportEscalation ?? multiReportEscalation);
        }
        setIsSuggesting(false);
    };
    
    return (
        <div className="text-white max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-2 font-display">AI Configuration Panel</h1>
            <p className="text-blue-300 mb-6">Design tools for a smarter city. Adjust weights to optimize civic services, urban mobility, and citizen engagement.</p>

            {/* AI Goal Optimizer */}
            <div className="bg-deep-blue p-6 rounded-lg shadow-lg mb-8 border border-blue-700">
                <h2 className="text-xl font-semibold text-accent-orange">AI Goal Optimizer</h2>
                <p className="text-sm text-blue-300 mt-1">Select a primary goal and let the AI suggest the optimal configuration.</p>
                <div className="mt-4 flex flex-col sm:flex-row items-center gap-4">
                    <div className="w-full sm:w-auto flex-grow">
                        <label htmlFor="goal" className="sr-only">Select Goal</label>
                        <select
                            id="goal"
                            value={optimizationGoal}
                            onChange={(e) => setOptimizationGoal(e.target.value)}
                            className="w-full bg-blue-900/50 border border-blue-700 rounded-md py-2 px-3 text-white focus:ring-accent-orange focus:border-accent-orange"
                        >
                            <option>Minimize Traffic Congestion</option>
                            <option>Improve Public Service Speed</option>
                            <option>Boost Citizen Trust & Engagement</option>
                            <option>Prioritize Public Safety</option>
                        </select>
                    </div>
                    <button 
                        onClick={handleGetSuggestions}
                        disabled={isSuggesting}
                        className="w-full sm:w-auto px-5 py-2 bg-vibrant-teal text-white rounded-md font-medium hover:bg-teal-600 disabled:bg-teal-800 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                         {isSuggesting ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Suggesting...
                            </>
                         ) : 'Get AI Suggestions'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Live Settings */}
                <div className="bg-deep-blue p-6 rounded-lg shadow-lg flex flex-col">
                    <h2 className="text-xl font-semibold mb-4 border-b border-blue-800 pb-2">Live Algorithm Settings</h2>
                    <div className="space-y-8 mt-4 flex-1 overflow-y-auto pr-3">

                        {/* Traffic Algorithm Weights Section */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-blue-200">Urban Mobility: Traffic Flow</h3>
                            <div className="pl-4 border-l-2 border-blue-700 space-y-4">
                                <div>
                                    <label htmlFor="transitPriority" className="block text-sm font-medium text-blue-300">Priority for Mass Transit: {transitPriority}%</label>
                                    <input
                                        id="transitPriority"
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={transitPriority}
                                        onChange={(e) => setTransitPriority(Number(e.target.value))}
                                        className="w-full h-2 bg-blue-800 rounded-lg appearance-none cursor-pointer accent-accent-orange"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="congestionSensitivity" className="block text-sm font-medium text-blue-300">Congestion Sensitivity: {congestionSensitivity}%</label>
                                    <input
                                        id="congestionSensitivity"
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={congestionSensitivity}
                                        onChange={(e) => setCongestionSensitivity(Number(e.target.value))}
                                        className="w-full h-2 bg-blue-800 rounded-lg appearance-none cursor-pointer accent-accent-orange"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="eventImpactFactor" className="block text-sm font-medium text-blue-300">Event Impact Factor: {eventImpactFactor}%</label>
                                    <input
                                        id="eventImpactFactor"
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={eventImpactFactor}
                                        onChange={(e) => setEventImpactFactor(Number(e.target.value))}
                                        className="w-full h-2 bg-blue-800 rounded-lg appearance-none cursor-pointer accent-accent-orange"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Public Service Delivery Section */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-blue-200">Public Service Delivery</h3>
                             <div className="pl-4 border-l-2 border-blue-700 space-y-4">
                                <div>
                                    <label htmlFor="wasteOptimization" className="block text-sm font-medium text-blue-300">Waste Collection Optimization: {wasteOptimization}%</label>
                                    <p className="text-xs text-gray-400">0% = Fixed Routes, 100% = Fully Dynamic</p>
                                    <input
                                        id="wasteOptimization"
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={wasteOptimization}
                                        onChange={(e) => setWasteOptimization(Number(e.target.value))}
                                        className="w-full h-2 bg-blue-800 rounded-lg appearance-none cursor-pointer accent-accent-orange"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="potholeUrgency" className="block text-sm font-medium text-blue-300">Pothole Repair Urgency Factor: {potholeUrgency}%</label>
                                     <p className="text-xs text-gray-400">Prioritizes repairs on high-traffic roads.</p>
                                    <input
                                        id="potholeUrgency"
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={potholeUrgency}
                                        onChange={(e) => setPotholeUrgency(Number(e.target.value))}
                                        className="w-full h-2 bg-blue-800 rounded-lg appearance-none cursor-pointer accent-accent-orange"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Citizen Engagement Section */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-blue-200">Citizen Engagement Prioritization</h3>
                             <div className="pl-4 border-l-2 border-blue-700 space-y-4">
                                <div>
                                    <label htmlFor="photoImpact" className="block text-sm font-medium text-blue-300">Photo Evidence Priority Boost: {photoImpact}%</label>
                                    <p className="text-xs text-gray-400">Increases priority for reports with images.</p>
                                    <input
                                        id="photoImpact"
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={photoImpact}
                                        onChange={(e) => setPhotoImpact(Number(e.target.value))}
                                        className="w-full h-2 bg-blue-800 rounded-lg appearance-none cursor-pointer accent-accent-orange"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="multiReportEscalation" className="block text-sm font-medium text-blue-300">Multiple Report Escalation: {multiReportEscalation}%</label>
                                     <p className="text-xs text-gray-400">How quickly an issue is escalated by repeat reports.</p>
                                    <input
                                        id="multiReportEscalation"
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={multiReportEscalation}
                                        onChange={(e) => setMultiReportEscalation(Number(e.target.value))}
                                        className="w-full h-2 bg-blue-800 rounded-lg appearance-none cursor-pointer accent-accent-orange"
                                    />
                                </div>
                            </div>
                        </div>
                        
                    </div>
                    <div className="text-right pt-4 mt-4 border-t border-blue-800">
                         <button className="px-4 py-2 bg-accent-orange text-white rounded-md text-sm font-medium hover:bg-orange-600">Apply Changes</button>
                    </div>
                </div>

                {/* History Log */}
                 <div className="bg-deep-blue p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 border-b border-blue-800 pb-2">Configuration Change Log</h2>
                    <div className="mt-4 space-y-3 text-sm font-mono h-96 overflow-y-auto pr-2">
                        {historyLog.map((log, index) => (
                            <p key={index} className="text-gray-400">
                                <span className="text-blue-400 mr-2">{'>'}</span>{log}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
            
            <div className="mt-8 p-4 bg-orange-900/30 border border-accent-orange rounded-md text-orange-200">
                <h3 className="font-bold">Test Environment</h3>
                <p className="text-sm mt-1">Changes can be simulated in a test environment before deploying to the live system. <a href="#" className="underline hover:text-white">Open Test Environment</a></p>
            </div>
        </div>
    );
};

export default AiConfigPanel;
