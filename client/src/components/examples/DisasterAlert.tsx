import DisasterAlert from '../DisasterAlert';

export default function DisasterAlertExample() {
  const mockAlert = {
    id: '1',
    title: 'Flood Warning in Kolkata',
    description: 'Heavy rainfall expected to cause flooding in low-lying areas. Citizens advised to avoid waterlogged streets.',
    location: 'Kolkata, West Bengal',
    severity: 'high' as const,
    timestamp: '10:30 AM',
    type: 'flood'
  };

  return <DisasterAlert alert={mockAlert} />;
}