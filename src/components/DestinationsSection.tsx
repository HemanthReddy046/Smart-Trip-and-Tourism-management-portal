import { Star } from "lucide-react";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, usdToInr } from "@/lib/bookingUtils";
import { BookingModal } from "./BookingModal";

const destinations = [
  {
    name: "Paris, France",
    region: "Europe",
    price: usdToInr(1299),
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80",
  },
  {
    name: "Tokyo, Japan",
    region: "Asia",
    price: usdToInr(1899),
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
  },
  {
    name: "Santorini, Greece",
    region: "Europe",
    price: usdToInr(1599),
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1498307833015-e7b400441eb8?w=800&q=80",
  },
  {
    name: "Bali, Indonesia",
    region: "Asia",
    price: usdToInr(899),
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80",
  },
  {
    name: "Dubai, UAE",
    region: "Middle East",
    price: usdToInr(1199),
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
  },
  {
    name: "Maldives",
    region: "Indian Ocean",
    price: usdToInr(2199),
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
  },
];

export const DestinationsSection = () => {
  const [selectedDestination, setSelectedDestination] = useState<typeof destinations[0] | null>(null);

  return (
    <>
      <section id="destinations" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Popular Destinations</h2>
            <p className="text-muted-foreground text-lg">Explore the world's most beautiful places</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <Card key={dest.name} className="overflow-hidden hover:shadow-lg transition-all group cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Button variant="secondary" size="sm">View Details</Button>
                    <Button size="sm" onClick={() => setSelectedDestination(dest)}>Book Now</Button>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="text-xl font-bold mb-1">{dest.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{dest.region}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">From {formatCurrency(dest.price)}</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{dest.rating}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <BookingModal
        open={!!selectedDestination}
        onClose={() => setSelectedDestination(null)}
        destination={selectedDestination}
      />
    </>
  );
};
