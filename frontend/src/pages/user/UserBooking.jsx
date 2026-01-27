import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useBookingStore } from '@/stores/bookingStore';
import { useToast } from '@/hooks/use-toast';
import { CalendarIcon } from 'lucide-react';

export default function UserBooking() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { currentBooking, addBooking } = useBookingStore();

  const [formData, setFormData] = useState({
    date: '',
    time: '',
    description: '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!currentBooking) {
      navigate('/user/search');
    }
  }, [currentBooking, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.date || !formData.time) {
      toast({
        title: 'Missing information',
        description: 'Please select date and time',
        variant: 'destructive',
      });
      return;
    }

    const newBooking = {
      id: Date.now().toString(),
      workerId: currentBooking?.workerId || '',
      workerName: currentBooking?.workerName || '',
      category: currentBooking?.category || '',
      date: formData.date,
      time: formData.time,
      status: 'pending',
      price: currentBooking?.price || 0,
      description: formData.description,
    };

    addBooking(newBooking);

    toast({
      title: 'Booking confirmed',
      description: 'Your booking has been submitted successfully',
    });

    navigate('/user/history');
  };

  if (!currentBooking) {
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Book Service
        </h1>
        <p className="text-muted-foreground">Schedule your appointment</p>
      </div>

      <Card className="bg-background text-foreground">
        <CardHeader>
          <CardTitle className="text-foreground">Service Details</CardTitle>
          <CardDescription className="text-muted-foreground">
            {currentBooking.workerName} - {currentBooking.category}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-foreground">
                  Date
                </Label>
                <div className="relative">
                  <CalendarIcon
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground"
                    strokeWidth={1.5}
                  />
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="pl-10 bg-background text-foreground border-border"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="time" className="text-foreground">
                  Time
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                  className="bg-background text-foreground border-border"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-foreground">
                Description (Optional)
              </Label>
              <Textarea
                id="description"
                placeholder="Describe the work needed..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="bg-background text-foreground border-border min-h-32"
              />
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-foreground">Estimated Cost:</span>
                <span className="text-2xl font-heading font-bold text-foreground">
                  ${currentBooking.price}/hr
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Final cost will be determined after service completion
              </p>
            </div>

            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1 bg-transparent text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
                onClick={() => navigate('/user/search')}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Confirm Booking
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Textarea } from '@/components/ui/textarea';
// import { useBookingStore } from '@/stores/bookingStore';
// import { useToast } from '@/hooks/use-toast';
// import { CalendarIcon } from 'lucide-react';

// export default function UserBooking() {
//   const navigate = useNavigate();
//   const { toast } = useToast();
//   const { currentBooking, addBooking } = useBookingStore();
  
//   const [formData, setFormData] = useState({
//     date: '',
//     time: '',
//     description: '',
//   });

//   useEffect(() => {
//     window.scrollTo(0, 0);
    
//     if (!currentBooking) {
//       navigate('/user/search');
//     }
//   }, [currentBooking, navigate]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!formData.date || !formData.time) {
//       toast({
//         title: 'Missing information',
//         description: 'Please select date and time',
//         variant: 'destructive',
//       });
//       return;
//     }

//     const newBooking = {
//       id: Date.now().toString(),
//       workerId: currentBooking?.workerId || '',
//       workerName: currentBooking?.workerName || '',
//       category: currentBooking?.category || '',
//       date: formData.date,
//       time: formData.time,
//       status: 'pending' as const,
//       price: currentBooking?.price || 0,
//       description: formData.description,
//     };

//     addBooking(newBooking);
    
//     toast({
//       title: 'Booking confirmed',
//       description: 'Your booking has been submitted successfully',
//     });
    
//     navigate('/user/history');
//   };

//   if (!currentBooking) {
//     return null;
//   }

//   return (
//     <div className="max-w-2xl mx-auto space-y-6">
//       <div>
//         <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
//           Book Service
//         </h1>
//         <p className="text-muted-foreground">
//           Schedule your appointment
//         </p>
//       </div>

//       <Card className="bg-background text-foreground">
//         <CardHeader>
//           <CardTitle className="text-foreground">Service Details</CardTitle>
//           <CardDescription className="text-muted-foreground">
//             {currentBooking.workerName} - {currentBooking.category}
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="grid md:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="date" className="text-foreground">Date</Label>
//                 <div className="relative">
//                   <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
//                   <Input
//                     id="date"
//                     type="date"
//                     value={formData.date}
//                     onChange={(e) => setFormData({ ...formData, date: e.target.value })}
//                     className="pl-10 bg-background text-foreground border-border"
//                     min={new Date().toISOString().split('T')[0]}
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="time" className="text-foreground">Time</Label>
//                 <Input
//                   id="time"
//                   type="time"
//                   value={formData.time}
//                   onChange={(e) => setFormData({ ...formData, time: e.target.value })}
//                   className="bg-background text-foreground border-border"
//                 />
//               </div>
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="description" className="text-foreground">
//                 Description (Optional)
//               </Label>
//               <Textarea
//                 id="description"
//                 placeholder="Describe the work needed..."
//                 value={formData.description}
//                 onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                 className="bg-background text-foreground border-border min-h-32"
//               />
//             </div>

//             <div className="border-t border-border pt-4">
//               <div className="flex justify-between items-center mb-4">
//                 <span className="text-foreground">Estimated Cost:</span>
//                 <span className="text-2xl font-heading font-bold text-foreground">
//                   ${currentBooking.price}/hr
//                 </span>
//               </div>
//               <p className="text-sm text-muted-foreground mb-4">
//                 Final cost will be determined after service completion
//               </p>
//             </div>

//             <div className="flex gap-4">
//               <Button
//                 type="button"
//                 variant="outline"
//                 className="flex-1 bg-transparent text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
//                 onClick={() => navigate('/user/search')}
//               >
//                 Cancel
//               </Button>
//               <Button
//                 type="submit"
//                 className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
//               >
//                 Confirm Booking
//               </Button>
//             </div>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }
