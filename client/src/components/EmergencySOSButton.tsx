import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Phone, MapPin, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface EmergencyResponse {
  hospital: string;
  phone: string;
  distance: string;
  eta: number;
  ambulanceId: string;
}

// Mock emergency response data - todo: remove mock functionality
const mockEmergencyResponse: EmergencyResponse = {
  hospital: 'Apollo Hospital',
  phone: '+91 33 2320 3040',
  distance: '2.3 km',
  eta: 5,
  ambulanceId: 'AMB-001'
};

interface EmergencySOSButtonProps {
  className?: string;
  variant?: 'floating' | 'inline';
}

export default function EmergencySOSButton({ 
  className, 
  variant = 'floating' 
}: EmergencySOSButtonProps) {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [emergencyResponse, setEmergencyResponse] = useState<EmergencyResponse | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleEmergencyCall = async () => {
    setIsProcessing(true);
    console.log('Emergency SOS activated'); //todo: remove mock functionality
    
    try {
      // Simulate emergency response system
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setEmergencyResponse(mockEmergencyResponse);
      setShowSuccess(true);
      
      toast({
        title: "Emergency Request Sent",
        description: t('sos.message', { 
          hospital: mockEmergencyResponse.hospital, 
          eta: mockEmergencyResponse.eta 
        }),
        variant: "default",
      });
      
      console.log('Emergency response:', mockEmergencyResponse); //todo: remove mock functionality
    } catch (error) {
      toast({
        title: "Emergency Request Failed",
        description: "Please try again or call emergency services directly",
        variant: "destructive",
      });
      console.error('Emergency request failed:', error); //todo: remove mock functionality
    } finally {
      setIsProcessing(false);
    }
  };

  const SOSButton = (
    <Button
      size={variant === 'floating' ? 'lg' : 'default'}
      className={cn(
        "bg-destructive hover:bg-destructive/90 text-destructive-foreground font-semibold",
        "shadow-lg border-2 border-destructive-foreground/20",
        variant === 'floating' && "h-16 w-16 rounded-full text-lg pulse-animation",
        variant === 'inline' && "px-8 py-4",
        className
      )}
      disabled={isProcessing}
      data-testid="button-emergency-sos"
    >
      {isProcessing ? (
        <div className="animate-spin h-5 w-5 border-2 border-current border-t-transparent rounded-full" />
      ) : (
        <>
          <Phone className={cn(
            variant === 'floating' ? "h-6 w-6" : "h-4 w-4 mr-2"
          )} />
          {variant === 'inline' && <span>{t('sos.button')}</span>}
        </>
      )}
    </Button>
  );

  if (variant === 'floating') {
    return (
      <>
        <div className="fixed bottom-6 right-6 z-50">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              {SOSButton}
            </AlertDialogTrigger>
            <AlertDialogContent data-testid="dialog-emergency-confirm">
              <AlertDialogHeader>
                <AlertDialogTitle className="flex items-center gap-2 text-destructive">
                  <AlertTriangle className="h-5 w-5" />
                  Emergency SOS
                </AlertDialogTitle>
                <AlertDialogDescription>
                  This will immediately contact the nearest emergency services and dispatch an ambulance to your location. 
                  Only use this for genuine medical emergencies.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel data-testid="button-cancel-emergency">Cancel</AlertDialogCancel>
                <AlertDialogAction 
                  onClick={handleEmergencyCall}
                  className="bg-destructive hover:bg-destructive/90"
                  disabled={isProcessing}
                  data-testid="button-confirm-emergency"
                >
                  {isProcessing ? 'Connecting...' : 'Send SOS'}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        {showSuccess && emergencyResponse && (
          <div className="fixed bottom-24 right-6 z-40 max-w-sm">
            <Card className="border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="space-y-2 text-sm">
                    <p className="font-semibold text-green-800 dark:text-green-200">
                      Emergency Response Activated
                    </p>
                    <div className="space-y-1 text-green-700 dark:text-green-300">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3 w-3" />
                        <span>{emergencyResponse.hospital}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3" />
                        <span>ETA: {emergencyResponse.eta} minutes</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-3 w-3" />
                        <span>{emergencyResponse.phone}</span>
                      </div>
                    </div>
                    <p className="text-xs text-green-600">
                      Ambulance ID: {emergencyResponse.ambulanceId}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <style>{`
          @keyframes pulse-sos {
            0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
            70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
          }
          .pulse-animation {
            animation: pulse-sos 2s infinite;
          }
        `}</style>
      </>
    );
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {SOSButton}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-5 w-5" />
            Emergency SOS
          </AlertDialogTitle>
          <AlertDialogDescription>
            This will immediately contact the nearest emergency services and dispatch an ambulance to your location. 
            Only use this for genuine medical emergencies.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction 
            onClick={handleEmergencyCall}
            className="bg-destructive hover:bg-destructive/90"
            disabled={isProcessing}
          >
            {isProcessing ? 'Connecting...' : 'Send SOS'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}