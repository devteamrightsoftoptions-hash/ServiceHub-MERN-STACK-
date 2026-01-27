// import { create } from 'zustand';

// export type UserRole = 'customer' | 'worker' | 'admin' | null;

// interface User {
//   id: string;
//   name: string;
//   email: string;
//   role: UserRole;
//   avatar?: string;
// }

// interface AuthState {
//   user: User | null;
//   isAuthenticated: boolean;
//   login: (email: string, password: string, role?: UserRole) => Promise<void>;
//   register: (name: string, email: string, password: string) => Promise<void>;
//   selectRole: (role: 'customer' | 'worker') => void;
//   logout: () => void;
// }

// export const useAuthStore = create<AuthState>((set) => ({
//   user: null,
//   isAuthenticated: false,
  
//   login: async (email: string, _password: string, role?: UserRole) => {
//     // Simulate API call
//     await new Promise(resolve => setTimeout(resolve, 500));
    
//     const mockUser: User = {
//       id: '1',
//       name: 'John Doe',
//       email,
//       role: role || 'customer',
//     };
    
//     set({ user: mockUser, isAuthenticated: true });
//   },
  
//   register: async (name: string, email: string, _password: string) => {
//     // Simulate API call
//     await new Promise(resolve => setTimeout(resolve, 500));
    
//     const mockUser: User = {
//       id: '1',
//       name,
//       email,
//       role: null,
//     };
    
//     set({ user: mockUser, isAuthenticated: true });
//   },
  
//   selectRole: (role: 'customer' | 'worker') => {
//     set((state) => ({
//       user: state.user ? { ...state.user, role } : null,
//     }));
//   },
  
//   logout: () => {
//     set({ user: null, isAuthenticated: false });
//   },
// }));

import { create } from "zustand";

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,

  login: async (email, _password, role) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    const mockUser = {
      id: "1",
      name: "John Doe",
      email,
      role: role || "customer",
    };

    set({ user: mockUser, isAuthenticated: true });
  },

  register: async (name, email, _password) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    const mockUser = {
      id: "1",
      name,
      email,
      role: null,
    };

    set({ user: mockUser, isAuthenticated: true });
  },

  selectRole: (role) => {
    const user = get().user;
    if (user) {
      set({ user: { ...user, role } });
    }
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },
}));
