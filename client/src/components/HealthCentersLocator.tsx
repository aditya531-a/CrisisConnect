import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, MapPin, Filter } from 'lucide-react';
import HealthCenterCard, { type HealthCenter } from './HealthCenterCard';
import { useToast } from '@/hooks/use-toast';

// Mock health centers data - todo: remove mock functionality
const mockHealthCenters: HealthCenter[] = [
  {
    id: '1',
    name: 'Apollo Hospital',
    address: 'Salt Lake, Kolkata, West Bengal',
    phone: '+91 33 2320 3040',
    distance: 2.3,
    type: 'hospital',
    status: 'open',
    specialties: ['Emergency', 'Cardiology', 'Neurology', 'ICU']
  },
  {
    id: '2',
    name: 'AIIMS Delhi',
    address: 'Ansari Nagar, New Delhi',
    phone: '+91 11 2659 3333',
    distance: 1.8,
    type: 'hospital',
    status: 'open',
    specialties: ['Emergency', 'Trauma', 'Surgery', 'Pediatrics']
  },
  {
    id: '3',
    name: 'Fortis Hospital',
    address: 'Shalimar Bagh, Delhi',
    phone: '+91 11 4713 3200',
    distance: 3.1,
    type: 'hospital',
    status: 'emergency_only',
    specialties: ['Emergency', 'Orthopedics', 'Gastroenterology']
  },
  {
    id: '4',
    name: 'Primary Health Center',
    address: 'Sector 15, Noida, UP',
    phone: '+91 120 251 3456',
    distance: 4.2,
    type: 'clinic',
    status: 'open',
    specialties: ['General Medicine', 'Vaccination', 'First Aid']
  },
  {
    id: '5',
    name: '24x7 Medical Store',
    address: 'Connaught Place, New Delhi',
    phone: '+91 11 2334 5678',
    distance: 2.7,
    type: 'pharmacy',
    status: 'open',
    specialties: ['Medicines', 'Emergency Supplies', 'Medical Equipment']
  }
];

export default function HealthCentersLocator() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [centers, setCenters] = useState<HealthCenter[]>(mockHealthCenters);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(false);

  // Filter centers based on search and filters
  const filteredCenters = centers.filter(center => {
    const matchesSearch = center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         center.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         center.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = typeFilter === 'all' || center.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || center.status === statusFilter;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleSearch = () => {
    setIsLoading(true);
    console.log('Searching for health centers:', { searchQuery, typeFilter, statusFilter }); //todo: remove mock functionality
    
    // Simulate search API call
    setTimeout(() => {
      setIsLoading(false);
      console.log('Search completed'); //todo: remove mock functionality
    }, 1000);
  };

  const handleGetDirections = (center: HealthCenter) => {
    toast({
      title: "Opening Directions",
      description: `Getting directions to ${center.name}`,
      variant: "default",
    });
    console.log('Getting directions to:', center); //todo: remove mock functionality
  };

  const handleCall = (center: HealthCenter) => {
    toast({
      title: "Calling",
      description: `Calling ${center.name} at ${center.phone}`,
      variant: "default",
    });
    console.log('Calling:', center); //todo: remove mock functionality
  };

  const handleUseCurrentLocation = () => {
    setIsLoading(true);
    console.log('Getting current location...'); //todo: remove mock functionality
    
    // Simulate location detection
    setTimeout(() => {
      toast({
        title: "Location Found",
        description: "Updated results based on your current location",
        variant: "default",
      });
      setIsLoading(false);
      console.log('Location updated'); //todo: remove mock functionality
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2" data-testid="title-health-centers">
            <MapPin className="h-5 w-5" />
            {t('health.title')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder={t('health.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-health-search"
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch} disabled={isLoading} data-testid="button-search-health">
              <Search className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              onClick={handleUseCurrentLocation} 
              disabled={isLoading}
              data-testid="button-current-location"
            >
              <MapPin className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex gap-2">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[140px]" data-testid="select-type-filter">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="hospital">Hospitals</SelectItem>
                <SelectItem value="clinic">Clinics</SelectItem>
                <SelectItem value="emergency">Emergency</SelectItem>
                <SelectItem value="pharmacy">Pharmacies</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[160px]" data-testid="select-status-filter">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
                <SelectItem value="emergency_only">Emergency Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {isLoading ? (
          <Card>
            <CardContent className="p-8 text-center">
              <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-muted-foreground">Finding nearby health centers...</p>
            </CardContent>
          </Card>
        ) : filteredCenters.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">No health centers found matching your criteria</p>
            </CardContent>
          </Card>
        ) : (
          filteredCenters.map((center) => (
            <HealthCenterCard
              key={center.id}
              center={center}
              onGetDirections={handleGetDirections}
              onCall={handleCall}
            />
          ))
        )}
      </div>
    </div>
  );
}