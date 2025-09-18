
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const GetInvolvedSection = () => {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you soon.");
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="container grid lg:grid-cols-2 gap-16 items-center text-center">
        <div className="space-y-6">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Get Involved</h2>
          <p className="text-lg text-muted-foreground">
            Download the app to start making a difference in your community today, or reach out to us for partnerships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg">
                <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M16.582 8.718c0 1.359-.982 2.238-2.127 2.238-.93 0-1.554-.537-1.92-1.01L12 9.684v4.582a4.443 4.443 0 0 1-1.336 3.253 4.385 4.385 0 0 1-3.21.983c-1.359 0-2.31-.81-2.31-2.229 0-1.359.982-2.238 2.127-2.238.93 0 1.554.537 1.92 1.01l.546.262V9.75c0-2.457 1.683-3.953 4.23-3.953 1.139 0 2.136.431 2.915 1.166l-1.336 1.258c-.527-.484-1.148-.77-1.848-.77-1.424 0-2.262 1.01-2.262 2.279v.219c.78-.633 1.817-.974 2.956-.974 1.554 0 2.65 1.053 2.65 2.722zm-3.84 1.336c.422.843 1.317 1.405 2.394 1.405 1.455 0 2.27-.992 2.27-2.193 0-1.25-.834-2.193-2.32-2.193-1.08 0-1.92.518-2.344 1.317v1.664zM2.38 18.216h1.948V5.784H2.38v12.432z"/></svg>
                Web Dashboard
            </Button>
             <Button size="lg" variant="outline" className="text-lg">
                <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M7.403 2.538a.75.75 0 0 0-1.047.234l-3.001 5a.75.75 0 0 0 .653 1.103h6.002a.75.75 0 0 0 .653-1.103l-3.001-5a.75.75 0 0 0-.259-.234zm.13 1.25L9.46 7.375H5.54l1.928-3.587.065-.125zM15.42 12.56a.75.75 0 0 0-1.012.36l-2.002 4.003a.75.75 0 0 0 .676 1.076h4.004a.75.75 0 0 0 .676-1.076l-2.002-4.003a.75.75 0 0 0-.34-.36zm.134 1.25L16.94 17h-2.84l1.386-3.19.054-.125zM15.998 2.5a.75.75 0 0 0-.676 1.076l2.002 4.003a.75.75 0 0 0 .676 1.076l2.002-4.003a.75.75 0 0 0-.676-1.076L15.998 2.5z"/></svg>
                Download App
            </Button>
          </div>
        </div>
        <div>
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Contact Us</CardTitle>
              <CardDescription>Have a question or want to partner with us? Send a message.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2 text-left">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your Name" />
                  </div>
                  <div className="space-y-2 text-left">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Your Email" />
                  </div>
                </div>
                <div className="space-y-2 text-left">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Your Message" />
                </div>
                <Button type="submit" className="w-full">Send Message</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default GetInvolvedSection;
