import { Bus, Train, Plane, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TransportBookingModal } from "./TransportBookingModal";

export const TransportationSection = () => {
  const [showModal, setShowModal] = useState(false);
  const [transportType, setTransportType] = useState<'bus' | 'train' | 'flight'>('bus');

  const openBooking = (type: 'bus' | 'train' | 'flight') => {
    setTransportType(type);
    setShowModal(true);
  };

  return (
    <>
      <section id="transportation" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Book Your Transportation</h2>
            <p className="text-muted-foreground text-lg">Choose your preferred mode of travel</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-all cursor-pointer group" onClick={() => openBooking('bus')}>
              <CardContent className="p-6">
                <div className="mb-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Bus className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Bus Tickets</h3>
                <p className="text-muted-foreground mb-4">Comfortable and affordable bus travel across cities</p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">✓</span>
                    AC & Non-AC
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">✓</span>
                    Online Booking
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">✓</span>
                    Best Prices
                  </div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary-hover text-white">
                  Book Bus <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all cursor-pointer group" onClick={() => openBooking('train')}>
              <CardContent className="p-6">
                <div className="mb-4 w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <Train className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Train Tickets</h3>
                <p className="text-muted-foreground mb-4">Fast and reliable train journeys to your destination</p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">✓</span>
                    All Classes
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">✓</span>
                    Instant Confirmation
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">✓</span>
                    Easy Cancellation
                  </div>
                </div>
                <Button className="w-full bg-secondary hover:bg-secondary/90 text-white">
                  Book Train <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all cursor-pointer group" onClick={() => openBooking('flight')}>
              <CardContent className="p-6">
                <div className="mb-4 w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Plane className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Flight Tickets</h3>
                <p className="text-muted-foreground mb-4">Fly to your dream destination with the best airlines</p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">✓</span>
                    Domestic & International
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">✓</span>
                    Best Deals
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center">✓</span>
                    24/7 Support
                  </div>
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 text-white">
                  Book Flight <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <TransportBookingModal
        open={showModal}
        onClose={() => setShowModal(false)}
        transportType={transportType}
      />
    </>
  );
};
