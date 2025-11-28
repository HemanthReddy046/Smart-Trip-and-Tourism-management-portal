import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const SmartPlanMaker = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleGeneratePlan = () => {
    if (!destination || !startDate || !endDate) {
      toast.error("Please fill in all fields");
      return;
    }
    
    toast.success("Smart Plan Generated!", {
      description: `We've created a personalized itinerary for ${destination}`,
    });
    setIsOpen(false);
  };

  return (
    <>
      {/* Fixed at bottom-right, above AI Assistant */}
      <div className="fixed bottom-24 right-6 z-40">
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="rounded-full shadow-lg bg-gradient-to-r from-primary to-secondary hover:shadow-glow transition-all gap-2 h-14 px-6"
        >
          <Sparkles className="h-5 w-5" />
          <span className="font-semibold">Smart Plan</span>
        </Button>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl">
              <Sparkles className="h-6 w-6 text-primary" />
              Smart Plan Maker
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div>
              <Label>Choose Destination</Label>
              <Input
                placeholder="Enter destination (e.g., Paris, Tokyo)"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Start Date</Label>
                <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div>
                <Label>End Date</Label>
                <Input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label>Travel Preferences</Label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {['Budget Friendly', 'Luxury', 'Adventure', 'Cultural', 'Relaxation'].map((pref) => (
                  <label key={pref} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">{pref}</span>
                  </label>
                ))}
              </div>
            </div>

            <Button 
              onClick={handleGeneratePlan} 
              className="w-full bg-gradient-to-r from-primary to-secondary text-white"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Smart Plan
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
