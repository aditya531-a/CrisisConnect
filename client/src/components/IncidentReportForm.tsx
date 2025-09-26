import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { AlertTriangle, MapPin, FileText } from 'lucide-react';

const disasterTypes = [
  'flood',
  'earthquake',
  'fire',
  'cyclone',
  'landslide',
  'accident',
  'medical_emergency',
  'building_collapse',
  'gas_leak',
  'other'
];

const incidentSchema = z.object({
  type: z.string().min(1, 'Please select a disaster type'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  location: z.string().min(5, 'Please provide a specific location'),
  contactNumber: z.string().optional(),
});

type IncidentForm = z.infer<typeof incidentSchema>;

export default function IncidentReportForm() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<IncidentForm>({
    resolver: zodResolver(incidentSchema),
    defaultValues: {
      type: '',
      description: '',
      location: '',
      contactNumber: '',
    },
  });

  const onSubmit = async (data: IncidentForm) => {
    setIsSubmitting(true);
    console.log('Submitting incident report:', data); //todo: remove mock functionality
    
    // Simulate API submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Report Submitted",
        description: t('report.success'),
        variant: "default",
      });
      
      form.reset();
      console.log('Incident report submitted successfully'); //todo: remove mock functionality
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again later",
        variant: "destructive",
      });
      console.error('Failed to submit report:', error); //todo: remove mock functionality
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2" data-testid="title-incident-report">
          <AlertTriangle className="h-5 w-5" />
          {t('report.title')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    {t('report.type')}
                  </FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-disaster-type">
                        <SelectValue placeholder="Select disaster type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {disasterTypes.map((type) => (
                        <SelectItem key={type} value={type} data-testid={`option-disaster-${type}`}>
                          {type.charAt(0).toUpperCase() + type.slice(1).replace('_', ' ')}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('report.description')}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Please provide detailed information about the incident..."
                      className="min-h-[100px]"
                      data-testid="textarea-description"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {t('report.location')}
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Street address, landmarks, or coordinates"
                      data-testid="input-location"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="contactNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contact Number (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="+91 9876543210"
                      data-testid="input-contact"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full"
              data-testid="button-submit-report"
            >
              {isSubmitting ? 'Submitting...' : t('report.submit')}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}