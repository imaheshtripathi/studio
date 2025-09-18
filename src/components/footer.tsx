import Link from 'next/link';
import { Twitter, Facebook, Linkedin } from 'lucide-react';
import Logo from './logo';
import { Button } from './ui/button';

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground text-center">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <Logo className="text-foreground" />
            <p className="text-sm text-muted-foreground">Aapki Awaaz, Sarkar Tak.</p>
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} JanMitra Technologies. All rights reserved.</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="#features" className="text-muted-foreground hover:text-primary">Features</Link></li>
              <li><Link href="#community" className="text-muted-foreground hover:text-primary">Community</Link></li>
              <li><Link href="/login" className="text-muted-foreground hover:text-primary">Admin Login</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Terms & Conditions</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Ranchi, Jharkhand, India</p>
              <p>Email: contact@janmitra.gov.in</p>
              <p>Phone: +91-123-456-7890</p>
            </div>
            <div className="flex space-x-4 mt-4 justify-center md:justify-start">
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Twitter">
                  <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Facebook">
                  <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
