import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Clock, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

export type AlertSeverity = 'high' | 'medium' | 'low';

export interface DisasterAlertData {
  id: string;
  title: string;
  description: string;
  location: string;
  severity: AlertSeverity;
  timestamp: string;
  type: string;
}

interface DisasterAlertProps {
  alert: DisasterAlertData;
}

const severityConfig = {
  high: {
    color: 'bg-destructive text-destructive-foreground',
    icon: AlertTriangle,
    label: 'High Risk'
  },
  medium: {
    color: 'bg-orange-500 text-white',
    icon: AlertTriangle,
    label: 'Medium Risk'
  },
  low: {
    color: 'bg-green-600 text-white',
    icon: AlertTriangle,
    label: 'Low Risk'
  }
};

export default function DisasterAlert({ alert }: DisasterAlertProps) {
  const config = severityConfig[alert.severity];
  const Icon = config.icon;

  return (
    <Card 
      className={cn(
        "border-l-4 hover-elevate cursor-pointer transition-all duration-200",
        alert.severity === 'high' && "border-l-destructive",
        alert.severity === 'medium' && "border-l-orange-500",
        alert.severity === 'low' && "border-l-green-600"
      )}
      data-testid={`alert-card-${alert.id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <Icon className="h-5 w-5 mt-0.5 text-muted-foreground" />
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-foreground" data-testid={`text-alert-title-${alert.id}`}>
                  {alert.title}
                </h3>
                <Badge 
                  className={cn(config.color)}
                  data-testid={`badge-severity-${alert.severity}`}
                >
                  {config.label}
                </Badge>
              </div>
              
              <p className="text-sm text-muted-foreground" data-testid={`text-alert-description-${alert.id}`}>
                {alert.description}
              </p>
              
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  <span data-testid={`text-alert-location-${alert.id}`}>{alert.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span data-testid={`text-alert-time-${alert.id}`}>{alert.timestamp}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}