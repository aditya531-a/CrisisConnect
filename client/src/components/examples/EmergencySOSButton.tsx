import EmergencySOSButton from '../EmergencySOSButton';

export default function EmergencySOSButtonExample() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-medium mb-2">Floating SOS Button:</h3>
        <div className="relative h-32 bg-muted/30 rounded-lg">
          <EmergencySOSButton variant="floating" />
        </div>
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">Inline SOS Button:</h3>
        <EmergencySOSButton variant="inline" />
      </div>
    </div>
  );
}