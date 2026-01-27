import { Outlet, NavLink } from 'react-router-dom';
import { ShieldIcon, UsersIcon, FolderTreeIcon, CalendarIcon, BarChart3Icon, MenuIcon, XIcon } from 'lucide-react';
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

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuthStore();

  const navItems = [
    { to: '/admin/stats', icon: BarChart3Icon, label: 'Dashboard' },
    { to: '/admin/verify', icon: ShieldIcon, label: 'Verify Workers' },
    { to: '/admin/users', icon: UsersIcon, label: 'Users' },
    { to: '/admin/categories', icon: FolderTreeIcon, label: 'Categories' },
    { to: '/admin/bookings', icon: CalendarIcon, label: 'Bookings' },
  ];

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar - Desktop */}
      <aside
        className={`hidden lg:flex lg:flex-col bg-gray-900 text-white transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'w-64' : 'w-20'}`}
      >
        <div className="p-6 border-b border-gray-800 flex flex-col items-start">
          <h1 className={`text-2xl font-heading font-bold text-tertiary transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
            ServiceHub
          </h1>
          <p className={`text-sm text-white mt-1 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
            Admin Panel
          </p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-tertiary text-white font-semibold'
                    : 'text-white hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              <item.icon className="w-5 h-5" strokeWidth={1.5} />
              <span className={`transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>
        <Button
          variant="ghost"
          className="absolute bottom-4 left-2 bg-transparent text-white p-2 hover:bg-gray-800"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? '<' : '>'}
        </Button>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50 transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="w-64 h-full bg-gray-900 text-white transform transition-transform duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-800 flex items-center justify-between">
              <div>
                <h1 className="text-xl font-heading font-bold text-tertiary">
                  ServiceHub
                </h1>
                <p className="text-sm text-white mt-1">Admin Panel</p>
              </div>
              <Button
                variant="ghost"
                className="bg-transparent text-white hover:bg-gray-800 hover:text-white p-2"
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
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-tertiary text-white font-semibold'
                        : 'text-white hover:bg-gray-800 hover:text-white'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5" strokeWidth={1.5} />
                  <span>{item.label}</span>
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
                    <AvatarFallback className="bg-tertiary text-tertiary-foreground">
                      {user?.name?.charAt(0) || 'A'}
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






// import { Outlet, NavLink } from 'react-router-dom';
// import { ShieldIcon, UsersIcon, FolderTreeIcon, CalendarIcon, BarChart3Icon, MenuIcon, XIcon } from 'lucide-react';
// import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { useAuthStore } from '@/stores/authStore';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';
// import { Avatar, AvatarFallback } from '@/components/ui/avatar';

// export default function AdminLayout() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const { user, logout } = useAuthStore();

//   const navItems = [
//     { to: '/admin/stats', icon: BarChart3Icon, label: 'Dashboard' },
//     { to: '/admin/verify', icon: ShieldIcon, label: 'Verify Workers' },
//     { to: '/admin/users', icon: UsersIcon, label: 'Users' },
//     { to: '/admin/categories', icon: FolderTreeIcon, label: 'Categories' },
//     { to: '/admin/bookings', icon: CalendarIcon, label: 'Bookings' },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       {/* Sidebar - Desktop */}
//       <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-gray-900 text-white-100">
//         <div className="p-6 border-b border-gray-800">
//           <h1 className="text-2xl font-heading font-bold text-tertiary">
//             ServiceHub
//           </h1>
//           <p className="text-sm text-gray-400 mt-1">Admin Panel</p>
//         </div>
        
//         <nav className="flex-1 p-4 space-y-2">
//           {navItems.map((item) => (
//             <NavLink
//               key={item.to}
//               to={item.to}
//               className={({ isActive }) =>
//                 `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${
//                   isActive
//                     ? 'bg-tertiary text-tertiary-foreground'
//                     : 'text-gray-300 hover:bg-gray-800 hover:text-gray-100'
//                 }`
//               }
//             >
//               <item.icon className="w-5 h-5" strokeWidth={1.5} />
//               <span className="font-normal">{item.label}</span>
//             </NavLink>
//           ))}
//         </nav>
//       </aside>

//       {/* Mobile Sidebar */}
//       {sidebarOpen && (
//         <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)}>
//           <aside className="w-64 h-full bg-gray-900 text-gray-100" onClick={(e) => e.stopPropagation()}>
//             <div className="p-6 border-b border-gray-800 flex items-center justify-between">
//               <div>
//                 <h1 className="text-xl font-heading font-bold text-tertiary">
//                   ServiceHub
//                 </h1>
//                 <p className="text-sm text-gray-400 mt-1">Admin Panel</p>
//               </div>
//               <Button
//                 variant="ghost"
//                 className="bg-transparent text-gray-300 hover:bg-gray-800 hover:text-gray-100 p-2"
//                 onClick={() => setSidebarOpen(false)}
//               >
//                 <XIcon className="w-5 h-5" strokeWidth={1.5} />
//               </Button>
//             </div>
            
//             <nav className="p-4 space-y-2">
//               {navItems.map((item) => (
//                 <NavLink
//                   key={item.to}
//                   to={item.to}
//                   onClick={() => setSidebarOpen(false)}
//                   className={({ isActive }) =>
//                     `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${
//                       isActive
//                         ? 'bg-tertiary text-tertiary-foreground'
//                         : 'text-gray-300 hover:bg-gray-800 hover:text-gray-100'
//                     }`
//                   }
//                 >
//                   <item.icon className="w-5 h-5" strokeWidth={1.5} />
//                   <span className="font-normal">{item.label}</span>
//                 </NavLink>
//               ))}
//             </nav>
//           </aside>
//         </div>
//       )}

//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col">
//         {/* Top Bar */}
//         <header className="bg-background border-b border-border">
//           <div className="px-4 lg:px-8 h-16 lg:h-20 flex items-center justify-between">
//             <Button
//               variant="ghost"
//               className="lg:hidden bg-transparent text-foreground hover:bg-secondary hover:text-secondary-foreground p-2"
//               onClick={() => setSidebarOpen(true)}
//             >
//               <MenuIcon className="w-6 h-6" strokeWidth={1.5} />
//             </Button>

//             <div className="flex-1 lg:flex-none"></div>

//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button
//                   variant="ghost"
//                   className="bg-transparent text-foreground hover:bg-secondary hover:text-secondary-foreground rounded-full p-2"
//                 >
//                   <Avatar>
//                     <AvatarFallback className="bg-tertiary text-tertiary-foreground">
//                       {user?.name?.charAt(0) || 'A'}
//                     </AvatarFallback>
//                   </Avatar>
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end" className="bg-background text-foreground">
//                 <DropdownMenuItem className="text-foreground cursor-pointer">
//                   Settings
//                 </DropdownMenuItem>
//                 <DropdownMenuItem
//                   onClick={logout}
//                   className="text-destructive cursor-pointer"
//                 >
//                   Logout
//                 </DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>
//           </div>
//         </header>

//         {/* Page Content */}
//         <main className="flex-1 px-4 lg:px-8 py-8 overflow-auto">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }
