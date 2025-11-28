import { MapPin, Calendar, Users, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export const SearchSection = () => {
  return (
    <section className="py-8 bg-background relative -mt-20 z-10">
      <div className="container mx-auto px-4">
        <Card className="p-6 shadow-lg bg-card">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                Destination
              </label>
              <Input placeholder="Where to?" className="bg-background" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Check In
              </label>
              <Input type="date" className="bg-background" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Check Out
              </label>
              <Input type="date" className="bg-background" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Travelers
              </label>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option>1 Adult</option>
                <option>2 Adults</option>
                <option>3 Adults</option>
                <option>4+ Adults</option>
              </select>
            </div>
            <div className="flex items-end">
              <Button className="w-full bg-primary hover:bg-primary-hover text-white">
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
