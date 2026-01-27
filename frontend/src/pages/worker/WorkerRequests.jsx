import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useWorkerStore } from '@/stores/workerStore';
import { useToast } from '@/hooks/use-toast';
import { CalendarIcon, ClockIcon, DollarSignIcon } from 'lucide-react';

export default function WorkerRequests() {
  const { toast } = useToast();
  const { jobRequests, acceptJob, rejectJob } = useWorkerStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleAccept = (id) => {
    acceptJob(id);
    toast({
      title: 'Job accepted',
      description: 'The customer has been notified',
    });
  };

  const handleReject = (id) => {
    rejectJob(id);
    toast({
      title: 'Job rejected',
      description: 'The request has been declined',
    });
  };

  const pendingRequests = jobRequests.filter((job) => job.status === 'pending');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Job Requests
        </h1>
        <p className="text-muted-foreground">
          Review and respond to booking requests
        </p>
      </div>

      {pendingRequests.length === 0 ? (
        <Card className="bg-background text-foreground">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No pending requests</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {pendingRequests.map((job) => (
            <Card key={job.id} className="bg-background text-foreground">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-foreground">{job.customerName}</CardTitle>
                    <CardDescription className="text-muted-foreground capitalize">
                      {job.category}
                    </CardDescription>
                  </div>
                  <Badge className="bg-warning text-warning-foreground">
                    Pending
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-foreground">
                    <CalendarIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>{job.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground">
                    <ClockIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>{job.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground">
                    <DollarSignIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>${job.price}</span>
                  </div>
                </div>

                {job.description && (
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">Description:</p>
                    <p className="text-sm text-muted-foreground">{job.description}</p>
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    onClick={() => handleReject(job.id)}
                    variant="outline"
                    className="flex-1 bg-transparent text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                  >
                    Reject
                  </Button>

                  <Button
                    onClick={() => handleAccept(job.id)}
                    className="flex-1 bg-success text-success-foreground hover:bg-success/90"
                  >
                    Accept
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Accepted Jobs */}
      {jobRequests.some((job) => job.status === 'accepted') && (
        <div className="space-y-4">
          <h2 className="text-xl font-heading font-bold text-foreground">
            Accepted Jobs
          </h2>

          {jobRequests
            .filter((job) => job.status === 'accepted')
            .map((job) => (
              <Card key={job.id} className="bg-background text-foreground">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-foreground">{job.customerName}</CardTitle>
                      <CardDescription className="text-muted-foreground capitalize">
                        {job.category}
                      </CardDescription>
                    </div>
                    <Badge className="bg-success text-success-foreground">
                      Accepted
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-foreground">
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                      <span>{job.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ClockIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                      <span>{job.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSignIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                      <span>${job.price}</span>
                    </div>
                  </div>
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
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { useWorkerStore } from '@/stores/workerStore';
// import { useToast } from '@/hooks/use-toast';
// import { CalendarIcon, ClockIcon, DollarSignIcon } from 'lucide-react';

// export default function WorkerRequests() {
//   const { toast } = useToast();
//   const { jobRequests, acceptJob, rejectJob } = useWorkerStore();

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const handleAccept = (id: string) => {
//     acceptJob(id);
//     toast({
//       title: 'Job accepted',
//       description: 'The customer has been notified',
//     });
//   };

//   const handleReject = (id: string) => {
//     rejectJob(id);
//     toast({
//       title: 'Job rejected',
//       description: 'The request has been declined',
//     });
//   };

//   const pendingRequests = jobRequests.filter((job) => job.status === 'pending');

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
//           Job Requests
//         </h1>
//         <p className="text-muted-foreground">
//           Review and respond to booking requests
//         </p>
//       </div>

//       {pendingRequests.length === 0 ? (
//         <Card className="bg-background text-foreground">
//           <CardContent className="py-12 text-center">
//             <p className="text-muted-foreground">No pending requests</p>
//           </CardContent>
//         </Card>
//       ) : (
//         <div className="space-y-4">
//           {pendingRequests.map((job) => (
//             <Card key={job.id} className="bg-background text-foreground">
//               <CardHeader>
//                 <div className="flex items-start justify-between">
//                   <div>
//                     <CardTitle className="text-foreground">{job.customerName}</CardTitle>
//                     <CardDescription className="text-muted-foreground capitalize">
//                       {job.category}
//                     </CardDescription>
//                   </div>
//                   <Badge className="bg-warning text-warning-foreground">
//                     Pending
//                   </Badge>
//                 </div>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
//                   <div className="flex items-center gap-2 text-foreground">
//                     <CalendarIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
//                     <span>{job.date}</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-foreground">
//                     <ClockIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
//                     <span>{job.time}</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-foreground">
//                     <DollarSignIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
//                     <span>${job.price}</span>
//                   </div>
//                 </div>

//                 {job.description && (
//                   <div className="space-y-1">
//                     <p className="text-sm font-medium text-foreground">Description:</p>
//                     <p className="text-sm text-muted-foreground">{job.description}</p>
//                   </div>
//                 )}

//                 <div className="flex gap-3">
//                   <Button
//                     onClick={() => handleReject(job.id)}
//                     variant="outline"
//                     className="flex-1 bg-transparent text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
//                   >
//                     Reject
//                   </Button>
//                   <Button
//                     onClick={() => handleAccept(job.id)}
//                     className="flex-1 bg-success text-success-foreground hover:bg-success/90"
//                   >
//                     Accept
//                   </Button>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}

//       {/* Accepted Jobs */}
//       {jobRequests.some((job) => job.status === 'accepted') && (
//         <div className="space-y-4">
//           <h2 className="text-xl font-heading font-bold text-foreground">
//             Accepted Jobs
//           </h2>
//           {jobRequests
//             .filter((job) => job.status === 'accepted')
//             .map((job) => (
//               <Card key={job.id} className="bg-background text-foreground">
//                 <CardHeader>
//                   <div className="flex items-start justify-between">
//                     <div>
//                       <CardTitle className="text-foreground">{job.customerName}</CardTitle>
//                       <CardDescription className="text-muted-foreground capitalize">
//                         {job.category}
//                       </CardDescription>
//                     </div>
//                     <Badge className="bg-success text-success-foreground">
//                       Accepted
//                     </Badge>
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-foreground">
//                     <div className="flex items-center gap-2">
//                       <CalendarIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
//                       <span>{job.date}</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <ClockIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
//                       <span>{job.time}</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <DollarSignIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
//                       <span>${job.price}</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//         </div>
//       )}
//     </div>
//   );
// }
