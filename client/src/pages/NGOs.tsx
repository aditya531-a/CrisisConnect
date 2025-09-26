import NGODirectory from '@/components/NGODirectory';

export default function NGOs() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">NGO Partners</h1>
        <p className="text-muted-foreground mt-1">
          Connect with verified NGO partners for disaster relief and support services
        </p>
      </div>
      
      <NGODirectory />
    </div>
  );
}