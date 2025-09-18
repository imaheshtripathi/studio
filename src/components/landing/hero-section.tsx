import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Search, Megaphone, BarChart3, Download } from 'lucide-react';

const HeroSection = () => {
  const appScreenshot1 = PlaceHolderImages.find(img => img.id === 'app-screenshot-1');
  const appScreenshot2 = PlaceHolderImages.find(img => img.id === 'app-screenshot-2');

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-secondary/30 text-center">
      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-primary">
            Aapki Awaaz, Sarkar Tak.
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground mx-auto">
            JanMitra empowers citizens of Jharkhand to report civic issues like potholes, garbage, and broken streetlights directly to municipal authorities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg">
              <Megaphone className="mr-2 h-5 w-5" /> Report an Issue
            </Button>
            <Button size="lg" variant="outline" className="text-lg">
              <BarChart3 className="mr-2 h-5 w-5" /> Track Progress
            </Button>
          </div>
          <div className="pt-4">
            <p className="font-semibold mb-2">Check your complaint status:</p>
            <div className="flex w-full max-w-md items-center space-x-2 mx-auto">
              <Input type="text" placeholder="Enter Complaint ID" className="h-12 text-base" />
              <Button type="submit" size="lg">
                <Search className="mr-2 h-5 w-5" /> Search
              </Button>
            </div>
          </div>
        </div>
        <div className="relative h-[500px] lg:h-[600px] flex justify-center items-center">
          {appScreenshot1 && (
            <div className="relative z-10 w-60 h-[520px] bg-gray-800 rounded-[2.5rem] border-[14px] border-gray-800 shadow-2xl -rotate-12 transform-gpu transition-transform hover:scale-105">
              <div className="w-full h-full rounded-[1.5rem] overflow-hidden">
                <Image
                  src={appScreenshot1.imageUrl}
                  alt={appScreenshot1.description}
                  data-ai-hint={appScreenshot1.imageHint}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          )}
          {appScreenshot2 && (
            <div className="absolute z-0 w-60 h-[520px] bg-gray-800 rounded-[2.5rem] border-[14px] border-gray-800 shadow-xl rotate-6 transform-gpu transition-transform hover:scale-105">
              <div className="w-full h-full rounded-[1.5rem] overflow-hidden">
                <Image
                  src={appScreenshot2.imageUrl}
                  alt={appScreenshot2.description}
                  data-ai-hint={appScreenshot2.imageHint}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
