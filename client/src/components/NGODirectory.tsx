import { useState, useMemo } from 'react';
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
import { Search, Users, Filter } from 'lucide-react';
import NGOCard, { type NGOData } from './NGOCard';
import { useToast } from '@/hooks/use-toast';

// Mock NGO data - todo: remove mock functionality
const mockNGOs: NGOData[] = [
  {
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
  },
  {
    id: '2',
    name: 'Hope Foundation',
    contactPerson: 'Mr. Rajesh Kumar',
    phone: '+91 87654 32109',
    email: 'info@hopefoundation.in',
    services: ['Food', 'Shelter', 'Education', 'Rehabilitation'],
    operationalAreas: ['West Bengal', 'Kolkata', 'Odisha'],
    description: 'Dedicated to providing food, shelter, and educational support to disaster-affected communities. Focus on long-term rehabilitation.',
    established: 2010,
    volunteers: 300
  },
  {
    id: '3',
    name: 'Medical Aid Society',
    contactPerson: 'Dr. Anjali Mehta',
    phone: '+91 76543 21098',
    email: 'medical@medicalaid.org',
    services: ['Medical', 'Mental Health', 'Rehabilitation'],
    operationalAreas: ['Tamil Nadu', 'Kerala', 'Karnataka'],
    description: 'Specialized medical response team for disaster situations. Provides emergency medical care and psychological support.',
    established: 2012,
    volunteers: 150
  },
  {
    id: '4',
    name: 'Community Builders',
    contactPerson: 'Ms. Sunita Rao',
    phone: '+91 65432 10987',
    email: 'community@builders.org',
    services: ['Shelter', 'Relief', 'Rehabilitation', 'Education'],
    operationalAreas: ['Maharashtra', 'Mumbai', 'Pune', 'Nashik'],
    description: 'Building stronger communities through disaster preparedness and post-disaster reconstruction efforts.',
    established: 2018,
    volunteers: 250
  },
  {
    id: '5',
    name: 'Emergency Response Network',
    contactPerson: 'Mr. Vikram Singh',
    phone: '+91 54321 09876',
    email: 'response@emergency.net',
    services: ['Rescue', 'Food', 'Medical', 'Relief'],
    operationalAreas: ['Rajasthan', 'Gujarat', 'Madhya Pradesh'],
    description: 'Rapid response network for emergency situations. Specializes in desert and rural area disaster management.',
    established: 2014,
    volunteers: 400
  }
];

const allServices = Array.from(new Set(mockNGOs.flatMap(ngo => ngo.services)));
const allAreas = Array.from(new Set(mockNGOs.flatMap(ngo => ngo.operationalAreas)));

export default function NGODirectory() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [ngos] = useState<NGOData[]>(mockNGOs);
  const [searchQuery, setSearchQuery] = useState('');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [areaFilter, setAreaFilter] = useState<string>('all');

  const filteredNGOs = useMemo(() => {
    return ngos.filter(ngo => {
      const matchesSearch = 
        ngo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ngo.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ngo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ngo.services.some(service => service.toLowerCase().includes(searchQuery.toLowerCase())) ||
        ngo.operationalAreas.some(area => area.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesService = serviceFilter === 'all' || ngo.services.includes(serviceFilter);
      const matchesArea = areaFilter === 'all' || ngo.operationalAreas.includes(areaFilter);
      
      return matchesSearch && matchesService && matchesArea;
    });
  }, [ngos, searchQuery, serviceFilter, areaFilter]);

  const handleSearch = () => {
    console.log('Searching NGOs:', { searchQuery, serviceFilter, areaFilter }); //todo: remove mock functionality
  };

  const handleContactNGO = (ngo: NGOData) => {
    toast({
      title: "Contacting NGO",
      description: `Opening contact details for ${ngo.name}`,
      variant: "default",
    });
    console.log('Contacting NGO:', ngo); //todo: remove mock functionality
  };

  const handleViewDetails = (ngo: NGOData) => {
    toast({
      title: "NGO Details",
      description: `Viewing full details for ${ngo.name}`,
      variant: "default",
    });
    console.log('Viewing NGO details:', ngo); //todo: remove mock functionality
  };

  const clearFilters = () => {
    setSearchQuery('');
    setServiceFilter('all');
    setAreaFilter('all');
    console.log('Filters cleared'); //todo: remove mock functionality
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2" data-testid="title-ngo-directory">
            <Users className="h-5 w-5" />
            {t('ngos.title')}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Connect with verified NGO partners for disaster relief and support services
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder={t('ngos.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-ngo-search"
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch} data-testid="button-search-ngos">
              <Search className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex gap-2 flex-wrap">
            <Select value={serviceFilter} onValueChange={setServiceFilter}>
              <SelectTrigger className="w-[180px]" data-testid="select-service-filter">
                <SelectValue placeholder="Filter by Service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                {allServices.map(service => (
                  <SelectItem key={service} value={service}>{service}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={areaFilter} onValueChange={setAreaFilter}>
              <SelectTrigger className="w-[180px]" data-testid="select-area-filter">
                <SelectValue placeholder="Filter by Area" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Areas</SelectItem>
                {allAreas.map(area => (
                  <SelectItem key={area} value={area}>{area}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {(searchQuery || serviceFilter !== 'all' || areaFilter !== 'all') && (
              <Button 
                variant="outline" 
                onClick={clearFilters}
                data-testid="button-clear-filters"
              >
                <Filter className="h-4 w-4 mr-2" />
                Clear Filters
              </Button>
            )}
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {filteredNGOs.length} of {ngos.length} NGOs</span>
            <span>
              Total volunteers: {filteredNGOs.reduce((sum, ngo) => sum + (ngo.volunteers || 0), 0)}+
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
        {filteredNGOs.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No NGOs found matching your criteria
              </p>
              <Button 
                variant="outline" 
                onClick={clearFilters} 
                className="mt-4"
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          filteredNGOs.map((ngo) => (
            <NGOCard
              key={ngo.id}
              ngo={ngo}
              onContact={handleContactNGO}
              onViewDetails={handleViewDetails}
            />
          ))
        )}
      </div>
    </div>
  );
}