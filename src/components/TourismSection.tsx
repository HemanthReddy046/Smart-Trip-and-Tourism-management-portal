import { Compass, Mountain, Camera, UtensilsCrossed } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const activities = [
  {
    name: "City Walking Tour",
    category: "Guided Tours",
    price: 1660,
    icon: <Camera className="h-6 w-6" />,
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80",
  },
  {
    name: "Mountain Trekking",
    category: "Adventure",
    price: 3320,
    icon: <Mountain className="h-6 w-6" />,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  },
  {
    name: "Cultural Experience",
    category: "Cultural",
    price: 2490,
    icon: <Compass className="h-6 w-6" />,
    image: "https://images.unsplash.com/photo-1492571350019-22de08371fd3?w=600&q=80",
  },
  {
    name: "Food Tour",
    category: "Food & Drink",
    price: 1990,
    icon: <UtensilsCrossed className="h-6 w-6" />,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
  },
];

export const TourismSection = () => {
  return (
    <section id="tourism" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Tourism & Activities</h2>
          <p className="text-muted-foreground text-lg">Book amazing tours, experiences, and cultural adventures</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity) => (
            <Card key={activity.name} className="overflow-hidden hover:shadow-lg transition-all group cursor-pointer">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={activity.image}
                  alt={activity.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                  ₹{activity.price}
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    {activity.icon}
                  </div>
                  <div>
                    <h3 className="font-bold">{activity.name}</h3>
                    <p className="text-xs text-muted-foreground">{activity.category}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
