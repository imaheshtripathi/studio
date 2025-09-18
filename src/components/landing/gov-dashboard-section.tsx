import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart, Bot, Award, ArrowUpCircle } from "lucide-react";

const features = [
  { icon: BarChart, title: "Centralized Project Queue", description: "View all reported issues in one organized dashboard." },
  { icon: Bot, title: "AI-Powered Prioritization", description: "Leverage AI to identify and prioritize critical issues." },
  { icon: Award, title: "Credit & Accountability System", description: "Monitor officer performance and reward efficiency." },
  { icon: ArrowUpCircle, title: "Impact on Promotions", description: "Performance on JanMitra directly impacts career growth." },
];

const GovDashboardSection = () => {
  const dashboardImage = PlaceHolderImages.find(img => img.id === 'government-dashboard-preview');

  return (
    <section id="government" className="py-16 md:py-24 bg-background">
      <div className="container grid lg:grid-cols-2 gap-12 items-center text-center lg:text-left">
        <div className="space-y-6">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">For Government Officials</h2>
          <p className="text-lg text-muted-foreground">
            A modern toolkit for efficient civic administration and transparent governance.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 pt-4">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-start gap-4 text-left">
                <div className="p-2 bg-accent/10 rounded-full mt-1">
                   <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          {dashboardImage && (
            <Card className="overflow-hidden shadow-2xl transform-gpu hover:scale-105 transition-transform">
              <Image
                src={dashboardImage.imageUrl}
                alt={dashboardImage.description}
                data-ai-hint={dashboardImage.imageHint}
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </Card>
          )}
        </div>
      </div>
    </section>
  );
};

export default GovDashboardSection;
