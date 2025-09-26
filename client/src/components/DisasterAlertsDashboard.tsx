import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import DisasterAlert, { type DisasterAlertData } from './DisasterAlert';

// Mock data - todo: remove mock functionality
const mockAlerts: DisasterAlertData[] = [
  {
    id: '1',
    title: 'Flood Warning in Kolkata',
    description: 'Heavy rainfall expected to cause flooding in low-lying areas. Citizens advised to avoid waterlogged streets.',
    location: 'Kolkata, West Bengal',
    severity: 'high',
    timestamp: '10:30 AM',
    type: 'flood'
  },
  {
    id: '2', 
    title: 'Earthquake Alert - Delhi NCR',
    description: 'Minor tremors detected. No immediate danger but residents should remain cautious.',
    location: 'Delhi NCR',
    severity: 'medium',
    timestamp: '9:15 AM',
    type: 'earthquake'
  },
  {
    id: '3',
    title: 'Cyclone Watch - Chennai Coast',
    description: 'Weather monitoring indicates possible cyclonic activity. Fishermen advised not to venture out.',
    location: 'Chennai, Tamil Nadu',
    severity: 'medium',
    timestamp: '8:45 AM',
    type: 'cyclone'
  },
  {
    id: '4',
    title: 'Heat Wave Advisory',
    description: 'Temperatures expected to rise above 40°C. Stay hydrated and avoid outdoor activities during peak hours.',
    location: 'Rajasthan',
    severity: 'low',
    timestamp: '7:30 AM',
    type: 'heatwave'
  }
];

export default function DisasterAlertsDashboard() {
  const { t } = useTranslation();
  const [alerts, setAlerts] = useState<DisasterAlertData[]>(mockAlerts);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      refreshAlerts();
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(interval);
  }, []);

  const refreshAlerts = async () => {
    setIsRefreshing(true);
    console.log('Refreshing disaster alerts...'); //todo: remove mock functionality
    
    // Simulate API call delay
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsRefreshing(false);
      console.log('Alerts refreshed'); //todo: remove mock functionality
    }, 1000);
  };

  const handleManualRefresh = () => {
    refreshAlerts();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-semibold" data-testid="title-alerts-dashboard">
                {t('alerts.title')}
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {t('alerts.refresh')}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleManualRefresh}
              disabled={isRefreshing}
              className="gap-2"
              data-testid="button-refresh-alerts"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-xs text-muted-foreground mb-4">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </div>
          <div className="space-y-4">
            {alerts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>No active alerts at this time</p>
              </div>
            ) : (
              alerts.map((alert) => (
                <DisasterAlert key={alert.id} alert={alert} />
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}