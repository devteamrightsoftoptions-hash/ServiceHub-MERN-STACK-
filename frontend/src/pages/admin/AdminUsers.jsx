import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SearchIcon, MoreVerticalIcon } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

/* Mock Data (replace with API later) */
const mockUsers = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: 'customer',
    status: 'active',
    joinedDate: '2024-01-10',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    role: 'worker',
    status: 'active',
    joinedDate: '2024-01-12',
  },
  {
    id: '3',
    name: 'Carol White',
    email: 'carol@example.com',
    role: 'customer',
    status: 'active',
    joinedDate: '2024-01-15',
  },
];

export default function AdminUsers() {
  const [users] = useState(mockUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // all | worker | customer

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* Stats */
  const totalUsers = users.length;
  const totalWorkers = users.filter((u) => u.role === 'worker').length;
  const totalCustomers = users.filter((u) => u.role === 'customer').length;

  /* Search + Role Filter */
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRole =
      activeFilter === 'all' || user.role === activeFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">User Management</h1>
        <p className="text-muted-foreground">
          Manage customers and workers on the platform
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card
          onClick={() => setActiveFilter('all')}
          className={`cursor-pointer ${
            activeFilter === 'all' && 'ring-2 ring-primary'
          }`}
        >
          <CardHeader>
            <CardTitle>Total Users</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">
            {totalUsers}
          </CardContent>
        </Card>

        <Card
          onClick={() => setActiveFilter('worker')}
          className={`cursor-pointer ${
            activeFilter === 'worker' && 'ring-2 ring-tertiary'
          }`}
        >
          <CardHeader>
            <CardTitle>Total Workers</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold text-tertiary">
            {totalWorkers}
          </CardContent>
        </Card>

        <Card
          onClick={() => setActiveFilter('customer')}
          className={`cursor-pointer ${
            activeFilter === 'customer' && 'ring-2 ring-primary'
          }`}
        >
          <CardHeader>
            <CardTitle>Total Customers</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold text-primary">
            {totalCustomers}
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle className="capitalize">
            {activeFilter === 'all'
              ? 'All Users'
              : activeFilter === 'worker'
              ? 'Workers'
              : 'Customers'}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Email</th>
                  <th className="text-left py-3 px-4">Role</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Joined</th>
                  <th className="text-right py-3 px-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-6 text-muted-foreground"
                    >
                      No users found
                    </td>
                  </tr>
                )}

                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b last:border-0">
                    <td className="py-3 px-4">{user.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {user.email}
                    </td>

                    <td className="py-3 px-4">
                      <Badge
                        className={
                          user.role === 'worker'
                            ? 'bg-tertiary text-tertiary-foreground'
                            : 'bg-primary text-primary-foreground'
                        }
                      >
                        {user.role}
                      </Badge>
                    </td>

                    <td className="py-3 px-4">
                      <Badge
                        className={
                          user.status === 'active'
                            ? 'bg-success text-success-foreground'
                            : 'bg-destructive text-destructive-foreground'
                        }
                      >
                        {user.status}
                      </Badge>
                    </td>

                    <td className="py-3 px-4 text-muted-foreground">
                      {user.joinedDate}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVerticalIcon className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Edit User</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Suspend User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { SearchIcon, MoreVerticalIcon } from 'lucide-react';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';

// /* Mock Data (replace with API later) */
// const mockUsers = [
//   {
//     id: '1',
//     name: 'Alice Johnson',
//     email: 'alice@example.com',
//     role: 'customer',
//     status: 'active',
//     joinedDate: '2024-01-10',
//   },
//   {
//     id: '2',
//     name: 'Bob Smith',
//     email: 'bob@example.com',
//     role: 'worker',
//     status: 'active',
//     joinedDate: '2024-01-12',
//   },
//   {
//     id: '3',
//     name: 'Carol White',
//     email: 'carol@example.com',
//     role: 'customer',
//     status: 'active',
//     joinedDate: '2024-01-15',
//   },
// ];

// export default function AdminUsers() {
//   const [users] = useState(mockUsers);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [activeFilter, setActiveFilter] = useState('all'); // all | worker | customer

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   /* Stats */
//   const totalUsers = users.length;
//   const totalWorkers = users.filter((u) => u.role === 'worker').length;
//   const totalCustomers = users.filter((u) => u.role === 'customer').length;

//   /* Filter Logic */
//   const filteredUsers = users.filter((user) => {
//     const matchesSearch =
//       user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       user.email.toLowerCase().includes(searchQuery.toLowerCase());

//     const matchesRole =
//       activeFilter === 'all' || user.role === activeFilter;

//     return matchesSearch && matchesRole;
//   });

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-3xl font-bold mb-2">User Management</h1>
//         <p className="text-muted-foreground">
//           Manage customers and workers on the platform
//         </p>
//       </div>

//       {/* Stats Cards (Clickable) */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <Card
//           onClick={() => setActiveFilter('all')}
//           className={`cursor-pointer ${
//             activeFilter === 'all' && 'ring-2 ring-primary'
//           }`}
//         >
//           <CardHeader>
//             <CardTitle>Total Users</CardTitle>
//           </CardHeader>
//           <CardContent className="text-3xl font-bold">
//             {totalUsers}
//           </CardContent>
//         </Card>

//         <Card
//           onClick={() => setActiveFilter('worker')}
//           className={`cursor-pointer ${
//             activeFilter === 'worker' && 'ring-2 ring-tertiary'
//           }`}
//         >
//           <CardHeader>
//             <CardTitle>Total Workers</CardTitle>
//           </CardHeader>
//           <CardContent className="text-3xl font-bold text-tertiary">
//             {totalWorkers}
//           </CardContent>
//         </Card>

//         <Card
//           onClick={() => setActiveFilter('customer')}
//           className={`cursor-pointer ${
//             activeFilter === 'customer' && 'ring-2 ring-primary'
//           }`}
//         >
//           <CardHeader>
//             <CardTitle>Total Customers</CardTitle>
//           </CardHeader>
//           <CardContent className="text-3xl font-bold text-primary">
//             {totalCustomers}
//           </CardContent>
//         </Card>
//       </div>

//       {/* Search */}
//       <div className="relative">
//         <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
//         <Input
//           placeholder="Search users..."
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           className="pl-10"
//         />
//       </div>

//       {/* Current Filter Info */}
//       <p className="text-sm text-muted-foreground">
//         Showing: <span className="font-medium capitalize">{activeFilter}</span>
//       </p>

//       {/* Users Table */}
//       <Card>
//         <CardHeader>
//           <CardTitle>Users List</CardTitle>
//         </CardHeader>

//         <CardContent>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="border-b">
//                   <th className="text-left py-3 px-4">Name</th>
//                   <th className="text-left py-3 px-4">Email</th>
//                   <th className="text-left py-3 px-4">Role</th>
//                   <th className="text-left py-3 px-4">Status</th>
//                   <th className="text-left py-3 px-4">Joined</th>
//                   <th className="text-right py-3 px-4">Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredUsers.length === 0 && (
//                   <tr>
//                     <td colSpan="6" className="py-6 text-center text-muted-foreground">
//                       No users found
//                     </td>
//                   </tr>
//                 )}

//                 {filteredUsers.map((user) => (
//                   <tr key={user.id} className="border-b last:border-0">
//                     <td className="py-3 px-4">{user.name}</td>
//                     <td className="py-3 px-4 text-muted-foreground">
//                       {user.email}
//                     </td>

//                     <td className="py-3 px-4">
//                       <Badge
//                         className={
//                           user.role === 'worker'
//                             ? 'bg-tertiary text-tertiary-foreground'
//                             : 'bg-primary text-primary-foreground'
//                         }
//                       >
//                         {user.role}
//                       </Badge>
//                     </td>

//                     <td className="py-3 px-4">
//                       <Badge
//                         className={
//                           user.status === 'active'
//                             ? 'bg-success text-success-foreground'
//                             : 'bg-destructive text-destructive-foreground'
//                         }
//                       >
//                         {user.status}
//                       </Badge>
//                     </td>

//                     <td className="py-3 px-4 text-muted-foreground">
//                       {user.joinedDate}
//                     </td>

//                     <td className="py-3 px-4 text-right">
//                       <DropdownMenu>
//                         <DropdownMenuTrigger asChild>
//                           <Button variant="ghost" size="icon">
//                             <MoreVerticalIcon className="w-4 h-4" />
//                           </Button>
//                         </DropdownMenuTrigger>

//                         <DropdownMenuContent align="end">
//                           <DropdownMenuItem>View Details</DropdownMenuItem>
//                           <DropdownMenuItem>Edit User</DropdownMenuItem>
//                           <DropdownMenuItem className="text-destructive">
//                             Suspend User
//                           </DropdownMenuItem>
//                         </DropdownMenuContent>
//                       </DropdownMenu>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }


// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { SearchIcon, MoreVerticalIcon } from 'lucide-react';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';

// /* Mock Data (replace with API later) */
// const mockUsers = [
//   {
//     id: '1',
//     name: 'Alice Johnson',
//     email: 'alice@example.com',
//     role: 'customer',
//     status: 'active',
//     joinedDate: '2024-01-10',
//   },
//   {
//     id: '2',
//     name: 'Bob Smith',
//     email: 'bob@example.com',
//     role: 'worker',
//     status: 'active',
//     joinedDate: '2024-01-12',
//   },
//   {
//     id: '3',
//     name: 'Carol White',
//     email: 'carol@example.com',
//     role: 'customer',
//     status: 'active',
//     joinedDate: '2024-01-15',
//   },
// ];

// export default function AdminUsers() {
//   const [users] = useState(mockUsers);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [activeFilter, setActiveFilter] = useState('all'); // all | worker | customer

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   /* Stats */
//   const totalUsers = users.length;
//   const totalWorkers = users.filter((u) => u.role === 'worker').length;
//   const totalCustomers = users.filter((u) => u.role === 'customer').length;

//   /* Search + Role Filter */
//   const filteredUsers = users.filter((user) => {
//     const matchesSearch =
//       user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       user.email.toLowerCase().includes(searchQuery.toLowerCase());

//     const matchesRole =
//       activeFilter === 'all' || user.role === activeFilter;

//     return matchesSearch && matchesRole;
//   });

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-3xl font-bold mb-2">User Management</h1>
//         <p className="text-muted-foreground">
//           Manage customers and workers on the platform
//         </p>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <Card
//           onClick={() => setActiveFilter('all')}
//           className={`cursor-pointer ${
//             activeFilter === 'all' && 'ring-2 ring-primary'
//           }`}
//         >
//           <CardHeader>
//             <CardTitle>Total Users</CardTitle>
//           </CardHeader>
//           <CardContent className="text-3xl font-bold">
//             {totalUsers}
//           </CardContent>
//         </Card>

//         <Card
//           onClick={() => setActiveFilter('worker')}
//           className={`cursor-pointer ${
//             activeFilter === 'worker' && 'ring-2 ring-tertiary'
//           }`}
//         >
//           <CardHeader>
//             <CardTitle>Total Workers</CardTitle>
//           </CardHeader>
//           <CardContent className="text-3xl font-bold text-tertiary">
//             {totalWorkers}
//           </CardContent>
//         </Card>

//         <Card
//           onClick={() => setActiveFilter('customer')}
//           className={`cursor-pointer ${
//             activeFilter === 'customer' && 'ring-2 ring-primary'
//           }`}
//         >
//           <CardHeader>
//             <CardTitle>Total Customers</CardTitle>
//           </CardHeader>
//           <CardContent className="text-3xl font-bold text-primary">
//             {totalCustomers}
//           </CardContent>
//         </Card>
//       </div>

//       {/* Search */}
//       <div className="relative">
//         <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
//         <Input
//           placeholder="Search users..."
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           className="pl-10"
//         />
//       </div>

//       {/* Users Table */}
//       <Card>
//         <CardHeader>
//           <CardTitle className="capitalize">
//             {activeFilter === 'all'
//               ? 'All Users'
//               : activeFilter === 'worker'
//               ? 'Workers'
//               : 'Customers'}
//           </CardTitle>
//         </CardHeader>

//         <CardContent>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="border-b">
//                   <th className="text-left py-3 px-4">Name</th>
//                   <th className="text-left py-3 px-4">Email</th>
//                   <th className="text-left py-3 px-4">Role</th>
//                   <th className="text-left py-3 px-4">Status</th>
//                   <th className="text-left py-3 px-4">Joined</th>
//                   <th className="text-right py-3 px-4">Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredUsers.length === 0 && (
//                   <tr>
//                     <td
//                       colSpan="6"
//                       className="text-center py-6 text-muted-foreground"
//                     >
//                       No users found
//                     </td>
//                   </tr>
//                 )}

//                 {filteredUsers.map((user) => (
//                   <tr key={user.id} className="border-b last:border-0">
//                     <td className="py-3 px-4">{user.name}</td>
//                     <td className="py-3 px-4 text-muted-foreground">
//                       {user.email}
//                     </td>

//                     <td className="py-3 px-4">
//                       <Badge
//                         className={
//                           user.role === 'worker'
//                             ? 'bg-tertiary text-tertiary-foreground'
//                             : 'bg-primary text-primary-foreground'
//                         }
//                       >
//                         {user.role}
//                       </Badge>
//                     </td>

//                     <td className="py-3 px-4">
//                       <Badge
//                         className={
//                           user.status === 'active'
//                             ? 'bg-success text-success-foreground'
//                             : 'bg-destructive text-destructive-foreground'
//                         }
//                       >
//                         {user.status}
//                       </Badge>
//                     </td>

//                     <td className="py-3 px-4 text-muted-foreground">
//                       {user.joinedDate}
//                     </td>

//                     <td className="py-3 px-4 text-right">
//                       <DropdownMenu>
//                         <DropdownMenuTrigger asChild>
//                           <Button variant="ghost" size="icon">
//                             <MoreVerticalIcon className="w-4 h-4" />
//                           </Button>
//                         </DropdownMenuTrigger>

//                         <DropdownMenuContent align="end">
//                           <DropdownMenuItem>View Details</DropdownMenuItem>
//                           <DropdownMenuItem>Edit User</DropdownMenuItem>
//                           <DropdownMenuItem className="text-destructive">
//                             Suspend User
//                           </DropdownMenuItem>
//                         </DropdownMenuContent>
//                       </DropdownMenu>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }




// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { SearchIcon, MoreVerticalIcon } from 'lucide-react';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';

// const mockUsers = [
//   {
//     id: '1',
//     name: 'Alice Johnson',
//     email: 'alice@example.com',
//     role: 'customer',
//     status: 'active',
//     joinedDate: '2024-01-10',
//   },
//   {
//     id: '2',
//     name: 'Bob Smith',
//     email: 'bob@example.com',
//     role: 'worker',
//     status: 'active',
//     joinedDate: '2024-01-12',
//   },
//   {
//     id: '3',
//     name: 'Carol White',
//     email: 'carol@example.com',
//     role: 'customer',
//     status: 'active',
//     joinedDate: '2024-01-15',
//   },
// ];

// export default function AdminUsers() {
//   const [users] = useState(mockUsers);
//   const [searchQuery, setSearchQuery] = useState('');

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const filteredUsers = users.filter(
//     (user) =>
//       user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       user.email.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
//           User Management
//         </h1>
//         <p className="text-muted-foreground">
//           Manage platform users and their accounts
//         </p>
//       </div>

//       {/* Search */}
//       <div className="relative">
//         <SearchIcon
//           className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground"
//           strokeWidth={1.5}
//         />
//         <Input
//           placeholder="Search users..."
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           className="pl-10 bg-background text-foreground border-border"
//         />
//       </div>

//       {/* Users Table */}
//       <Card className="bg-background text-foreground">
//         <CardHeader>
//           <CardTitle className="text-foreground">All Users</CardTitle>
//         </CardHeader>

//         <CardContent>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="border-b border-border">
//                   <th className="text-left py-3 px-4 text-foreground font-medium">Name</th>
//                   <th className="text-left py-3 px-4 text-foreground font-medium">Email</th>
//                   <th className="text-left py-3 px-4 text-foreground font-medium">Role</th>
//                   <th className="text-left py-3 px-4 text-foreground font-medium">Status</th>
//                   <th className="text-left py-3 px-4 text-foreground font-medium">Joined</th>
//                   <th className="text-right py-3 px-4 text-foreground font-medium">Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredUsers.map((user) => (
//                   <tr key={user.id} className="border-b border-border last:border-0">
//                     <td className="py-3 px-4 text-foreground">{user.name}</td>
//                     <td className="py-3 px-4 text-muted-foreground">{user.email}</td>

//                     <td className="py-3 px-4">
//                       <Badge
//                         className={
//                           user.role === 'worker'
//                             ? 'bg-tertiary text-tertiary-foreground'
//                             : 'bg-primary text-primary-foreground'
//                         }
//                       >
//                         {user.role}
//                       </Badge>
//                     </td>

//                     <td className="py-3 px-4">
//                       <Badge
//                         className={
//                           user.status === 'active'
//                             ? 'bg-success text-success-foreground'
//                             : 'bg-destructive text-destructive-foreground'
//                         }
//                       >
//                         {user.status}
//                       </Badge>
//                     </td>

//                     <td className="py-3 px-4 text-muted-foreground">
//                       {user.joinedDate}
//                     </td>

//                     <td className="py-3 px-4 text-right">
//                       <DropdownMenu>
//                         <DropdownMenuTrigger asChild>
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="bg-transparent text-foreground hover:bg-secondary hover:text-secondary-foreground"
//                           >
//                             <MoreVerticalIcon className="w-4 h-4" strokeWidth={1.5} />
//                           </Button>
//                         </DropdownMenuTrigger>

//                         <DropdownMenuContent
//                           align="end"
//                           className="bg-background text-foreground"
//                         >
//                           <DropdownMenuItem className="text-foreground cursor-pointer">
//                             View Details
//                           </DropdownMenuItem>
//                           <DropdownMenuItem className="text-foreground cursor-pointer">
//                             Edit User
//                           </DropdownMenuItem>
//                           <DropdownMenuItem className="text-destructive cursor-pointer">
//                             Suspend User
//                           </DropdownMenuItem>
//                         </DropdownMenuContent>
//                       </DropdownMenu>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { SearchIcon, MoreVerticalIcon } from 'lucide-react';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';

// const mockUsers = [
//   {
//     id: '1',
//     name: 'Alice Johnson',
//     email: 'alice@example.com',
//     role: 'customer',
//     status: 'active',
//     joinedDate: '2024-01-10',
//   },
//   {
//     id: '2',
//     name: 'Bob Smith',
//     email: 'bob@example.com',
//     role: 'worker',
//     status: 'active',
//     joinedDate: '2024-01-12',
//   },
//   {
//     id: '3',
//     name: 'Carol White',
//     email: 'carol@example.com',
//     role: 'customer',
//     status: 'active',
//     joinedDate: '2024-01-15',
//   },
// ];

// export default function AdminUsers() {
//   const [users] = useState(mockUsers);
//   const [searchQuery, setSearchQuery] = useState('');

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const filteredUsers = users.filter(
//     (user) =>
//       user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       user.email.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
//           User Management
//         </h1>
//         <p className="text-muted-foreground">
//           Manage platform users and their accounts
//         </p>
//       </div>

//       {/* Search */}
//       <div className="relative">
//         <SearchIcon
//           className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground"
//           strokeWidth={1.5}
//         />
//         <Input
//           placeholder="Search users..."
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           className="pl-10 bg-background text-foreground border-border"
//         />
//       </div>

//       {/* Users Table */}
//       <Card className="bg-background text-foreground">
//         <CardHeader>
//           <CardTitle className="text-foreground">All Users</CardTitle>
//         </CardHeader>

//         <CardContent>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="border-b border-border">
//                   <th className="text-left py-3 px-4 text-foreground font-medium">Name</th>
//                   <th className="text-left py-3 px-4 text-foreground font-medium">Email</th>
//                   <th className="text-left py-3 px-4 text-foreground font-medium">Role</th>
//                   <th className="text-left py-3 px-4 text-foreground font-medium">Status</th>
//                   <th className="text-left py-3 px-4 text-foreground font-medium">Joined</th>
//                   <th className="text-right py-3 px-4 text-foreground font-medium">Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredUsers.map((user) => (
//                   <tr key={user.id} className="border-b border-border last:border-0">
//                     <td className="py-3 px-4 text-foreground">{user.name}</td>
//                     <td className="py-3 px-4 text-muted-foreground">{user.email}</td>

//                     <td className="py-3 px-4">
//                       <Badge
//                         className={
//                           user.role === 'worker'
//                             ? 'bg-tertiary text-tertiary-foreground'
//                             : 'bg-primary text-primary-foreground'
//                         }
//                       >
//                         {user.role}
//                       </Badge>
//                     </td>

//                     <td className="py-3 px-4">
//                       <Badge
//                         className={
//                           user.status === 'active'
//                             ? 'bg-success text-success-foreground'
//                             : 'bg-destructive text-destructive-foreground'
//                         }
//                       >
//                         {user.status}
//                       </Badge>
//                     </td>

//                     <td className="py-3 px-4 text-muted-foreground">
//                       {user.joinedDate}
//                     </td>

//                     <td className="py-3 px-4 text-right">
//                       <DropdownMenu>
//                         <DropdownMenuTrigger asChild>
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="bg-transparent text-foreground hover:bg-secondary hover:text-secondary-foreground"
//                           >
//                             <MoreVerticalIcon className="w-4 h-4" strokeWidth={1.5} />
//                           </Button>
//                         </DropdownMenuTrigger>

//                         <DropdownMenuContent
//                           align="end"
//                           className="bg-background text-foreground"
//                         >
//                           <DropdownMenuItem className="text-
