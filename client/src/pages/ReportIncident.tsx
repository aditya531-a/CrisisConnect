import IncidentReportForm from '@/components/IncidentReportForm';

export default function ReportIncident() {
  return (
    <div className="space-y-6 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">Report an Incident</h1>
          <p className="text-muted-foreground mt-2">
            Help us coordinate emergency response by reporting incidents in your area
          </p>
        </div>
        
        <IncidentReportForm />
      </div>
    </div>
  );
}