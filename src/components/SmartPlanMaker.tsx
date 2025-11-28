import { useState } from "react";
import { Sparkles, CheckCircle2, MapPin, Calendar, Heart } from "lucide-react";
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
  const [preferences, setPreferences] = useState<string[]>([]);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleGeneratePlan = () => {
    if (!destination || !startDate || !endDate) {
      toast.error("Please fill in all fields");
      return;
    }
    
    setShowConfirmation(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setShowConfirmation(false);
      setDestination('');
      setStartDate('');
      setEndDate('');
      setPreferences([]);
    }, 300);
  };

  const togglePreference = (pref: string) => {
    setPreferences(prev => 
      prev.includes(pref) 
        ? prev.filter(p => p !== pref)
        : [...prev, pref]
    );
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

      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="max-w-2xl">
          {!showConfirmation ? (
            <>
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
                        <input 
                          type="checkbox" 
                          className="rounded" 
                          checked={preferences.includes(pref)}
                          onChange={() => togglePreference(pref)}
                        />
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
            </>
          ) : (
            <div className="py-6">
              <div className="text-center mb-8 animate-fade-in">
                <div className="mx-auto w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-12 w-12 text-success animate-scale-in" />
                </div>
                <h2 className="text-3xl font-bold text-success mb-2">Plan Confirmed!</h2>
                <p className="text-muted-foreground">Your smart travel plan has been generated</p>
              </div>

              <div className="space-y-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-6 border border-primary/10">
                <div className="flex items-start gap-3 pb-4 border-b border-border/50">
                  <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">Destination</p>
                    <p className="text-lg font-semibold">{destination}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-4 border-b border-border/50">
                  <Calendar className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">Travel Dates</p>
                    <p className="font-semibold">
                      {new Date(startDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })} 
                      {' → '}
                      {new Date(endDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24))} days trip
                    </p>
                  </div>
                </div>

                {preferences.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Heart className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-2">Your Preferences</p>
                      <div className="flex flex-wrap gap-2">
                        {preferences.map((pref) => (
                          <span 
                            key={pref} 
                            className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full border border-primary/20"
                          >
                            {pref}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Button 
                onClick={handleClose} 
                className="w-full mt-6 bg-gradient-to-r from-primary to-secondary text-white"
                size="lg"
              >
                Done
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
