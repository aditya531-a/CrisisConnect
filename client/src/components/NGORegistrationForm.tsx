import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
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
  FormDescription,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, Building, Phone, Mail, MapPin, Users } from 'lucide-react';

const services = [
  'Food Distribution',
  'Shelter & Housing',
  'Medical Aid',
  'Rescue Operations',
  'Mental Health Support',
  'Education & Training',
  'Rehabilitation',
  'Relief Coordination',
  'Emergency Response',
  'Community Development'
];

const states = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir', 'Ladakh'
];

const ngoRegistrationSchema = z.object({
  ngoName: z.string().min(3, 'NGO name must be at least 3 characters'),
  registrationNumber: z.string().min(5, 'Please provide valid registration number'),
  contactPerson: z.string().min(2, 'Contact person name is required'),
  designation: z.string().min(2, 'Designation is required'),
  phone: z.string().min(10, 'Please provide valid phone number'),
  email: z.string().email('Please provide valid email address'),
  website: z.string().url().optional().or(z.literal('')),
  address: z.string().min(10, 'Please provide complete address'),
  operationalAreas: z.array(z.string()).min(1, 'Select at least one operational area'),
  servicesOffered: z.array(z.string()).min(1, 'Select at least one service'),
  description: z.string().min(50, 'Description must be at least 50 characters'),
  established: z.string().min(4, 'Please provide establishment year'),
  volunteers: z.string().optional(),
  emergencyResponse: z.boolean().default(false),
  terms: z.boolean().refine(val => val === true, 'You must accept the terms and conditions'),
});

type NGORegistrationForm = z.infer<typeof ngoRegistrationSchema>;

export default function NGORegistrationForm() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<NGORegistrationForm>({
    resolver: zodResolver(ngoRegistrationSchema),
    defaultValues: {
      ngoName: '',
      registrationNumber: '',
      contactPerson: '',
      designation: '',
      phone: '',
      email: '',
      website: '',
      address: '',
      operationalAreas: [],
      servicesOffered: [],
      description: '',
      established: '',
      volunteers: '',
      emergencyResponse: false,
      terms: false,
    },
  });

  const onSubmit = async (data: NGORegistrationForm) => {
    setIsSubmitting(true);
    console.log('Submitting NGO registration:', data); //todo: remove mock functionality
    
    try {
      // Simulate API submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Registration Submitted",
        description: "Your NGO registration has been submitted for review. We'll contact you within 2-3 business days.",
        variant: "default",
      });
      
      form.reset();
      console.log('NGO registration submitted successfully'); //todo: remove mock functionality
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again later",
        variant: "destructive",
      });
      console.error('Failed to submit NGO registration:', error); //todo: remove mock functionality
    } finally {
      setIsSubmitting(false);
    }
  };

  const watchedServices = form.watch('servicesOffered');
  const watchedAreas = form.watch('operationalAreas');

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2" data-testid="title-ngo-registration">
          <UserPlus className="h-5 w-5" />
          {t('ngos.register')}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Join our network of verified NGO partners to provide disaster relief and support services
        </p>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Basic Information</h3>
              
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="ngoName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Building className="h-4 w-4" />
                        NGO Name *
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your NGO's official name"
                          data-testid="input-ngo-name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="registrationNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Registration Number *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Government registration number"
                          data-testid="input-registration-number"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="established"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Year Established *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="YYYY"
                          type="number"
                          min="1900"
                          max={new Date().getFullYear()}
                          data-testid="input-established-year"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="volunteers"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Number of Active Volunteers</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., 50"
                          type="number"
                          min="1"
                          data-testid="input-volunteers"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="website"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Website (Optional)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://www.yourngo.org"
                        data-testid="input-website"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Contact Information</h3>
              
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="contactPerson"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Contact Person *
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Full name of primary contact"
                          data-testid="input-contact-person"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="designation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Designation *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Director, Coordinator"
                          data-testid="input-designation"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        Phone Number *
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="+91 9876543210"
                          data-testid="input-phone"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Email Address *
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="contact@yourngo.org"
                          type="email"
                          data-testid="input-email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Complete Address *
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Full address including city, state, and pincode"
                        className="min-h-[80px]"
                        data-testid="textarea-address"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Services and Operations */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Services & Operations</h3>
              
              <FormField
                control={form.control}
                name="servicesOffered"
                render={() => (
                  <FormItem>
                    <FormLabel>Services Offered * (Select all that apply)</FormLabel>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                      {services.map((service) => (
                        <FormField
                          key={service}
                          control={form.control}
                          name="servicesOffered"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(service)}
                                  onCheckedChange={(checked) => {
                                    const current = field.value || [];
                                    return checked
                                      ? field.onChange([...current, service])
                                      : field.onChange(current.filter((val) => val !== service));
                                  }}
                                  data-testid={`checkbox-service-${service.toLowerCase().replace(/\s+/g, '-')}`}
                                />
                              </FormControl>
                              <FormLabel className="text-sm font-normal cursor-pointer">
                                {service}
                              </FormLabel>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                    <FormMessage />
                    {watchedServices?.length > 0 && (
                      <FormDescription>
                        Selected: {watchedServices.join(', ')}
                      </FormDescription>
                    )}
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="operationalAreas"
                render={() => (
                  <FormItem>
                    <FormLabel>Operational Areas * (Select all states/regions you serve)</FormLabel>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2 max-h-40 overflow-y-auto border rounded-md p-3">
                      {states.map((state) => (
                        <FormField
                          key={state}
                          control={form.control}
                          name="operationalAreas"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(state)}
                                  onCheckedChange={(checked) => {
                                    const current = field.value || [];
                                    return checked
                                      ? field.onChange([...current, state])
                                      : field.onChange(current.filter((val) => val !== state));
                                  }}
                                  data-testid={`checkbox-area-${state.toLowerCase().replace(/\s+/g, '-')}`}
                                />
                              </FormControl>
                              <FormLabel className="text-sm font-normal cursor-pointer">
                                {state}
                              </FormLabel>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                    <FormMessage />
                    {watchedAreas?.length > 0 && (
                      <FormDescription>
                        Selected: {watchedAreas.join(', ')}
                      </FormDescription>
                    )}
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>About Your NGO *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your NGO's mission, activities, and experience in disaster management..."
                        className="min-h-[120px]"
                        data-testid="textarea-description"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Minimum 50 characters. Include your mission, key achievements, and disaster response experience.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="emergencyResponse"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-emergency-response"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>24/7 Emergency Response Capability</FormLabel>
                      <FormDescription>
                        Check this if your organization can respond to emergencies round the clock
                      </FormDescription>
                    </div>
                  </FormItem>
                )}
              />
            </div>

            {/* Terms and Conditions */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Terms & Conditions</h3>
              
              <FormField
                control={form.control}
                name="terms"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-terms"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-sm">
                        I agree to the terms and conditions *
                      </FormLabel>
                      <FormDescription>
                        By checking this box, you confirm that all information provided is accurate and 
                        agree to our platform's terms of service and privacy policy.
                      </FormDescription>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full"
              data-testid="button-submit-registration"
            >
              {isSubmitting ? 'Submitting Registration...' : 'Submit Registration'}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              After submission, our team will review your application and contact you within 2-3 business days.
            </p>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}