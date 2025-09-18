import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X } from "lucide-react";

const comparisonData = [
  { feature: "AI-Powered Complaint Routing", janmitra: true, other: false },
  { feature: "Real-time Progress Tracking", janmitra: true, other: true },
  { feature: "Officer Accountability System", janmitra: true, other: false },
  { feature: "Jharkhand-Specific Focus", janmitra: true, other: false },
  { feature: "Bilingual Support (Hindi/English)", janmitra: true, other: true },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-secondary/30">
      <div className="container space-y-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">About JanMitra</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our mission is to bridge the gap between citizens and local governance in Jharkhand, creating a more transparent, efficient, and responsive administration through technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4 text-center md:text-left">
            <h3 className="font-headline text-2xl font-semibold text-foreground">Why Focus on Jharkhand?</h3>
            <p className="text-muted-foreground">
              JanMitra is tailored for the unique administrative landscape of Jharkhand. By focusing on local municipalities, we empower citizen engagement at the grassroots level, fostering a culture of accountability and direct participation in urban development. Our platform is designed to integrate seamlessly with local government workflows, making it a powerful tool for change within the state.
            </p>
          </div>
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <h3 className="font-headline text-2xl font-semibold text-foreground mb-4 text-center">JanMitra vs. Existing Apps</h3>
               <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Feature</TableHead>
                    <TableHead className="text-center text-primary font-bold">JanMitra</TableHead>
                    <TableHead className="text-center">Others</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparisonData.map((item) => (
                    <TableRow key={item.feature}>
                      <TableCell className="font-medium text-left">{item.feature}</TableCell>
                      <TableCell className="text-center">
                        {item.janmitra ? <Check className="h-5 w-5 text-green-600 mx-auto" /> : <X className="h-5 w-5 text-red-500 mx-auto" />}
                      </TableCell>
                      <TableCell className="text-center">
                        {item.other ? <Check className="h-5 w-5 text-green-600 mx-auto" /> : <X className="h-5 w-5 text-red-500 mx-auto" />}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
