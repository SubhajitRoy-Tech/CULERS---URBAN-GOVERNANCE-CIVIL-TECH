import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { exportToCsv } from '../../utils/csvExporter';
import { getDataSummary } from '../../services/geminiService';

const resolutionData = [
  { name: 'Potholes', 'Avg. Speed (days)': 2.5 },
  { name: 'Waste Mgmt', 'Avg. Speed (days)': 1.2 },
  { name: 'Vandalism', 'Avg. Speed (days)': 4.1 },
  { name: 'Traffic Signals', 'Avg. Speed (days)': 0.8 },
  { name: 'Noise', 'Avg. Speed (days)': 3.0 },
];

const issueTypeData = [
    { name: 'Traffic', value: 400 },
    { name: 'Waste Management', value: 300 },
    { name: 'Potholes', value: 250 },
    { name: 'Vandalism', value: 180 },
    { name: 'Other', value: 120 },
];

const COLORS = ['#14B8A6', '#06B6D4', '#0891B2', '#0E7490', '#164E63'];

const Heatmap: React.FC = () => (
    <div className="grid grid-cols-10 gap-1">
        {Array.from({ length: 100 }).map((_, i) => (
            <div 
                key={i}
                className="w-full pt-[100%] rounded"
                style={{ backgroundColor: `rgba(20, 184, 166, ${Math.random() * 0.8 + 0.1})` }}
            ></div>
        ))}
    </div>
);

const AIInsightCard: React.FC<{ summary: string }> = ({ summary }) => (
    <div className="bg-teal-50 border-l-4 border-vibrant-teal p-4 rounded-r-lg mb-8">
        <div className="flex">
            <div className="flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-vibrant-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
            </div>
            <div className="ml-3">
                <h3 className="text-sm font-medium text-teal-800">AI Insight</h3>
                <div className="text-sm text-teal-700 mt-1">
                    <p>{summary}</p>
                </div>
            </div>
        </div>
    </div>
);


const TransparencyPage: React.FC = () => {
    const [summary, setSummary] = useState("Generating AI insights...");

    useEffect(() => {
        const generateSummary = async () => {
            const result = await getDataSummary(resolutionData, issueTypeData);
            setSummary(result);
        };
        generateSummary();
    }, []);

    const handleExport = () => {
        exportToCsv('service_resolution_speed', resolutionData);
    };

    return (
        <div className="bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-gray-900 font-display">City Data & Transparency</h2>
                    <p className="mt-4 text-lg text-gray-500">Explore aggregated, non-sensitive data about city operations and performance.</p>
                </div>
                
                <AIInsightCard summary={summary} />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Heatmap Card */}
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-medium text-gray-900">Incident Hotspots</h3>
                        <p className="text-sm text-gray-500 mb-4">Areas with the highest reported incidents (darker teal means more reports).</p>
                        <Heatmap />
                    </div>

                    {/* Charts container */}
                    <div className="space-y-8">
                        {/* Bar Chart Card */}
                        <div className="bg-white p-6 rounded-lg shadow">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-lg font-medium text-gray-900">Service Resolution Speed</h3>
                                    <p className="text-sm text-gray-500 mb-4">Average time to resolve different types of issues.</p>
                                </div>
                                <button onClick={handleExport} className="text-sm text-vibrant-teal hover:text-teal-700 font-medium">Export to Sheets</button>
                            </div>
                            <div style={{ width: '100%', height: 250 }}>
                                <ResponsiveContainer>
                                    <BarChart data={resolutionData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" fontSize={12} />
                                        <YAxis fontSize={12} />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="Avg. Speed (days)" fill="#14B8A6" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Pie Chart Card */}
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-lg font-medium text-gray-900">Issue Types by Volume</h3>
                            <p className="text-sm text-gray-500 mb-4">Breakdown of all reported issues by category.</p>
                            <div style={{ width: '100%', height: 250 }}>
                                <ResponsiveContainer>
                                    <PieChart>
                                        <Pie
                                            data={issueTypeData}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={false}
                                            outerRadius={80}
                                            fill="#8884d8"
                                            dataKey="value"
                                            nameKey="name"
                                            label={(entry) => entry.name}
                                        >
                                            {issueTypeData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TransparencyPage;
