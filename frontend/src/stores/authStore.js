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
  token: null,
  isInitializing: true,

  login: async (email, password, role) => {
    try {
      const endpoint = role === 'admin'
        ? 'http://localhost:5000/api/data/admin/login'
        : 'http://localhost:5000/api/data/login';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Store token and user data
      localStorage.setItem('token', data.token);

      set({
        user: data.user,
        isAuthenticated: true,
        token: data.token
      });

      return data;
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  },

  // New function to get all users (admin only)
  getAllUsers: async (token) => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/users', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch users');
      }

      return data;
    } catch (error) {
      throw new Error(error.message || 'Failed to fetch users');
    }
  },

  // New function to get all workers (admin only)
  getAllWorkersAdmin: async (token) => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/workers', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch workers');
      }

      return data;
    } catch (error) {
      throw new Error(error.message || 'Failed to fetch workers');
    }
  },

  // New function for worker registration
  registerWorker: async (username, email, password, phone, bio, skills, hourlyRate, location, category) => {
    try {
      const response = await fetch('http://localhost:5000/api/data/register/worker', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          email,
          password,
          phone,
          bio,
          skills,
          hourlyRate,
          location,
          category // Add category parameter
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Worker registration failed');
      }

      // Store token and user data
      localStorage.setItem('token', data.token);

      set({
        user: data.user,
        isAuthenticated: true,
        token: data.token
      });

      return data;
    } catch (error) {
      throw new Error(error.message || 'Worker registration failed');
    }
  },

  register: async (username, email, password, role) => {
    try {
      const response = await fetch('http://localhost:5000/api/data/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email, password, role }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // Store token and user data
      localStorage.setItem('token', data.token);

      set({
        user: data.user,
        isAuthenticated: true,
        token: data.token
      });

      return data;
    } catch (error) {
      throw new Error(error.message || 'Registration failed');
    }
  },

  selectRole: (role) => {
    const user = get().user;
    if (user) {
      set({ user: { ...user, role } });
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, isAuthenticated: false, token: null });
  },

  setUser: (userData) => {
    set({ user: userData });
  },

  // Initialize auth state from localStorage
  initializeAuth: async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      set({ isInitializing: false });
      return;
    }

    try {
      // 1. Decode locally for immediate UI response
      const payload = JSON.parse(atob(token.split('.')[1]));
      set({
        token,
        isAuthenticated: true,
        user: {
          _id: payload.userId,
          id: payload.userId,
          userId: payload.userId,
          username: payload.username,
          email: payload.email,
          role: payload.role
        }
      });

      // 2. Validate with backend in background
      const response = await fetch('http://localhost:5000/api/data/profile', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) {
        throw new Error('Session expired');
      }

      const data = await response.json();
      if (data.success) {
        set({ user: data.data, isAuthenticated: true });
      }
    } catch (error) {
      console.error('Auth initialization failed:', error);
      localStorage.removeItem('token');
      set({ user: null, isAuthenticated: false, token: null });
    } finally {
      set({ isInitializing: false });
    }
  },
}));
