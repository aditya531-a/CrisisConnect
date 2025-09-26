import HealthCentersLocator from '@/components/HealthCentersLocator';

export default function HealthCenters() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Health Centers</h1>
        <p className="text-muted-foreground mt-1">
          Find nearby hospitals, clinics, and emergency medical services
        </p>
      </div>
      
      <HealthCentersLocator />
    </div>
  );
}