
import React from 'react';
import { Issue, IssueStatus, IssueType } from '../../types';
import StatusBadge from '../common/StatusBadge';
import { exportToCsv } from '../../utils/csvExporter';

const mockIncidents: Issue[] = [
  { id: 'CZ-315B', type: IssueType.Waste, description: 'Overflowing trash can at City Park playground.', location: { lat: 40.7128, lng: -74.0060 }, reporter: 'Citizen', date: '2023-11-01', status: IssueStatus.Assigned, assignedTo: 'PW-Unit 3' },
  { id: 'CZ-320C', type: IssueType.Vandalism, description: 'Graffiti on bus shelter.', location: { lat: 34.0522, lng: -118.2437 }, reporter: 'Citizen', date: '2023-11-03', status: IssueStatus.PendingInvestigation },
  { id: 'CZ-321D', type: IssueType.Traffic, description: 'Faulty traffic light.', location: { lat: 41.8781, lng: -87.6298 }, reporter: 'Citizen', date: '2023-11-04', status: IssueStatus.Assigned, assignedTo: 'Trans-Unit 1' },
  { id: 'OP-098E', type: IssueType.Pothole, description: 'Routine road inspection revealed pothole.', location: { lat: 29.7604, lng: -95.3698 }, reporter: 'Operator', date: '2023-11-04', status: IssueStatus.PendingInvestigation },
  { id: 'CZ-322F', type: IssueType.NoiseComplaint, description: 'Loud construction noise after hours.', location: { lat: 39.9526, lng: -75.1652 }, reporter: 'Citizen', date: '2023-11-05', status: IssueStatus.Submitted },
];

const icons = {
    [IssueType.Traffic]: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM5 10a1 1 0 112 0v1a1 1 0 11-2 0v-1zm3 0a1 1 0 112 0v5a1 1 0 11-2 0v-5zm6 0a1 1 0 10-2 0v3a1 1 0 102 0v-3z" clipRule="evenodd" /></svg>,
    [IssueType.Waste]: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>,
    [IssueType.Pothole]: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" /></svg>,
    default: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>,
};


const IncidentTable: React.FC = () => {

    const handleExport = () => {
        const dataToExport = mockIncidents.map(({location, ...rest}) => ({...rest, location: `${location.lat}, ${location.lng}`}));
        exportToCsv('incident_reports', dataToExport);
    }
    
    return (
        <div className="text-white">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold font-display">Incident Management</h1>
                <button onClick={handleExport} className="px-4 py-2 bg-vibrant-teal text-white rounded-md text-sm font-medium hover:bg-teal-600">Export to Sheets</button>
            </div>
            
            <div className="bg-deep-blue shadow-lg rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-blue-800">
                        <thead className="bg-blue-900/50">
                            <tr>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-blue-300 uppercase tracking-wider">Incident ID</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-blue-300 uppercase tracking-wider">Type</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-blue-300 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-blue-300 uppercase tracking-wider">Date</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-blue-300 uppercase tracking-wider">Assigned To</th>
                            </tr>
                        </thead>
                        <tbody className="bg-deep-blue divide-y divide-blue-800">
                            {mockIncidents.map((incident) => (
                                <tr key={incident.id} className="hover:bg-blue-900/30 cursor-pointer" onClick={() => alert(`Viewing details for ${incident.id}`)}>
                                    <td className="px-4 py-3 whitespace-nowrap text-sm font-mono text-gray-300">{incident.id}</td>
                                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-300">
                                        <div className="flex items-center">
                                            <span className="mr-2 text-blue-400">{icons[incident.type] || icons.default}</span>
                                            {incident.type}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-sm">
                                        <StatusBadge status={incident.status} />
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-400">{new Date(incident.date).toLocaleDateString()}</td>
                                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-300">{incident.assignedTo || 'Unassigned'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default IncidentTable;
