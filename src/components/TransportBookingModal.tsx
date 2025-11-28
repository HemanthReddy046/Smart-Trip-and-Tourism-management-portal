import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { saveBooking, formatCurrency, usdToInr } from "@/lib/bookingUtils";
import { Bus, Train, Plane } from "lucide-react";

interface TransportBookingModalProps {
  open: boolean;
  onClose: () => void;
  transportType: 'bus' | 'train' | 'flight';
}

export const TransportBookingModal = ({ open, onClose, transportType }: TransportBookingModalProps) => {
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: '1',
    name: '',
    email: '',
    phone: '',
  });

  const getIcon = () => {
    switch (transportType) {
      case 'bus': return <Bus className="h-6 w-6" />;
      case 'train': return <Train className="h-6 w-6" />;
      case 'flight': return <Plane className="h-6 w-6" />;
    }
  };

  const getTitle = () => {
    switch (transportType) {
      case 'bus': return 'Bus Ticket Booking';
      case 'train': return 'Train Ticket Booking';
      case 'flight': return 'Flight Ticket Booking';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const basePrice = transportType === 'flight' ? 5000 : transportType === 'train' ? 800 : 500;
    const price = basePrice * parseInt(formData.passengers);
    
    const booking = saveBooking({
      type: transportType,
      name: `${formData.from} to ${formData.to}`,
      date: formData.date,
      price,
      details: formData,
    });

    toast.success("Booking Confirmed!", {
      description: `Your ${transportType} booking is confirmed. Booking ID: ${booking.id}`,
      duration: 5000,
    });

    onClose();
    setFormData({
      from: '',
      to: '',
      date: '',
      passengers: '1',
      name: '',
      email: '',
      phone: '',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            {getIcon()}
            {getTitle()}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>From</Label>
              <Input
                required
                placeholder={transportType === 'flight' ? "Departure city/airport" : "Departure location"}
                value={formData.from}
                onChange={(e) => setFormData({ ...formData, from: e.target.value })}
              />
            </div>
            <div>
              <Label>To</Label>
              <Input
                required
                placeholder={transportType === 'flight' ? "Destination city/airport" : "Destination location"}
                value={formData.to}
                onChange={(e) => setFormData({ ...formData, to: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Travel Date</Label>
              <Input
                required
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div>
              <Label>Passengers</Label>
              <select
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={formData.passengers}
                onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
              >
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
                <option value="4">4 Passengers</option>
                <option value="5">5+ Passengers</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Full Name</Label>
              <Input
                required
                placeholder="Your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                required
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <Label>Phone Number</Label>
            <Input
              required
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <Button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white">
            Confirm Booking
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
