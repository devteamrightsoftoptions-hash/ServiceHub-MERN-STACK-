
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, user, isInitializing } = useAuthStore();

  if (isInitializing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8">
        <div className="relative">
          <div className="w-24 h-24 border-8 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
        <div className="space-y-2 text-center">
          <h2 className="text-xl font-black font-heading uppercase tracking-widest text-slate-900">Synchronizing Session</h2>
          <p className="font-bold text-xs uppercase tracking-[0.3em] text-muted-foreground">Re-establishing secure connection with core...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
