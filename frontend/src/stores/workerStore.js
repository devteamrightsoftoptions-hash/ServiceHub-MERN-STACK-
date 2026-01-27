// import { create } from 'zustand';

// export interface JobRequest {
//   id: string;
//   customerId: string;
//   customerName: string;
//   category: string;
//   date: string;
//   time: string;
//   description: string;
//   price: number;
//   status: 'pending' | 'accepted' | 'rejected';
// }

// interface WorkerState {
//   isAvailable: boolean;
//   skills: string[];
//   jobRequests: JobRequest[];
//   earnings: number;
//   toggleAvailability: () => void;
//   addSkill: (skill: string) => void;
//   removeSkill: (skill: string) => void;
//   acceptJob: (id: string) => void;
//   rejectJob: (id: string) => void;
// }

// export const useWorkerStore = create<WorkerState>((set) => ({
//   isAvailable: true,
//   skills: ['Plumbing', 'Electrical'],
//   earnings: 2450,
//   jobRequests: [
//     {
//       id: 'j1',
//       customerId: 'c1',
//       customerName: 'Alice Brown',
//       category: 'Plumbing',
//       date: '2024-01-25',
//       time: '11:00 AM',
//       description: 'Bathroom sink installation',
//       price: 180,
//       status: 'pending',
//     },
//     {
//       id: 'j2',
//       customerId: 'c2',
//       customerName: 'Bob Smith',
//       category: 'Electrical',
//       date: '2024-01-26',
//       time: '3:00 PM',
//       description: 'Outlet repair in living room',
//       price: 120,
//       status: 'pending',
//     },
//   ],
  
//   toggleAvailability: () => set((state) => ({
//     isAvailable: !state.isAvailable,
//   })),
  
//   addSkill: (skill) => set((state) => ({
//     skills: [...state.skills, skill],
//   })),
  
//   removeSkill: (skill) => set((state) => ({
//     skills: state.skills.filter((s) => s !== skill),
//   })),
  
//   acceptJob: (id) => set((state) => ({
//     jobRequests: state.jobRequests.map((job) =>
//       job.id === id ? { ...job, status: 'accepted' as const } : job
//     ),
//   })),
  
//   rejectJob: (id) => set((state) => ({
//     jobRequests: state.jobRequests.map((job) =>
//       job.id === id ? { ...job, status: 'rejected' as const } : job
//     ),
//   })),
// }));

import { create } from "zustand";

export const useWorkerStore = create((set) => ({
  isAvailable: true,
  skills: ["Plumbing", "Electrical"],
  earnings: 2450,
  jobRequests: [
    {
      id: "j1",
      customerId: "c1",
      customerName: "Alice Brown",
      category: "Plumbing",
      date: "2024-01-25",
      time: "11:00 AM",
      description: "Bathroom sink installation",
      price: 180,
      status: "pending",
    },
    {
      id: "j2",
      customerId: "c2",
      customerName: "Bob Smith",
      category: "Electrical",
      date: "2024-01-26",
      time: "3:00 PM",
      description: "Outlet repair in living room",
      price: 120,
      status: "pending",
    },
  ],

  toggleAvailability: () =>
    set((state) => ({
      isAvailable: !state.isAvailable,
    })),

  addSkill: (skill) =>
    set((state) => ({
      skills: [...state.skills, skill],
    })),

  removeSkill: (skill) =>
    set((state) => ({
      skills: state.skills.filter((s) => s !== skill),
    })),

  acceptJob: (id) =>
    set((state) => ({
      jobRequests: state.jobRequests.map((job) =>
        job.id === id ? { ...job, status: "accepted" } : job
      ),
    })),

  rejectJob: (id) =>
    set((state) => ({
      jobRequests: state.jobRequests.map((job) =>
        job.id === id ? { ...job, status: "rejected" } : job
      ),
    })),
}));
