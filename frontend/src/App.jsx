import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';

// Auth Pages
import RegisterPage from './pages/auth/RegisterPage';
import LoginPage from './pages/auth/LoginPage';
import RoleSelectionPage from './pages/auth/RoleSelectionPage';
import AdminLoginPage from './pages/auth/AdminLoginPage';
import WorkerRegisterPage from './pages/auth/WorkerRegisterPage';

// User Pages
import UserLayout from './layouts/UserLayout';
import UserHome from './pages/user/UserHome';
import UserSearch from './pages/user/UserSearch';
import UserBooking from './pages/user/UserBooking';
import UserPayments from './pages/user/UserPayments';
import UserHistory from './pages/user/UserHistory';
import UserWorkerProfile from './pages/user/UserWorkerProfile';
import UserReviews from './pages/user/UserReviews';
import JobFeed from './pages/user/Feed';
import UserChat from './pages/user/UserChat';
import UserChatDashboard from './pages/user/UserChatDashboard';
import UserProfile from './pages/user/UserProfile';

// Worker Pages
import WorkerLayout from './layouts/WorkerLayout';
import WorkerProfile from './pages/worker/WorkerProfile';
import WorkerRequests from './pages/worker/WorkerRequests';
import WorkerAvailability from './pages/worker/WorkerAvailability';
import WorkerStatus from './pages/worker/WorkerStatus';
import WorkerHistory from './pages/worker/WorkerHistory';
import WorkerRatings from './pages/worker/WorkerRatings';
import WorkerChatPage from './pages/worker/WorkerChatPage';

// Admin Pages
import AdminLayout from './layouts/AdminLayout';
import AdminVerify from './pages/admin/AdminVerify';
import AdminUsers from './pages/admin/AdminUsers';
import AdminCategories from './pages/admin/AdminCategoriesPage';
import AdminBookings from './pages/admin/AdminBookings';
import AdminStats from './pages/admin/AdminStats';
import AdminWorkers from './pages/admin/AdminWorkers';

// Protected Route Component
import ProtectedRoute from '@/components/ProtectedRoute';
import Home from './pages/user/Home';
import LandingPage from './pages/LandingPage';
import WorkersPage from './pages/WorkersPage';
import TopRatedWorkersPage from './pages/TopRatedWorkersPage';
import CategoriesPage from './pages/CategoriesPage';

function App() {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  // Initialize auth state on app load
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  const defaultRedirect = (typeof window !== 'undefined' && window.location && window.location.hostname.includes('openimg')) ? '/' : '/register';

  return (
    <Router>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/workers" element={<WorkersPage />} />
        <Route path="/workers/top-rated" element={<TopRatedWorkersPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/register/worker" element={<WorkerRegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/role-selection" element={<RoleSelectionPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* User Routes */}
        <Route path="/user" element={<ProtectedRoute allowedRoles={['customer']}><UserLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/user/home" replace />} />
          <Route path="home" element={<UserHome />} />
          <Route path="search" element={<UserSearch />} />
          <Route path="worker/:id" element={<UserWorkerProfile />} />
          <Route path="booking" element={<UserBooking />} />
          <Route path="payments" element={<UserPayments />} />
          <Route path="history" element={<UserHistory />} />
          <Route path="reviews" element={<UserReviews />} />
          <Route path="feed" element={<JobFeed />} />
          <Route path="chat" element={<UserChatDashboard />} />
          <Route path="chat/:id" element={<UserChat />} />
          <Route path="profile" element={<UserProfile />} />
        </Route>

        {/* Worker Routes */}
        <Route path="/worker" element={<ProtectedRoute allowedRoles={['worker']}><WorkerLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/worker/status" replace />} />
          <Route path="profile" element={<WorkerProfile />} />
          <Route path="requests" element={<WorkerRequests />} />
          <Route path="availability" element={<WorkerAvailability />} />
          <Route path="history" element={<WorkerHistory />} />
          <Route path="ratings" element={<WorkerRatings />} />
          <Route path="status" element={<WorkerStatus />} />
          <Route path="chat" element={<WorkerChatPage />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminStats />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="verify" element={<AdminVerify />} />
          <Route path="workers" element={<AdminWorkers />} />
        </Route>

        <Route path="*" element={<LandingPage />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
