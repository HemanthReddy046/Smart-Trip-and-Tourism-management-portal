import { Shield, Headphones, DollarSign, Globe } from "lucide-react";

const features = [
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Secure Booking",
    description: "Safe and secure payment methods. Your information is protected.",
  },
  {
    icon: <Headphones className="h-8 w-8" />,
    title: "24/7 Support",
    description: "Round-the-clock customer service for all your travel needs.",
  },
  {
    icon: <DollarSign className="h-8 w-8" />,
    title: "Best Prices",
    description: "Competitive pricing with no hidden charges. Best deals guaranteed.",
  },
  {
    icon: <Globe className="h-8 w-8" />,
    title: "Worldwide",
    description: "Over 1000 destinations across the globe to choose from.",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
