import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, MapPin, Send, Network, History, CheckCircle2 } from "lucide-react";

const steps = [
  { icon: Camera, title: "Click Photo", description: "Snap a picture of the civic issue." },
  { icon: MapPin, title: "Auto Location Tag", description: "Your location is automatically detected and added." },
  { icon: Send, title: "Submit Complaint", description: "Add a brief description and submit your report." },
  { icon: Network, title: "AI Routes to Office", description: "Our AI directs the complaint to the relevant department." },
  { icon: History, title: "Get Progress Updates", description: "Track the status of your complaint in real-time." },
  { icon: CheckCircle2, title: "Issue Resolved", description: "Get notified once the issue is resolved by the authorities." },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-secondary/30">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">How It Works</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A simple and transparent process to get your issues addressed.
          </p>
        </div>
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 flex items-center justify-center h-20 w-20 rounded-full bg-primary text-primary-foreground shadow-lg">
                  <step.icon className="h-10 w-10" />
                </div>
                 <div className="lg:hidden h-8 w-0.5 bg-border my-2"></div>
                <h3 className="mt-4 font-headline text-lg font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
