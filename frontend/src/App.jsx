import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';

// Auth Pages
import RegisterPage from './pages/auth/RegisterPage';
import LoginPage from './pages/auth/LoginPage';
import RoleSelectionPage from './pages/auth/RoleSelectionPage';
import AdminLoginPage from './pages/auth/AdminLoginPage';

// User Pages
import UserLayout from './layouts/UserLayout';
import UserHome from './pages/user/UserHome';
import UserSearch from './pages/user/UserSearch';
import UserBooking from './pages/user/UserBooking';
import UserPayments from './pages/user/UserPayments';
import UserHistory from './pages/user/UserHistory';
 import JobFeed from './pages/user/Feed';

// Worker Pages
import WorkerLayout from './layouts/WorkerLayout';
import WorkerProfile from './pages/worker/WorkerProfile';
import WorkerRequests from './pages/worker/WorkerRequests';
import WorkerAvailability from './pages/worker/WorkerAvailability';
import WorkerStatus from './pages/worker/WorkerStatus';

// Admin Pages
import AdminLayout from './layouts/AdminLayout';
import AdminVerify from './pages/admin/AdminVerify';
import AdminUsers from './pages/admin/AdminUsers';
import AdminCategories from './pages/admin/AdminCategories';
import AdminBookings from './pages/admin/AdminBookings';
import AdminStats from './pages/admin/AdminStats';

// Protected Route Component
import ProtectedRoute from '@/components/ProtectedRoute';
import Home from './pages/user/Home';

function App() {
  const defaultRedirect = (typeof window !== 'undefined' && window.location && window.location.hostname.includes('openimg')) ? '/user/home' : '/register';

  return (
    <Router>
      <Routes>
       
        {/* Public Routes */}
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/role-selection" element={<RoleSelectionPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        
        {/* User Routes */}
        <Route path="/user" element={<ProtectedRoute allowedRoles={['customer']}><UserLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/user/home" replace />} />
          <Route path="home" element={<UserHome />} />
          <Route path="search" element={<UserSearch />} />
          <Route path="booking" element={<UserBooking />} />
          <Route path="payments" element={<UserPayments />} />
          <Route path="history" element={<UserHistory />} />
           <Route path="feed" element={<JobFeed />} />
        </Route>
        
        {/* Worker Routes */}
        <Route path="/worker" element={<ProtectedRoute allowedRoles={['worker']}><WorkerLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/worker/profile" replace />} />
          <Route path="profile" element={<WorkerProfile />} />
          <Route path="requests" element={<WorkerRequests />} />
          <Route path="availability" element={<WorkerAvailability />} />
          <Route path="status" element={<WorkerStatus />} />
        </Route>
        
        {/* Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/admin/stats" replace />} />
          <Route path="verify" element={<AdminVerify />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="stats" element={<AdminStats />} />
        </Route>
        
        
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="*" element={<Navigate to="/register" replace />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
