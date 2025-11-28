import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Calendar, MapPin } from "lucide-react";
import { getBookings, deleteBooking, formatCurrency, type Booking } from "@/lib/bookingUtils";
import { toast } from "sonner";

interface MyBookingsModalProps {
  open: boolean;
  onClose: () => void;
}

export const MyBookingsModal = ({ open, onClose }: MyBookingsModalProps) => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (open) {
      setBookings(getBookings());
    }
  }, [open]);

  const handleDelete = (id: string) => {
    deleteBooking(id);
    setBookings(getBookings());
    toast.success("Booking cancelled successfully");
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">My Bookings</DialogTitle>
        </DialogHeader>

        {bookings.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">No bookings yet</p>
            <p className="text-sm text-muted-foreground">Start exploring and book your dream destination!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <Card key={booking.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                          {booking.type}
                        </span>
                        <span className="text-xs text-muted-foreground">ID: {booking.id}</span>
                      </div>
                      <h3 className="font-bold text-lg mb-2">{booking.name}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(booking.date).toLocaleDateString()}</span>
                        </div>
                        <div className="font-bold text-primary">
                          {formatCurrency(booking.price)}
                        </div>
                      </div>
                      {booking.details && (
                        <div className="mt-3 text-sm text-muted-foreground">
                          {booking.details.from && booking.details.to && (
                            <p className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {booking.details.from} → {booking.details.to}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(booking.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
