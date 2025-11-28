import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { saveBooking, formatCurrency } from "@/lib/bookingUtils";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  destination: { name: string; price: number } | null;
}

export const BookingModal = ({ open, onClose, destination }: BookingModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    requests: '',
  });

  if (!destination) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const booking = saveBooking({
      type: 'destination',
      name: destination.name,
      date: formData.checkIn,
      price: destination.price,
      details: formData,
    });

    toast.success("Booking Confirmed!", {
      description: `Your booking for ${destination.name} is confirmed. Booking ID: ${booking.id}`,
      duration: 5000,
    });

    onClose();
    setFormData({
      name: '',
      email: '',
      phone: '',
      checkIn: '',
      checkOut: '',
      guests: '2',
      requests: '',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Book {destination.name}</DialogTitle>
          <p className="text-muted-foreground">Starting from {formatCurrency(destination.price)}</p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Full Name</Label>
            <Input
              required
              placeholder="Your full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Check-in Date</Label>
              <Input
                required
                type="date"
                value={formData.checkIn}
                onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
              />
            </div>
            <div>
              <Label>Check-out Date</Label>
              <Input
                required
                type="date"
                value={formData.checkOut}
                onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
              />
            </div>
          </div>

          <div>
            <Label>Number of Guests</Label>
            <select
              required
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={formData.guests}
              onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5+">5+ Guests</option>
            </select>
          </div>

          <div>
            <Label>Special Requests</Label>
            <textarea
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              placeholder="Any special requirements?"
              value={formData.requests}
              onChange={(e) => setFormData({ ...formData, requests: e.target.value })}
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
