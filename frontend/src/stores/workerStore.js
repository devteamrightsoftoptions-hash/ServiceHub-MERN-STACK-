import { create } from "zustand";

export const useWorkerStore = create((set, get) => ({
  // Profile State
  profile: null,

  // Status State
  availabilityStatus: "Offline", // Available, Busy, Offline

  // Jobs & History State
  rating: 0,
  reviewCount: 0,
  completedJobsCount: 0,
  earnings: 0,
  jobRequests: [],
  history: [],
  reviews: [],

  // Skills
  skills: [],

  // Actions
  fetchProfile: async () => {
    try {
      const response = await fetch('http://localhost:5000/api/worker/profile', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      if (data.success) {
        set({
          profile: data.data,
          skills: data.data.skills || [],
          availabilityStatus: data.data.availabilityStatus || "Offline",
          rating: data.data.averageRating || 0,
          reviewCount: data.data.reviewCount || 0,
          completedJobsCount: data.data.completedJobs || 0,
          earnings: data.data.totalEarnings || 0,
          reviews: data.data.reviews || []
        });
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    }
  },

  updateProfile: async (updatedData) => {
    try {
      const response = await fetch('http://localhost:5000/api/worker/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(updatedData)
      });
      const data = await response.json();
      if (data.success) {
        set({ 
          profile: data.data, 
          skills: data.data.skills || [],
          earnings: data.data.totalEarnings || 0,
          completedJobsCount: data.data.completedJobs || 0
        });
        return true;
      }
      return false;
    } catch (error) {
      console.error('Failed to update profile:', error);
      return false;
    }
  },

  setAvailability: async (status) => {
    set({ availabilityStatus: status });
    try {
      await fetch('http://localhost:5000/api/worker/status', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ status })
      });
    } catch (e) {
      console.error(e);
      // Revert on failure
      // set({ availabilityStatus: get().availabilityStatus });
    }
  },

  fetchJobs: async () => {
    try {
      const response = await fetch('http://localhost:5000/api/worker/jobs', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      if (data.success) {
        const mappedJobs = data.data.map(job => ({
          id: job._id,
          customerId: job.customer?._id,
          customerName: job.customer?.username || 'Unknown Customer',
          customerEmail: job.customer?.email,
          customerPhone: job.customer?.phone,
          customerImage: job.customer?.profileImage,
          category: job.category || 'General',
          date: new Date(job.date).toLocaleDateString(),
          time: job.time,
          description: job.description,
          price: job.price || 0,
          status: job.status.toLowerCase(),
          paymentInfo: job.paymentInfo
        }));

        const completedJobs = mappedJobs.filter(job => job.status === 'completed');
        const calculatedEarnings = completedJobs.reduce((acc, job) => acc + (job.price || 0), 0);

        set((state) => ({
          jobRequests: mappedJobs,
          history: completedJobs,
          // Only update earnings if not already set or for fallback
          earnings: state.earnings || calculatedEarnings
        }));
      }
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
    }
  },

  acceptJob: async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/worker/jobs/${id}/accept`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      if (data.success) {
        set((state) => ({
          jobRequests: state.jobRequests.map((job) =>
            job.id === id ? { ...job, status: "accepted" } : job
          ),
        }));
      }
    } catch (error) {
      console.error("Error accepting job", error);
    }
  },

  rejectJob: async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/worker/jobs/${id}/reject`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      if (data.success) {
        set((state) => ({
          jobRequests: state.jobRequests.map((job) =>
            job.id === id ? { ...job, status: "rejected" } : job
          ),
        }));
      }
    } catch (error) {
      console.error("Error rejecting job", error);
    }
  },

  updateJobStatus: async (id, status) => {
    try {
      const response = await fetch(`http://localhost:5000/api/worker/jobs/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ status })
      });
      const data = await response.json();
      if (data.success) {
        set((state) => ({
          jobRequests: state.jobRequests.map((job) =>
            job.id === id ? { ...job, status: status.toLowerCase() } : job
          ),
        }));
        // If completed, refresh profile to update stats
        if (status.toLowerCase() === 'completed') {
          get().fetchProfile();
        }
      }
    } catch (error) {
      console.error("Error updating job status", error);
    }
  },

  addSkill: (skill) => {
    const currentSkills = get().skills;
    if (!currentSkills.includes(skill)) {
      const newSkills = [...currentSkills, skill];
      set({ skills: newSkills });
    }
  },

  removeSkill: (skill) => {
    const currentSkills = get().skills;
    const newSkills = currentSkills.filter(s => s !== skill);
    set({ skills: newSkills });
  },

  uploadImage: async (file) => {
    try {
      const formData = new FormData();
      formData.append('image', file);
      const response = await fetch('http://localhost:5000/api/upload/single', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: formData
      });
      const data = await response.json();
      return data.success ? data.url : null;
    } catch (error) {
      console.error('Upload failed:', error);
      return null;
    }
  },

  uploadImages: async (files) => {
    try {
      const formData = new FormData();
      for (let i = 0; i < files.length; i++) {
        formData.append('images', files[i]);
      }
      const response = await fetch('http://localhost:5000/api/upload/multiple', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: formData
      });
      const data = await response.json();
      return data.success ? data.urls : [];
    } catch (error) {
      console.error('Multi-upload failed:', error);
      return [];
    }
  }
}));
