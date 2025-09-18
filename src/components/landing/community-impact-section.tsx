
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const testimonials = [
  {
    name: "Sunita Devi",
    location: "Ranchi",
    avatarId: "testimonial-avatar-1",
    quote: "The streetlight in our lane was broken for weeks. I reported it on JanMitra, and it was fixed in just 2 days! It's amazing to see such quick action.",
  },
  {
    name: "Rajesh Kumar",
    location: "Jamshedpur",
    avatarId: "testimonial-avatar-2",
    quote: "I used the app to report a large pothole on my daily commute. Not only was it repaired, but I could track the entire process. This app brings real transparency.",
  },
  {
    name: "Amit Singh",
    location: "Dhanbad",
    avatarId: "testimonial-avatar-3",
    quote: "Garbage disposal was a major issue in our area. Through continuous reporting by our community on JanMitra, we now have regular garbage collection. Thank you, JanMitra team!",
  },
];

const CommunityImpactSection = () => {
  const mapImage = PlaceHolderImages.find(img => img.id === 'interactive-map-preview');

  return (
    <section id="community" className="py-16 md:py-24 bg-secondary/30 text-center">
      <div className="container space-y-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Community Impact</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hear from citizens across Jharkhand who are making a difference with JanMitra.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => {
            const avatar = PlaceHolderImages.find(img => img.id === testimonial.avatarId);
            return (
              <Card key={testimonial.name} className="flex flex-col shadow-lg text-center">
                <CardContent className="pt-6 flex-grow">
                  <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                </CardContent>
                <CardFooter className="flex items-center gap-4 mt-4 justify-center">
                  {avatar && (
                     <Avatar>
                        <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint={avatar.imageHint} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  )}
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {mapImage && (
          <Card className="overflow-hidden shadow-xl text-center">
            <CardHeader>
              <h3 className="font-headline text-2xl font-bold text-foreground">Live Issues Map</h3>
              <p className="text-muted-foreground">An overview of reported and resolved issues across Jharkhand.</p>
            </CardHeader>
            <CardContent>
              <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                data-ai-hint={mapImage.imageHint}
                width={800}
                height={500}
                className="w-full h-auto rounded-lg"
              />
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
};

export default CommunityImpactSection;
