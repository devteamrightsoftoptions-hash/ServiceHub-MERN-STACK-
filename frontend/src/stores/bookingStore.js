// import { create } from 'zustand';

// export interface Booking {
//   id: string;
//   workerId: string;
//   workerName: string;
//   category: string;
//   date: string;
//   time: string;
//   status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
//   price: number;
//   description?: string;
// }

// interface BookingState {
//   bookings: Booking[];
//   currentBooking: Partial<Booking> | null;
//   addBooking: (booking: Booking) => void;
//   updateBooking: (id: string, updates: Partial<Booking>) => void;
//   setCurrentBooking: (booking: Partial<Booking> | null) => void;
// }

// export const useBookingStore = create<BookingState>((set) => ({
//   bookings: [
//     {
//       id: '1',
//       workerId: 'w1',
//       workerName: 'Mike Johnson',
//       category: 'Plumber',
//       date: '2024-01-15',
//       time: '10:00 AM',
//       status: 'completed',
//       price: 150,
//       description: 'Fixed kitchen sink leak',
//     },
//     {
//       id: '2',
//       workerId: 'w2',
//       workerName: 'Sarah Williams',
//       category: 'Electrician',
//       date: '2024-01-20',
//       time: '2:00 PM',
//       status: 'confirmed',
//       price: 200,
//       description: 'Install new light fixtures',
//     },
//   ],
//   currentBooking: null,
  
//   addBooking: (booking) => set((state) => ({
//     bookings: [...state.bookings, booking],
//   })),
  
//   updateBooking: (id, updates) => set((state) => ({
//     bookings: state.bookings.map((b) => 
//       b.id === id ? { ...b, ...updates } : b
//     ),
//   })),
  
//   setCurrentBooking: (booking) => set({ currentBooking: booking }),
// }));

import { create } from "zustand";

export const useBookingStore = create((set) => ({
  bookings: [
    {
      id: "1",
      workerId: "w1",
      workerName: "Mike Johnson",
      category: "Plumber",
      date: "2024-01-15",
      time: "10:00 AM",
      status: "completed",
      price: 150,
      description: "Fixed kitchen sink leak",
    },
    {
      id: "2",
      workerId: "w2",
      workerName: "Sarah Williams",
      category: "Electrician",
      date: "2024-01-20",
      time: "2:00 PM",
      status: "confirmed",
      price: 200,
      description: "Install new light fixtures",
    },
  ],
  currentBooking: null,

  addBooking: (booking) =>
    set((state) => ({
      bookings: [...state.bookings, booking],
    })),

  updateBooking: (id, updates) =>
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === id ? { ...b, ...updates } : b
      ),
    })),

  setCurrentBooking: (booking) => set({ currentBooking: booking }),
}));
