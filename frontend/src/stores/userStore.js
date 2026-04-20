import { create } from "zustand";

export const useUserStore = create((set, get) => ({
    workers: [],
    selectedWorker: null,
    isLoading: false,
    error: null,

    fetchWorkers: async (filters = {}) => {
        set({ isLoading: true, error: null });
        try {
            // Remove undefined or null filters
            const cleanFilters = Object.fromEntries(
                Object.entries(filters).filter(([_, v]) => v != null)
            );
            const queryParams = new URLSearchParams(cleanFilters).toString();
            const response = await fetch(`http://localhost:5000/api/worker/all?${queryParams}`);
            const data = await response.json();

            if (data.success) {
                set({ workers: data.data, isLoading: false });
            } else {
                set({ error: data.message, isLoading: false });
            }
        } catch (error) {
            set({ error: error.message, isLoading: false });
        }
    },

    getWorkerById: async (id) => {
        set({ isLoading: true, error: null });
        try {
            // Fetch from new public endpoint
            const response = await fetch(`http://localhost:5000/api/worker/public/${id}`);
            const data = await response.json();

            if (data.success) {
                // Combine worker data and reviews
                set({
                    selectedWorker: {
                        ...data.data.worker,
                        reviews: data.data.reviews
                    },
                    isLoading: false
                });
            } else {
                set({ error: data.message || "Worker not found", isLoading: false });
            }
        } catch (error) {
            set({ error: error.message, isLoading: false });
        }
    },

    selectWorker: (worker) => set({ selectedWorker: worker }),
    clearSelectedWorker: () => set({ selectedWorker: null }),
}));
