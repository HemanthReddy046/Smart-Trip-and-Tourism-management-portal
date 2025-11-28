import { Calendar, Users, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/bookingUtils";

const packages = [
  {
    name: "European Escape",
    duration: "7 Days / 6 Nights",
    travelers: "2-4 People",
    price: 149340,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80",
    features: ["Hotels", "Transportation", "Guided Tours", "Meals"],
  },
  {
    name: "Asian Adventure",
    duration: "10 Days / 9 Nights",
    travelers: "2-6 People",
    price: 124500,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    features: ["Hotels", "Transportation", "Activities", "Breakfast"],
  },
  {
    name: "Tropical Paradise",
    duration: "5 Days / 4 Nights",
    travelers: "2 People",
    price: 91140,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    features: ["Resort Stay", "Water Sports", "Spa", "All Meals"],
  },
];

export const PackagesSection = () => {
  return (
    <section id="packages" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Tour Packages</h2>
          <p className="text-muted-foreground text-lg">Complete travel packages for unforgettable experiences</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <Card key={pkg.name} className="overflow-hidden hover:shadow-lg transition-all">
              <div className="relative h-64">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold">{pkg.rating}</span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-3">{pkg.name}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">{pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span className="text-sm">{pkg.travelers}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {pkg.features.map((feature) => (
                    <Badge key={feature} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <p className="text-sm text-muted-foreground">Starting from</p>
                    <p className="text-2xl font-bold text-primary">{formatCurrency(pkg.price)}</p>
                  </div>
                  <Button className="bg-primary hover:bg-primary-hover text-white">
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
