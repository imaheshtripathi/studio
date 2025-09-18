import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, MapPin, History, Bot, LayoutDashboard, ShieldCheck, Award } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Camera,
    title: 'Report with Photo & Location',
    description: 'Easily capture and upload a photo of the issue. Your location is automatically tagged for accuracy.',
  },
  {
    icon: History,
    title: 'Real-time Progress Tracking',
    description: 'Stay updated with live notifications on the status of your complaint, from submission to resolution.',
  },
  {
    icon: Bot,
    title: 'AI Auto-Routing',
    description: 'Our intelligent system automatically assigns your complaint to the correct municipal office and officer.',
  },
  {
    icon: LayoutDashboard,
    title: 'Citizen & Government Dashboards',
    description: 'Separate, intuitive dashboards for citizens to track their issues and for officials to manage them.',
  },
  {
    icon: ShieldCheck,
    title: 'OTP + Aadhaar Verification',
    description: 'Secure and verified reporting process to ensure authenticity and prevent misuse of the platform.',
  },
  {
    icon: Award,
    title: 'Credit-Based Accountability',
    description: 'A unique system that rewards efficient officers with credits, encouraging timely issue resolution.',
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Powerful Features</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to make your voice heard and contribute to a better Jharkhand.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="shadow-sm hover:shadow-lg transition-shadow border-l-4 border-primary text-center">
              <CardHeader className="flex flex-col items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-headline text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
