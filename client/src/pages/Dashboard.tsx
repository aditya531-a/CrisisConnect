import DisasterAlertsDashboard from '@/components/DisasterAlertsDashboard';
import EmergencySOSButton from '@/components/EmergencySOSButton';

export default function Dashboard() {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Disaster Management Dashboard</h1>
          <p className="text-muted-foreground mt-1">Real-time alerts and emergency response coordination</p>
        </div>
      </div>
      
      <DisasterAlertsDashboard />
      <EmergencySOSButton variant="floating" />
    </div>
  );
}