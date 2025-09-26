import HealthCenterCard from '../HealthCenterCard';

export default function HealthCenterCardExample() {
  const mockCenter = {
    id: '1',
    name: 'Apollo Hospital',
    address: 'Salt Lake, Kolkata, West Bengal',
    phone: '+91 33 2320 3040',
    distance: 2.3,
    type: 'hospital' as const,
    status: 'open' as const,
    specialties: ['Emergency', 'Cardiology', 'Neurology', 'ICU']
  };

  return <HealthCenterCard center={mockCenter} />;
}