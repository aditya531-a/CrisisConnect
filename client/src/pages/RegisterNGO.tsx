import NGORegistrationForm from '@/components/NGORegistrationForm';

export default function RegisterNGO() {
  return (
    <div className="space-y-6 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">Register Your NGO</h1>
          <p className="text-muted-foreground mt-2">
            Join our network of verified NGO partners to provide disaster relief and support services
          </p>
        </div>
        
        <NGORegistrationForm />
      </div>
    </div>
  );
}