import { useState } from "react";
import { Plane, Calendar, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  onShowBookings: () => void;
}

export const Navbar = ({ onShowBookings }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <Plane className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">WonderTours & Travels</span>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection('home')} className="text-foreground hover:text-primary transition-colors">Home</button>
            <button onClick={() => scrollToSection('destinations')} className="text-foreground hover:text-primary transition-colors">Destinations</button>
            <button onClick={() => scrollToSection('transportation')} className="text-foreground hover:text-primary transition-colors">Transportation</button>
            <button onClick={() => scrollToSection('tourism')} className="text-foreground hover:text-primary transition-colors">Tourism</button>
            <button onClick={() => scrollToSection('packages')} className="text-foreground hover:text-primary transition-colors">Packages</button>
            <button onClick={() => scrollToSection('gallery')} className="text-foreground hover:text-primary transition-colors">Gallery</button>
            <button onClick={() => scrollToSection('contact')} className="text-foreground hover:text-primary transition-colors">Contact</button>
            <Button onClick={onShowBookings} variant="outline" size="sm" className="gap-2">
              <Calendar className="h-4 w-4" />
              My Bookings
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-border">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors">Home</button>
            <button onClick={() => scrollToSection('destinations')} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors">Destinations</button>
            <button onClick={() => scrollToSection('transportation')} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors">Transportation</button>
            <button onClick={() => scrollToSection('tourism')} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors">Tourism</button>
            <button onClick={() => scrollToSection('packages')} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors">Packages</button>
            <button onClick={() => scrollToSection('gallery')} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors">Gallery</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors">Contact</button>
            <Button onClick={onShowBookings} variant="outline" size="sm" className="w-full gap-2">
              <Calendar className="h-4 w-4" />
              My Bookings
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};
