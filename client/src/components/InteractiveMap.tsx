import { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Layers, Info } from 'lucide-react';
import L from 'leaflet';

// Fix Leaflet default markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface IncidentPin {
  id: string;
  lat: number;
  lng: number;
  type: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  timestamp: string;
}

// Mock incident data - todo: remove mock functionality
const mockIncidents: IncidentPin[] = [
  {
    id: '1',
    lat: 22.5726,
    lng: 88.3639,
    type: 'Flood',
    description: 'Water logging reported in Salt Lake area',
    severity: 'high',
    timestamp: '2 hours ago'
  },
  {
    id: '2',
    lat: 28.6139,
    lng: 77.2090,
    type: 'Traffic Accident',
    description: 'Multi-vehicle collision on Ring Road',
    severity: 'medium',
    timestamp: '1 hour ago'
  },
  {
    id: '3',
    lat: 13.0827,
    lng: 80.2707,
    type: 'Medical Emergency',
    description: 'Ambulance required at T. Nagar',
    severity: 'high',
    timestamp: '30 minutes ago'
  }
];

export default function InteractiveMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [selectedIncident, setSelectedIncident] = useState<IncidentPin | null>(null);
  const [showDisasterZones, setShowDisasterZones] = useState(true);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map centered on India
    const map = L.map(mapRef.current).setView([20.5937, 78.9629], 5);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    mapInstanceRef.current = map;

    // Add disaster-prone zones (mock polygons)
    if (showDisasterZones) {
      // Flood-prone zone around Kolkata
      const floodZone = L.polygon([
        [22.5, 88.3],
        [22.6, 88.3],
        [22.6, 88.4],
        [22.5, 88.4]
      ], {
        color: 'blue',
        fillColor: 'lightblue',
        fillOpacity: 0.3,
        weight: 2
      }).addTo(map);
      
      floodZone.bindPopup('<b>Flood Prone Zone</b><br>Historical flooding risk area');

      // Earthquake zone around Delhi
      const earthquakeZone = L.polygon([
        [28.5, 77.1],
        [28.7, 77.1],
        [28.7, 77.3],
        [28.5, 77.3]
      ], {
        color: 'orange',
        fillColor: 'lightyellow',
        fillOpacity: 0.3,
        weight: 2
      }).addTo(map);
      
      earthquakeZone.bindPopup('<b>Earthquake Risk Zone</b><br>Seismic activity monitoring area');
    }

    // Add incident markers
    mockIncidents.forEach(incident => {
      const markerColor = incident.severity === 'high' ? 'red' : 
                         incident.severity === 'medium' ? 'orange' : 'green';
      
      const marker = L.marker([incident.lat, incident.lng])
        .addTo(map)
        .bindPopup(`
          <div class="p-2">
            <h3 class="font-semibold">${incident.type}</h3>
            <p class="text-sm text-gray-600">${incident.description}</p>
            <p class="text-xs text-gray-500 mt-1">${incident.timestamp}</p>
            <span class="inline-block px-2 py-1 text-xs rounded mt-1 ${
              incident.severity === 'high' ? 'bg-red-100 text-red-800' :
              incident.severity === 'medium' ? 'bg-orange-100 text-orange-800' :
              'bg-green-100 text-green-800'
            }">${incident.severity} severity</span>
          </div>
        `);

      marker.on('click', () => {
        setSelectedIncident(incident);
        console.log('Incident selected:', incident); //todo: remove mock functionality
      });
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [showDisasterZones]);

  const toggleDisasterZones = () => {
    setShowDisasterZones(!showDisasterZones);
    console.log('Disaster zones toggled:', !showDisasterZones); //todo: remove mock functionality
    
    // Reinitialize map to update zones
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2" data-testid="title-interactive-map">
              <MapPin className="h-5 w-5" />
              Disaster Map
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDisasterZones}
              className="gap-2"
              data-testid="button-toggle-zones"
            >
              <Layers className="h-4 w-4" />
              {showDisasterZones ? 'Hide' : 'Show'} Risk Zones
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div 
            ref={mapRef} 
            className="h-[500px] w-full rounded-lg"
            data-testid="map-container"
          />
        </CardContent>
      </Card>

      {selectedIncident && (
        <Card className="border-primary">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Info className="h-5 w-5" />
              Incident Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{selectedIncident.type}</h3>
              <Badge 
                variant={selectedIncident.severity === 'high' ? 'destructive' : 'secondary'}
                data-testid={`badge-selected-severity-${selectedIncident.severity}`}
              >
                {selectedIncident.severity} severity
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{selectedIncident.description}</p>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Reported: {selectedIncident.timestamp}</span>
              <span>Location: {selectedIncident.lat.toFixed(4)}, {selectedIncident.lng.toFixed(4)}</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}