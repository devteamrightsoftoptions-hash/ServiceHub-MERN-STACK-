// import { Navigate } from 'react-router-dom';
// import { useAuthStore, UserRole } from '@/stores/authStore';

// interface ProtectedRouteProps {
//   children: React.ReactNode;
//   allowedRoles: UserRole[];
// }

// export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
//   const { isAuthenticated, user } = useAuthStore();
  
//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }
  
//   if (user?.role && !allowedRoles.includes(user.role)) {
//     return <Navigate to="/login" replace />;
//   }
  
//   return <>{children}</>;
// }

import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
