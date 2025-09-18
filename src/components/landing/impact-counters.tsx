import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, FileText, CheckCircle2 } from 'lucide-react';

const counters = [
  {
    icon: FileText,
    value: '1,25,000+',
    label: 'Reports Submitted',
  },
  {
    icon: CheckCircle2,
    value: '95,000+',
    label: 'Issues Resolved',
  },
  {
    icon: Users,
    value: '50,000+',
    label: 'Active Users',
  },
];

const ImpactCounters = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {counters.map((counter, index) => (
            <Card key={index} className="text-center shadow-md hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <counter.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-4xl font-bold text-primary">
                  {counter.value}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground font-medium">{counter.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactCounters;
