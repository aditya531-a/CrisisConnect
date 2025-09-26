import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Phone, Mail, MapPin, Users, Heart } from 'lucide-react';

export interface NGOData {
  id: string;
  name: string;
  logo?: string;
  contactPerson: string;
  phone: string;
  email: string;
  services: string[];
  operationalAreas: string[];
  description: string;
  established?: number;
  volunteers?: number;
}

interface NGOCardProps {
  ngo: NGOData;
  onContact?: (ngo: NGOData) => void;
  onViewDetails?: (ngo: NGOData) => void;
}

const serviceColors: Record<string, string> = {
  'food': 'bg-orange-100 text-orange-800',
  'shelter': 'bg-blue-100 text-blue-800',
  'medical': 'bg-red-100 text-red-800',
  'rescue': 'bg-purple-100 text-purple-800',
  'mental_health': 'bg-green-100 text-green-800',
  'education': 'bg-yellow-100 text-yellow-800',
  'rehabilitation': 'bg-indigo-100 text-indigo-800',
  'relief': 'bg-pink-100 text-pink-800'
};

export default function NGOCard({ ngo, onContact, onViewDetails }: NGOCardProps) {
  const handleContact = () => {
    console.log('Contacting NGO:', ngo.name); //todo: remove mock functionality
    onContact?.(ngo);
  };

  const handleViewDetails = () => {
    console.log('Viewing NGO details:', ngo.name); //todo: remove mock functionality
    onViewDetails?.(ngo);
  };

  const getServiceColor = (service: string) => {
    const key = service.toLowerCase().replace(/\s+/g, '_');
    return serviceColors[key] || 'bg-gray-100 text-gray-800';
  };

  return (
    <Card className="hover-elevate transition-all duration-200" data-testid={`ngo-card-${ngo.id}`}>
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Header with Logo and Basic Info */}
          <div className="flex items-start gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={ngo.logo} alt={`${ngo.name} logo`} />
              <AvatarFallback className="bg-primary text-primary-foreground">
                {ngo.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg text-foreground truncate" data-testid={`text-ngo-name-${ngo.id}`}>
                {ngo.name}
              </h3>
              <p className="text-sm text-muted-foreground" data-testid={`text-ngo-contact-person-${ngo.id}`}>
                Contact: {ngo.contactPerson}
              </p>
              {ngo.established && (
                <p className="text-xs text-muted-foreground">
                  Established: {ngo.established}
                </p>
              )}
            </div>

            {ngo.volunteers && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{ngo.volunteers}+ volunteers</span>
              </div>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-ngo-description-${ngo.id}`}>
            {ngo.description}
          </p>

          {/* Services */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-foreground">Services Provided:</h4>
            <div className="flex flex-wrap gap-1">
              {ngo.services.slice(0, 4).map((service, index) => (
                <Badge 
                  key={index} 
                  className={getServiceColor(service)}
                  data-testid={`badge-service-${service.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {service}
                </Badge>
              ))}
              {ngo.services.length > 4 && (
                <Badge variant="outline" className="text-xs">
                  +{ngo.services.length - 4} more
                </Badge>
              )}
            </div>
          </div>

          {/* Operational Areas */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-foreground flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              Service Areas:
            </h4>
            <div className="flex flex-wrap gap-1">
              {ngo.operationalAreas.slice(0, 3).map((area, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {area}
                </Badge>
              ))}
              {ngo.operationalAreas.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{ngo.operationalAreas.length - 3} more areas
                </Badge>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              <span data-testid={`text-ngo-phone-${ngo.id}`}>{ngo.phone}</span>
            </div>
            <div className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              <span className="truncate" data-testid={`text-ngo-email-${ngo.id}`}>{ngo.email}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 gap-2"
              onClick={handleViewDetails}
              data-testid={`button-view-details-${ngo.id}`}
            >
              <Heart className="h-3 w-3" />
              View Details
            </Button>
            <Button 
              variant="default" 
              size="sm" 
              className="flex-1 gap-2"
              onClick={handleContact}
              data-testid={`button-contact-ngo-${ngo.id}`}
            >
              <Phone className="h-3 w-3" />
              Contact
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}