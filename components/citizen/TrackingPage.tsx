
import React from 'react';
import { Issue, IssueStatus, IssueType } from '../../types';
import StatusBadge from '../common/StatusBadge';

const mockIssues: Issue[] = [
  { id: 'CZ-291A', type: IssueType.Pothole, description: 'Large pothole on Main St near the library.', location: { lat: 0, lng: 0 }, reporter: 'You', date: '2023-10-26', status: IssueStatus.Resolved, resolutionTime: '2 days' },
  { id: 'CZ-315B', type: IssueType.Waste, description: 'Overflowing trash can at City Park playground.', location: { lat: 0, lng: 0 }, reporter: 'You', date: '2023-11-01', status: IssueStatus.Assigned, assignedTo: 'Public Works Unit 3' },
  { id: 'CZ-320C', type: IssueType.Vandalism, description: 'Graffiti on the bus stop shelter at 5th and Elm.', location: { lat: 0, lng: 0 }, reporter: 'You', date: '2023-11-03', status: IssueStatus.PendingInvestigation },
  { id: 'CZ-321D', type: IssueType.Traffic, description: 'Traffic light at Jefferson Ave is not cycling correctly.', location: { lat: 0, lng: 0 }, reporter: 'You', date: '2023-11-04', status: IssueStatus.Submitted },
];

const icons = {
    timeline: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
};


const TrackingPage: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 font-display">Your Submitted Issues</h2>
          <p className="mt-4 text-lg text-gray-500">Track the progress of your reports and see updates from city departments.</p>
        </div>
        
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul role="list" className="divide-y divide-gray-200">
            {mockIssues.map((issue) => (
              <li key={issue.id}>
                <div className="block hover:bg-gray-50">
                  <div className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-vibrant-teal truncate">{issue.type} - #{issue.id}</p>
                      <div className="ml-2 flex-shrink-0 flex">
                        <StatusBadge status={issue.status} />
                      </div>
                    </div>
                    <div className="mt-2 sm:flex sm:justify-between">
                      <div className="sm:flex">
                        <p className="flex items-center text-sm text-gray-500">{issue.description}</p>
                      </div>
                      <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                        {icons.timeline}
                        <p className="ml-2">
                          Submitted on <time dateTime={issue.date}>{new Date(issue.date).toLocaleDateString()}</time>
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">
                        {issue.status === IssueStatus.Resolved && `Resolved in ${issue.resolutionTime}.`}
                        {issue.status === IssueStatus.Assigned && `Assigned to: ${issue.assignedTo}.`}
                        {issue.status === IssueStatus.PendingInvestigation && `An investigation has been initiated.`}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TrackingPage;
