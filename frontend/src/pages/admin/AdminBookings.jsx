import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SearchIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const API_URL = "/api/admin/bookings";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  const fetchBookings = async () => {
    const token = localStorage.getItem("token");

    const query = new URLSearchParams({
      page,
      limit,
      search,
      status,
      from: fromDate,
      to: toDate,
    });

    const res = await fetch(`${API_URL}?${query}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setBookings(data.bookings);
    setTotalPages(data.totalPages);
  };

  useEffect(() => {
    fetchBookings();
  }, [page, status, fromDate, toDate]);

  const cancelBooking = async (id) => {
    const token = localStorage.getItem("token");
    await fetch(`/api/admin/bookings/${id}/cancel`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchBookings();
  };

  const refundBooking = async (id) => {
    const token = localStorage.getItem("token");
    await fetch(`/api/admin/bookings/${id}/refund`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchBookings();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-success text-success-foreground";
      case "confirmed":
        return "bg-primary text-primary-foreground";
      case "pending":
        return "bg-warning text-warning-foreground";
      case "cancelled":
        return "bg-destructive text-destructive-foreground";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">All Bookings</h1>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="relative col-span-2">
          <SearchIcon className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
          <Input
            className="pl-10"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyUp={(e) => e.key === "Enter" && fetchBookings()}
          />
        </div>

        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger>
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>

        <Input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
        <Input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th>Customer</th>
                <th>Worker</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b">
                  <td>{b.customerName}</td>
                  <td>{b.workerName}</td>
                  <td>{b.category}</td>
                  <td>{b.date}</td>
                  <td>
                    <Badge className={getStatusColor(b.status)}>{b.status}</Badge>
                  </td>
                  <td>${b.amount}</td>
                  <td className="space-x-2">
                    {b.status !== "cancelled" && (
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => cancelBooking(b.id)}
                      >
                        Cancel
                      </Button>
                    )}
                    {(b.status === "confirmed" || b.status === "completed") && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => refundBooking(b.id)}
                      >
                        Refund
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex justify-between items-center">
        <Button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </Button>
        <span>
          Page {page} of {totalPages}
        </span>
        <Button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
          Next
        </Button>
      </div>
    </div>
  );
}


// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { SearchIcon } from 'lucide-react';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';

// const mockBookings = [
//   {
//     id: '1',
//     customerName: 'Alice Brown',
//     workerName: 'Mike Johnson',
//     category: 'Plumber',
//     date: '2024-01-20',
//     status: 'confirmed',
//     amount: 150,
//   },
//   {
//     id: '2',
//     customerName: 'Bob Smith',
//     workerName: 'Sarah Williams',
//     category: 'Electrician',
//     date: '2024-01-21',
//     status: 'pending',
//     amount: 200,
//   },
//   {
//     id: '3',
//     customerName: 'Carol White',
//     workerName: 'David Chen',
//     category: 'Carpenter',
//     date: '2024-01-18',
//     status: 'completed',
//     amount: 180,
//   },
// ];

// export default function AdminBookings() {
//   const [bookings] = useState(mockBookings);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [statusFilter, setStatusFilter] = useState('all');

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const filteredBookings = bookings.filter((booking) => {
//     const matchesSearch =
//       booking.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       booking.workerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       booking.category.toLowerCase().includes(searchQuery.toLowerCase());

//     const matchesStatus =
//       statusFilter === 'all' || booking.status === statusFilter;

//     return matchesSearch && matchesStatus;
//   });

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'completed':
//         return 'bg-success text-success-foreground';
//       case 'confirmed':
//         return 'bg-primary text-primary-foreground';
//       case 'pending':
//         return 'bg-warning text-warning-foreground';
//       case 'cancelled':
//         return 'bg-destructive text-destructive-foreground';
//       default:
//         return 'bg-gray-500 text-gray-50';
//     }
//   };

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
//           All Bookings
//         </h1>
//         <p className="text-muted-foreground">
//           View and manage platform bookings
//         </p>
//       </div>

//       {/* Filters */}
//       <div className="flex flex-col md:flex-row gap-4">
//         <div className="relative flex-1">
//           <SearchIcon
//             className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground"
//             strokeWidth={1.5}
//           />
//           <Input
//             placeholder="Search bookings..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="pl-10 bg-background text-foreground border-border"
//           />
//         </div>

//         <Select value={statusFilter} onValueChange={setStatusFilter}>
//           <SelectTrigger className="w-full md:w-48 bg-background text-foreground border-border">
//             <SelectValue placeholder="Filter by status" />
//           </SelectTrigger>
//           <SelectContent className="bg-background text-foreground">
//             <SelectItem value="all">All Status</SelectItem>
//             <SelectItem value="pending">Pending</SelectItem>
//             <SelectItem value="confirmed">Confirmed</SelectItem>
//             <SelectItem value="completed">Completed</SelectItem>
//             <SelectItem value="cancelled">Cancelled</SelectItem>
//           </SelectContent>
//         </Select>
//       </div>

//       {/* Bookings Table */}
//       <Card className="bg-background text-foreground">
//         <CardHeader>
//           <CardTitle className="text-foreground">
//             {filteredBookings.length} Booking
//             {filteredBookings.length !== 1 ? 's' : ''}
//           </CardTitle>
//         </CardHeader>

//         <CardContent>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="border-b border-border">
//                   <th className="text-left py-3 px-4 text-foreground font-medium">
//                     Customer
//                   </th>
//                   <th className="text-left py-3 px-4 text-foreground font-medium">
//                     Worker
//                   </th>
//                   <th className="text-left py-3 px-4 text-foreground font-medium">
//                     Category
//                   </th>
//                   <th className="text-left py-3 px-4 text-foreground font-medium">
//                     Date
//                   </th>
//                   <th className="text-left py-3 px-4 text-foreground font-medium">
//                     Status
//                   </th>
//                   <th className="text-right py-3 px-4 text-foreground font-medium">
//                     Amount
//                   </th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredBookings.map((booking) => (
//                   <tr
//                     key={booking.id}
//                     className="border-b border-border last:border-0"
//                   >
//                     <td className="py-3 px-4 text-foreground">
//                       {booking.customerName}
//                     </td>
//                     <td className="py-3 px-4 text-foreground">
//                       {booking.workerName}
//                     </td>
//                     <td className="py-3 px-4 text-muted-foreground">
//                       {booking.category}
//                     </td>
//                     <td className="py-3 px-4 text-muted-foreground">
//                       {booking.date}
//                     </td>
//                     <td className="py-3 px-4">
//                       <Badge className={getStatusColor(booking.status)}>
//                         {booking.status}
//                       </Badge>
//                     </td>
//                     <td className="py-3 px-4 text-right text-foreground font-medium">
//                       ${booking.amount}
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
// import { SearchIcon } from 'lucide-react';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';

// const mockBookings = [
//   {
//     id: '1',
//     customerName: 'Alice Brown',
//     workerName: 'Mike Johnson',
//     category: 'Plumber',
//     date: '2024-01-20',
//     status: 'confirmed',
//     amount: 150,
//   },
//   {
//     id: '2',
//     customerName: 'Bob Smith',
//     workerName: 'Sarah Williams',
//     category: 'Electrician',
//     date: '2024-01-21',
//     status: 'pending',
//     amount: 200,
//   },
//   {
//     id: '3',
//     customerName: 'Carol White',
//     workerName: 'David Chen',
//     category: 'Carpenter',
//     date: '2024-01-18',
//     status: 'completed',
//     amount: 180,
//   },
// ];

// export default function AdminBookings() {
//   const [bookings] = useState(mockBookings);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [statusFilter, setStatusFilter] = useState('all');

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const filteredBookings = bookings.filter((booking) => {
//     const matchesSearch =
//       booking.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       booking.workerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       booking.category.toLowerCase().includes(searchQuery.toLowerCase());

//     const matchesStatus =
//       statusFilter === 'all' || booking.status === statusFilter;

//     return matchesSearch && matchesStatus;
//   });


