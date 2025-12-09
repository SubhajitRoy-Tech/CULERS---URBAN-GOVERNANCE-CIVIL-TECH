
import React from 'react';
import { IssueStatus } from '../../types';

interface StatusBadgeProps {
  status: IssueStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusColor = () => {
    switch (status) {
      case IssueStatus.Resolved:
        return 'bg-green-100 text-green-800';
      case IssueStatus.Assigned:
        return 'bg-blue-100 text-blue-800';
      case IssueStatus.PendingInvestigation:
        return 'bg-orange-100 text-orange-800';
      case IssueStatus.Submitted:
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <span
      className={`px-3 py-1 text-xs font-medium rounded-full inline-block ${getStatusColor()}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
