export interface Booking {
  id: string;
  type: 'destination' | 'package' | 'flight' | 'bus' | 'train' | 'tourism';
  name: string;
  date: string;
  price: number;
  details: Record<string, any>;
  timestamp: number;
}

export const formatCurrency = (amount: number): string => {
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const usdToInr = (usd: number): number => {
  return Math.round(usd * 83);
};

export const saveBooking = (booking: Omit<Booking, 'id' | 'timestamp'>): Booking => {
  const newBooking: Booking = {
    ...booking,
    id: `BK${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    timestamp: Date.now(),
  };
  
  const bookings = getBookings();
  bookings.push(newBooking);
  localStorage.setItem('wondertours_bookings', JSON.stringify(bookings));
  
  return newBooking;
};

export const getBookings = (): Booking[] => {
  const stored = localStorage.getItem('wondertours_bookings');
  return stored ? JSON.parse(stored) : [];
};

export const deleteBooking = (id: string): void => {
  const bookings = getBookings().filter(b => b.id !== id);
  localStorage.setItem('wondertours_bookings', JSON.stringify(bookings));
};
