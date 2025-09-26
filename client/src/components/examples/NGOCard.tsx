import NGOCard from '../NGOCard';

export default function NGOCardExample() {
  const mockNGO = {
    id: '1',
    name: 'Disaster Relief Foundation',
    contactPerson: 'Dr. Priya Sharma',
    phone: '+91 98765 43210',
    email: 'contact@disasterrelief.org',
    services: ['Rescue', 'Medical', 'Food', 'Shelter'],
    operationalAreas: ['Delhi', 'NCR', 'Punjab', 'Haryana'],
    description: 'Leading disaster relief organization providing immediate response during emergencies. 24/7 rescue operations and medical aid.',
    established: 2015,
    volunteers: 500
  };

  return <NGOCard ngo={mockNGO} />;
}