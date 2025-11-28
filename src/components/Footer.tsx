import { Plane } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-muted py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center gap-6">
          <div className="flex items-center gap-2">
            <Plane className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">WonderTours & Travels</span>
          </div>
          <p className="text-muted-foreground max-w-md">
            Making your travel dreams come true, one destination at a time.
          </p>
          <div className="pt-6 border-t border-border w-full">
            <p className="text-muted-foreground text-sm">
              © 2024 WonderTours & Travels. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
