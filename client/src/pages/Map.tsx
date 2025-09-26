import InteractiveMap from '@/components/InteractiveMap';

export default function Map() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Disaster Map</h1>
        <p className="text-muted-foreground mt-1">
          Interactive map showing disaster-prone zones and real-time incident reports
        </p>
      </div>
      
      <InteractiveMap />
    </div>
  );
}