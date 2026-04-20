import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
  Shield,
  Users,
  FolderTree,
  Calendar,
  BarChart3,
  Menu,
  X,
  LogOut,
  Bell,
  Search,
  Settings,
  LayoutDashboard
} from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/authStore';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const location = useLocation();

  const navItems = useMemo(() => [
    { name: 'dashboard', to: '/admin/dashboard', icon: LayoutDashboard, label: 'Control Center' },
    { name: 'users', to: '/admin/users', icon: Users, label: 'Identity Hub' },
    { name: 'categories', to: '/admin/categories', icon: FolderTree, label: 'Taxonomy Engine' },
    { name: 'bookings', to: '/admin/bookings', icon: Calendar, label: 'Transactional Ledger' },
    { name: 'verify', to: '/admin/verify', icon: Shield, label: 'Verification Center' },
  ], []);

  // Close sidebar on navigation for mobile
  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex bg-gray-50/50">
      {/* Sidebar - Desktop */}
      <aside className={`hidden lg:flex lg:flex-col fixed top-0 left-0 h-full bg-slate-950 text-white z-40 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] shadow-2xl ${sidebarOpen ? 'w-64' : 'w-24'}`}>
        <div className="h-20 flex items-center justify-center border-b border-white/5 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 transform group-hover:rotate-12 transition-transform duration-500">
              <Shield className="w-6 h-6 text-white" />
            </div>
            {sidebarOpen && (
              <div className="font-heading font-black text-xl tracking-tighter animate-in fade-in slide-in-from-left-4 duration-500">
                SERVICE<span className="text-primary">HUB</span>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-6">
          <div className="space-y-1">
            <p className={`text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-4 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`}>Main Control</p>
            {navItems.map((item) => {
              const isCurrentlyActive = location.pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 ${isActive
                      ? 'bg-primary text-white shadow-xl shadow-primary/30 active-nav-glow'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {/* We pass isActive from NavLink to children. To be safe, we also use our pre-calculated isCurrentlyActive for icon props */}
                  {({ isActive }) => (
                    <>
                      <item.icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" strokeWidth={isActive ? 2.5 : 2} />
                      {sidebarOpen && (
                        <span className="font-semibold tracking-tight text-sm translate-x-0 transition-transform duration-300">
                          {item.label}
                        </span>
                      )}
                      {!sidebarOpen && (
                        <div className="absolute left-full ml-4 px-2 py-1 bg-slate-900 border border-white/10 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity -translate-x-2 group-hover:translate-x-0 whitespace-nowrap z-50 shadow-xl">
                          {item.label}
                        </div>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-white/5 space-y-4">
          {sidebarOpen && (
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 mb-4 animate-in fade-in duration-500">
              <p className="text-[10px] text-white/40 font-bold uppercase mb-2">Storage Usage</p>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[65%] bg-gradient-to-r from-primary to-blue-400" />
              </div>
              <div className="flex justify-between mt-2 text-[10px] text-white/30 font-bold">
                <span>65% Used</span>
                <span>1.2TB / 2TB</span>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center h-12 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 text-white/60 hover:text-white transition-all duration-300"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`flex-1 flex flex-col transition-all duration-500 ease-in-out ${sidebarOpen ? 'lg:pl-64' : 'lg:pl-24'}`}>
        {/* Top Header Bar */}
        <header className="h-20 border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-30 px-6 lg:px-10">
          <div className="h-full flex items-center justify-between">
            <div className="hidden md:flex items-center gap-4 flex-1">
              <div className="relative w-64 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                <Input
                  placeholder="Search panel..."
                  className="h-10 pl-10 bg-gray-100 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-primary/50"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 lg:gap-6">
              <Button variant="ghost" size="icon" className="relative h-10 w-10 rounded-xl bg-gray-100 text-gray-600 hover:text-primary transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white shadow-[0_0_0_2px_rgba(239,68,68,0.2)] animate-pulse" />
              </Button>

              <div className="h-8 w-[1px] bg-gray-200 mx-2 hidden sm:block" />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-12 gap-3 px-2 rounded-2xl hover:bg-gray-100 transition-all border border-transparent hover:border-gray-200 group">
                    <Avatar className="h-8 w-8 ring-2 ring-primary/20 transform group-hover:scale-110 transition-transform">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username}`} />
                      <AvatarFallback className="bg-primary text-white font-bold">{user?.username?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="text-left hidden sm:block">
                      <p className="text-xs font-black text-gray-900 leading-none mb-0.5">{user?.username}</p>
                      <p className="text-[10px] font-bold text-primary/80 uppercase tracking-wider leading-none">Super Admin</p>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 p-2 rounded-2xl shadow-2xl border-gray-200 animate-in zoom-in-95 duration-200">
                  <DropdownMenuLabel className="px-3 py-2 text-xs font-bold text-gray-400 uppercase tracking-widest">Account Details</DropdownMenuLabel>
                  <DropdownMenuItem className="rounded-xl px-3 py-2 text-sm font-semibold gap-3 focus:bg-primary/10 focus:text-primary cursor-pointer mt-1">
                    <Settings className="w-4 h-4" />
                    Platform Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="my-1" />
                  <DropdownMenuItem onClick={logout} className="rounded-xl px-3 py-2 text-sm font-semibold gap-3 focus:bg-destructive/10 focus:text-destructive text-destructive cursor-pointer">
                    <LogOut className="w-4 h-4" />
                    Log Out Session
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page Container */}
        <section className="p-6 lg:p-10 max-w-[1600px] mx-auto w-full">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
