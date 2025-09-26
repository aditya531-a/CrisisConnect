import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Phone, Navigation, Clock } from 'lucide-react';

export interface HealthCenter {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: number;
  type: 'hospital' | 'clinic' | 'emergency' | 'pharmacy';
  status: 'open' | 'closed' | 'emergency_only';
  specialties: string[];
}

interface HealthCenterCardProps {
  center: HealthCenter;
  onGetDirections?: (center: HealthCenter) => void;
  onCall?: (center: HealthCenter) => void;
}

const typeConfig = {
  hospital: { label: 'Hospital', color: 'bg-blue-100 text-blue-800' },
  clinic: { label: 'Clinic', color: 'bg-green-100 text-green-800' },
  emergency: { label: 'Emergency', color: 'bg-red-100 text-red-800' },
  pharmacy: { label: 'Pharmacy', color: 'bg-purple-100 text-purple-800' }
};

const statusConfig = {
  open: { label: 'Open', color: 'bg-green-100 text-green-800' },
  closed: { label: 'Closed', color: 'bg-gray-100 text-gray-800' },
  emergency_only: { label: 'Emergency Only', color: 'bg-orange-100 text-orange-800' }
};

export default function HealthCenterCard({ center, onGetDirections, onCall }: HealthCenterCardProps) {
  const typeStyle = typeConfig[center.type];
  const statusStyle = statusConfig[center.status];

  const handleDirections = () => {
    console.log('Getting directions to:', center.name); //todo: remove mock functionality
    onGetDirections?.(center);
  };

  const handleCall = () => {
    console.log('Calling:', center.name, center.phone); //todo: remove mock functionality
    onCall?.(center);
  };

  return (
    <Card className="hover-elevate transition-all duration-200" data-testid={`health-center-${center.id}`}>
      <CardContent className="p-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate" data-testid={`text-center-name-${center.id}`}>
                {center.name}
              </h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                <MapPin className="h-3 w-3 flex-shrink-0" />
                <span className="truncate" data-testid={`text-center-address-${center.id}`}>
                  {center.address}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1 items-end">
              <Badge className={typeStyle.color} data-testid={`badge-center-type-${center.type}`}>
                {typeStyle.label}
              </Badge>
              <Badge className={statusStyle.color} data-testid={`badge-center-status-${center.status}`}>
                {statusStyle.label}
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Navigation className="h-3 w-3" />
              <span data-testid={`text-center-distance-${center.id}`}>
                {center.distance.toFixed(1)} km away
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              <span data-testid={`text-center-phone-${center.id}`}>{center.phone}</span>
            </div>
          </div>

          {center.specialties.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {center.specialties.slice(0, 3).map((specialty, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {specialty}
                </Badge>
              ))}
              {center.specialties.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{center.specialties.length - 3} more
                </Badge>
              )}
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 gap-2"
              onClick={handleDirections}
              data-testid={`button-directions-${center.id}`}
            >
              <Navigation className="h-3 w-3" />
              Directions
            </Button>
            <Button 
              variant="default" 
              size="sm" 
              className="flex-1 gap-2"
              onClick={handleCall}
              data-testid={`button-call-${center.id}`}
            >
              <Phone className="h-3 w-3" />
              Call
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}