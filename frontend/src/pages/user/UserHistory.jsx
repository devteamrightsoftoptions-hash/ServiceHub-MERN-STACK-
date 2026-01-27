import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useBookingStore } from '@/stores/bookingStore';
import { CalendarIcon, ClockIcon, DollarSignIcon } from 'lucide-react';

export default function UserHistory() {
  const bookings = useBookingStore((state) => state.bookings);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success text-success-foreground';
      case 'confirmed':
        return 'bg-primary text-primary-foreground';
      case 'pending':
        return 'bg-warning text-warning-foreground';
      case 'cancelled':
        return 'bg-destructive text-destructive-foreground';
      default:
        return 'bg-gray-500 text-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Booking History
        </h1>
        <p className="text-muted-foreground">
          View your past and upcoming bookings
        </p>
      </div>

      {bookings.length === 0 ? (
        <Card className="bg-background text-foreground">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground mb-4">No bookings yet</p>
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => (window.location.href = '/user/search')}
            >
              Find Workers
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <Card key={booking.id} className="bg-background text-foreground">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-foreground">
                      {booking.workerName}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground capitalize">
                      {booking.category}
                    </CardDescription>
                  </div>
                  <Badge className={getStatusColor(booking.status)}>
                    {booking.status}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-foreground">
                    <CalendarIcon
                      className="w-4 h-4 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                    <span>{booking.date}</span>
                  </div>

                  <div className="flex items-center gap-2 text-foreground">
                    <ClockIcon
                      className="w-4 h-4 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                    <span>{booking.time}</span>
                  </div>

                  <div className="flex items-center gap-2 text-foreground">
                    <DollarSignIcon
                      className="w-4 h-4 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                    <span>${booking.price}</span>
                  </div>
                </div>

                {booking.description && (
                  <p className="text-sm text-muted-foreground">
                    {booking.description}
                  </p>
                )}

                {booking.status === 'completed' && (
                  <Button
                    variant="outline"
                    className="w-full bg-transparent text-primary border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Leave Review
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}


// import { useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { useBookingStore } from '@/stores/bookingStore';
// import { CalendarIcon, ClockIcon, DollarSignIcon } from 'lucide-react';

// export default function UserHistory() {
//   const bookings = useBookingStore((state) => state.bookings);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const getStatusColor = (status: string) => {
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
//           Booking History
//         </h1>
//         <p className="text-muted-foreground">
//           View your past and upcoming bookings
//         </p>
//       </div>

//       {bookings.length === 0 ? (
//         <Card className="bg-background text-foreground">
//           <CardContent className="py-12 text-center">
//             <p className="text-muted-foreground mb-4">No bookings yet</p>
//             <Button
//               className="bg-primary text-primary-foreground hover:bg-primary/90"
//               onClick={() => window.location.href = '/user/search'}
//             >
//               Find Workers
//             </Button>
//           </CardContent>
//         </Card>
//       ) : (
//         <div className="space-y-4">
//           {bookings.map((booking) => (
//             <Card key={booking.id} className="bg-background text-foreground">
//               <CardHeader>
//                 <div className="flex items-start justify-between">
//                   <div>
//                     <CardTitle className="text-foreground">{booking.workerName}</CardTitle>
//                     <CardDescription className="text-muted-foreground capitalize">
//                       {booking.category}
//                     </CardDescription>
//                   </div>
//                   <Badge className={getStatusColor(booking.status)}>
//                     {booking.status}
//                   </Badge>
//                 </div>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
//                   <div className="flex items-center gap-2 text-foreground">
//                     <CalendarIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
//                     <span>{booking.date}</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-foreground">
//                     <ClockIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
//                     <span>{booking.time}</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-foreground">
//                     <DollarSignIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
//                     <span>${booking.price}</span>
//                   </div>
//                 </div>

//                 {booking.description && (
//                   <p className="text-sm text-muted-foreground">
//                     {booking.description}
//                   </p>
//                 )}

//                 {booking.status === 'completed' && (
//                   <Button
//                     variant="outline"
//                     className="w-full bg-transparent text-primary border-primary hover:bg-primary hover:text-primary-foreground"
//                   >
//                     Leave Review
//                   </Button>
//                 )}
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
