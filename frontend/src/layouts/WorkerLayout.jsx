import { Outlet, NavLink } from 'react-router-dom';
import { UserIcon, BriefcaseIcon, CalendarIcon, ActivityIcon, MenuIcon, XIcon, CheckCircleIcon, StarIcon, MessageCircle, Megaphone } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/authStore';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function WorkerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuthStore();

  const navItems = [
    { to: '/worker/status', icon: ActivityIcon, label: 'Dashboard' },
    { to: '/worker/profile', icon: UserIcon, label: 'Profile' },
    { to: '/worker/requests', icon: BriefcaseIcon, label: 'Job Requests' },
    { to: '/worker/chat', icon: MessageCircle, label: 'Messages' },
    { to: '/worker/availability', icon: CalendarIcon, label: 'Availability' },
    { to: '/worker/history', icon: CheckCircleIcon, label: 'History & Warnings' },
    { to: '/worker/ratings', icon: StarIcon, label: 'Ratings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-background border-r border-border">
        <div className="p-6 border-b border-border">
          <h1 className="text-2xl font-heading font-bold text-primary">
            ServiceHub
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Worker Dashboard</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-secondary hover:text-secondary-foreground'
                }`
              }
            >
              <item.icon className="w-5 h-5" strokeWidth={1.5} />
              <span className="font-normal">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)}>
          <aside className="w-64 h-full bg-background" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div>
                <h1 className="text-xl font-heading font-bold text-primary">
                  ServiceHub
                </h1>
                <p className="text-sm text-muted-foreground mt-1">Worker Dashboard</p>
              </div>
              <Button
                variant="ghost"
                className="bg-transparent text-foreground hover:bg-secondary hover:text-secondary-foreground p-2"
                onClick={() => setSidebarOpen(false)}
              >
                <XIcon className="w-5 h-5" strokeWidth={1.5} />
              </Button>
            </div>

            <nav className="p-4 space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-secondary hover:text-secondary-foreground'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5" strokeWidth={1.5} />
                  <span className="font-normal">{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="bg-background border-b border-border">
          <div className="px-4 lg:px-8 h-16 lg:h-20 flex items-center justify-between">
            <Button
              variant="ghost"
              className="lg:hidden bg-transparent text-foreground hover:bg-secondary hover:text-secondary-foreground p-2"
              onClick={() => setSidebarOpen(true)}
            >
              <MenuIcon className="w-6 h-6" strokeWidth={1.5} />
            </Button>

            <div className="flex-1 lg:flex-none"></div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="bg-transparent text-foreground hover:bg-secondary hover:text-secondary-foreground rounded-full p-2"
                >
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {user?.name?.charAt(0) || 'W'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-background text-foreground">
                <DropdownMenuItem className="text-foreground cursor-pointer">
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={logout}
                  className="text-destructive cursor-pointer"
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 lg:px-8 py-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
