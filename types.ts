
export enum IssueStatus {
  Submitted = 'Submitted',
  Assigned = 'Assigned',
  PendingInvestigation = 'Pending Investigation',
  Resolved = 'Resolved',
}

export enum IssueType {
  Traffic = 'Traffic',
  Waste = 'Waste Management',
  Pothole = 'Pothole',
  NoiseComplaint = 'Noise Complaint',
  Vandalism = 'Vandalism',
  Other = 'Other'
}

export interface Issue {
  id: string;
  type: IssueType;
  description: string;
  location: { lat: number; lng: number };
  reporter: string;
  date: string;
  status: IssueStatus;
  photoUrl?: string;
  assignedTo?: string;
  resolutionTime?: string;
}

export interface KpiData {
  title: string;
  value: string;
  trend?: 'up' | 'down' | 'neutral';
  isAlert?: boolean;
  details?: string;
}
