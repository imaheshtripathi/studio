
export type Issue = {
  id: string;
  title: string;
  description: string;
  location: string;
  status: 'New' | 'In Progress' | 'Resolved' | 'Closed';
  citizenId: string;
  citizenName: string;
  reportedAt: string;
  imageUrl?: string;
  videoUrl?: string;
};

export type Citizen = {
  id: string;
  name: string;
  email: string;
};

export const mockCitizens: Citizen[] = [
    { id: 'citizen-1', name: 'Sunita Devi', email: 'sunita.devi@example.com' },
];

export const mockIssues: Issue[] = [
  {
    id: 'issue-1',
    title: 'Large pothole on Main Road',
    description: 'A very large and dangerous pothole has formed on Main Road near the city market. It is causing traffic issues and has already damaged a few vehicles.',
    location: 'Main Road, Near City Market, Ranchi',
    status: 'New',
    citizenId: 'citizen-1',
    citizenName: 'Sunita Devi',
    reportedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    imageUrl: 'https://picsum.photos/seed/pothole1/400/300'
  },
  {
    id: 'issue-2',
    title: 'Streetlight not working',
    description: 'The streetlight on lane 5 has not been working for a week. It is very dark and unsafe at night.',
    location: 'Lane 5, Ashok Nagar, Ranchi',
    status: 'In Progress',
    citizenId: 'citizen-1',
    citizenName: 'Sunita Devi',
    reportedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
  },
    {
    id: 'issue-3',
    title: 'Garbage not collected for 3 days',
    description: 'The garbage collection van has not come to our area for the last 3 days. The bins are overflowing and it is becoming a health hazard.',
    location: 'Sector 2, HEC Colony, Dhurwa, Ranchi',
    status: 'Resolved',
    citizenId: 'citizen-2',
    citizenName: 'Rajesh Kumar',
    reportedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    imageUrl: 'https://picsum.photos/seed/garbage1/400/300'
  },
  {
    id: 'issue-4',
    title: 'Broken playground swing',
    description: 'A swing in the Childrens Park is broken and is dangerous for kids.',
    location: 'Childrens Park, Morabadi, Ranchi',
    status: 'New',
    citizenId: 'citizen-3',
    citizenName: 'Priya Sharma',
    reportedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
  },
  {
    id: 'issue-5',
    title: 'Water logging after rain',
    description: 'The main road in front of the hospital gets waterlogged every time it rains. It is causing a lot of inconvenience to patients and staff.',
    location: 'In front of Sadar Hospital, Ranchi',
    status: 'In Progress',
    citizenId: 'citizen-4',
    citizenName: 'Anil Mehta',
    reportedAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(), // 36 hours ago
  }
];
