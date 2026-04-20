import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  HomeIcon, 
  CalendarIcon, 
  StarIcon, 
  MessageSquareIcon, 
  MenuIcon, 
  XIcon, 
  LogOutIcon,
  UserIcon,
  SearchIcon,
  SettingsIcon
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/authStore';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function UserLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const navItems = [
    { to: '/user/home', icon: HomeIcon, label: 'Dashboard' },
    { to: '/user/history', icon: CalendarIcon, label: 'My Bookings' },
    { to: '/user/reviews', icon: StarIcon, label: 'My Reviews' },
    { to: '/user/search', icon: SearchIcon, label: 'Find Pros' },
    { to: '/user/chat', icon: MessageSquareIcon, label: 'Chat' },
    { to: '/user/profile', icon: UserIcon, label: 'Profile' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden uppercase-none">
      {/* Sidebar for Desktop */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-white font-black text-xl italic">S</span>
              </div>
              <h1 className="text-2xl font-black tracking-tighter text-slate-900">
                Service<span className="text-primary">Hub</span>
              </h1>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 font-bold ${
                      isActive
                        ? 'bg-primary text-white shadow-lg shadow-primary/20'
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                    }`
                  }
                >
                  <Icon className="w-5 h-5" strokeWidth={2.5} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* User Profile Hook */}
          <div className="p-6 border-t border-slate-100">
            <div className="bg-slate-50 rounded-[2rem] p-4">
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="h-12 w-12 border-2 border-white shadow-sm overflow-hidden">
                  <AvatarImage src={user?.profileImage} className="object-cover" />
                  <AvatarFallback className="bg-primary text-white font-bold text-lg">
                    {user?.username?.charAt(0).toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-black text-slate-900 truncate">
                    {user?.username || 'User'}
                  </p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest truncate">
                    {user?.role || 'Customer'}
                  </p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 h-12 rounded-xl text-destructive hover:bg-destructive/10 hover:text-destructive font-black text-[10px] uppercase tracking-[0.2em] transition-all"
              >
                <LogOutIcon className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between px-6 h-20 bg-white border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-sm italic">S</span>
              </div>
              <span className="text-xl font-black tracking-tighter text-slate-900">ServiceHub</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(true)}
            className="rounded-xl hover:bg-slate-50"
          >
            <MenuIcon className="w-6 h-6 text-slate-600" />
          </Button>
        </header>

        {/* Global Action Bar (Optional, for Search or Notifications) */}
        <div className="hidden lg:flex items-center justify-end px-12 h-20 bg-transparent shrink-0">
          <div className="flex items-center gap-6">
            <Button variant="ghost" size="icon" onClick={() => navigate('/user/profile')} className="rounded-full text-slate-400 hover:text-primary transition-colors">
              <SettingsIcon className="w-5 h-5" />
            </Button>
            <div className="h-4 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Current Status:</span>
              <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase text-emerald-600">Verified Identity</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto custom-scrollbar relative">
          {/* Background Decor */}
          <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 -z-10 w-72 h-72 bg-blue-500/5 rounded-full blur-[100px]" />
          
          <div className="p-6 lg:p-12 max-w-[1600px] mx-auto">
            <Outlet />
          </div>
        </main>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden transition-opacity"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </div>
    </div>
  );
}

