// import { Outlet, NavLink } from 'react-router-dom';
// import { HomeIcon, SearchIcon, CalendarIcon, CreditCardIcon, HistoryIcon, MenuIcon, XIcon } from 'lucide-react';
// import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { useAuthStore } from '@/stores/authStore';
// import {DropdownMenu,DropdownMenuContent,DropdownMenuItem,DropdownMenuTrigger,} from '@/components/ui/dropdown-menu';
// import { Avatar, AvatarFallback } from '@/components/ui/avatar';

// export default function UserLayout() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const { user, logout } = useAuthStore();

//   const navItems = [
//     { to: '/user/home', icon: HomeIcon, label: 'Home' },
//     { to: '/user/search', icon: SearchIcon, label: 'Search' },
//     { to: '/user/booking', icon: CalendarIcon, label: 'Booking' },
//     { to: '/user/payments', icon: CreditCardIcon, label: 'Payments' },
//     { to: '/user/history', icon: HistoryIcon, label: 'History' },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Top Navigation Bar */}
//       <header className="sticky top-0 z-50 bg-background border-b border-border">
//         <div className="container mx-auto px-4 lg:px-8">
//           <div className="flex items-center justify-between h-16 lg:h-20">
//             {/* Logo */}
//             <div className="flex items-center">
//               <h1 className="text-xl lg:text-2xl font-heading font-bold text-primary">
//                 ServiceHub
//               </h1>
//             </div>

//             {/* Desktop Navigation */}
//             <nav className="hidden md:flex items-center space-x-2">
//               {navItems.map((item) => (
//                 <NavLink
//                   key={item.to}
//                   to={item.to}
//                   className={({ isActive }) =>
//                     `flex items-center gap-2 px-4 py-2 rounded-lg transition-colors cursor-pointer ${
//                       isActive
//                         ? 'bg-primary text-primary-foreground'
//                         : 'text-foreground hover:bg-secondary hover:text-secondary-foreground'
//                     }`
//                   }
//                 >
//                   <item.icon className="w-5 h-5" strokeWidth={1.5} />
//                   <span className="font-normal">{item.label}</span>
//                 </NavLink>
//               ))}
//             </nav>

//             {/* User MenuIcon */}
//             <div className="flex items-center gap-4">
//               <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                   <Button
//                     variant="ghost"
//                     className="bg-transparent text-foreground hover:bg-secondary hover:text-secondary-foreground rounded-full p-2"
//                   >
//                     <Avatar>
//                       <AvatarFallback className="bg-primary text-primary-foreground">
//                         {user?.name?.charAt(0) || 'U'}
//                       </AvatarFallback>
//                     </Avatar>
//                   </Button>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent align="end" className="bg-background text-foreground">
//                   <DropdownMenuItem className="text-foreground cursor-pointer">
//                     Profile
//                   </DropdownMenuItem>
//                   <DropdownMenuItem className="text-foreground cursor-pointer">
//                     Settings
//                   </DropdownMenuItem>
//                   <DropdownMenuItem
//                     onClick={logout}
//                     className="text-destructive cursor-pointer"
//                   >
//                     Logout
//                   </DropdownMenuItem>
//                 </DropdownMenuContent>
//               </DropdownMenu>

//               {/* Mobile MenuIcon Toggle */}
//               <Button
//                 variant="ghost"
//                 className="md:hidden bg-transparent text-foreground hover:bg-secondary hover:text-secondary-foreground p-2"
//                 onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//               >
//                 {mobileMenuOpen ? (
//                   <XIcon className="w-6 h-6" strokeWidth={1.5} />
//                 ) : (
//                   <MenuIcon className="w-6 h-6" strokeWidth={1.5} />
//                 )}
//               </Button>
//             </div>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {mobileMenuOpen && (
//           <nav className="md:hidden border-t border-border bg-background">
//             <div className="container mx-auto px-4 py-4 space-y-2">
//               {navItems.map((item) => (
//                 <NavLink
//                   key={item.to}
//                   to={item.to}
//                   onClick={() => setMobileMenuOpen(false)}
//                   className={({ isActive }) =>
//                     `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${
//                       isActive
//                         ? 'bg-primary text-primary-foreground'
//                         : 'text-foreground hover:bg-secondary hover:text-secondary-foreground'
//                     }`
//                   }
//                 >
//                   <item.icon className="w-5 h-5" strokeWidth={1.5} />
//                   <span className="font-normal">{item.label}</span>
//                 </NavLink>
//               ))}
//             </div>
//           </nav>
//         )}
//       </header>

//       {/* Main Content */}
//       <main className="container mx-auto px-4 lg:px-8 py-8">
//         <Outlet />
//       </main>
//     </div>
//   );
// }


import { Outlet, NavLink } from 'react-router-dom';
import { HomeIcon, SearchIcon, CalendarIcon, CreditCardIcon, HistoryIcon, MenuIcon, XIcon, NewspaperIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/authStore';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function UserLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuthStore();

  const navItems = [
    { to: '/user/home', icon: HomeIcon, label: 'Home' },
    { to: '/user/search', icon: SearchIcon, label: 'Search' },
     { to: '/user/feed', icon: NewspaperIcon, label: 'Feed' },
    { to: '/user/booking', icon: CalendarIcon, label: 'Booking' },
    { to: '/user/payments', icon: CreditCardIcon, label: 'Payments' },
    { to: '/user/history', icon: HistoryIcon, label: 'History' },

  ];


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <h1 className="text-xl lg:text-2xl font-heading font-bold text-primary">
              ServiceHub
            </h1>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-4 py-2 rounded-lg transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground hover:bg-secondary hover:text-secondary-foreground'
                      }`
                    }
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                    <span className="font-normal">{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            {/* User Menu */}
            <div className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="p-2 rounded-full">
                    <Avatar>
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {user?.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-background text-foreground">
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuItem onClick={logout} className="text-destructive">
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                className="md:hidden p-2 rounded-full"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <XIcon className="w-6 h-6" strokeWidth={1.5} />
                ) : (
                  <MenuIcon className="w-6 h-6" strokeWidth={1.5} />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-border bg-background">
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground hover:bg-secondary hover:text-secondary-foreground'
                      }`
                    }
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                    <span className="font-normal">{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
