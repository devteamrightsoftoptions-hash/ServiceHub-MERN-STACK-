import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { CheckCircleIcon, XCircleIcon, FileTextIcon } from 'lucide-react';

const mockRequests = [
  {
    id: '1',
    workerName: 'John Smith',
    email: 'john@example.com',
    category: 'Plumber',
    submittedDate: '2024-01-15',
    status: 'pending',
  },
  {
    id: '2',
    workerName: 'Jane Doe',
    email: 'jane@example.com',
    category: 'Electrician',
    submittedDate: '2024-01-16',
    status: 'pending',
  },
];

export default function AdminVerify() {
  const { toast } = useToast();
  const [requests, setRequests] = useState(mockRequests);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleApprove = (id) => {
    setRequests(
      requests.map((req) =>
        req.id === id ? { ...req, status: 'approved' } : req
      )
    );

    toast({
      title: 'Worker approved',
      description: 'The worker has been verified and can now accept jobs',
    });
  };

  const handleReject = (id) => {
    setRequests(
      requests.map((req) =>
        req.id === id ? { ...req, status: 'rejected' } : req
      )
    );

    toast({
      title: 'Worker rejected',
      description: 'The verification request has been declined',
      variant: 'destructive',
    });
  };

  const pendingRequests = requests.filter((req) => req.status === 'pending');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Worker Verification
        </h1>
        <p className="text-muted-foreground">
          Review and approve worker applications
        </p>
      </div>

      {pendingRequests.length === 0 ? (
        <Card className="bg-background text-foreground">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              No pending verification requests
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {pendingRequests.map((request) => (
            <Card key={request.id} className="bg-background text-foreground">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-foreground">
                      {request.workerName}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {request.email}
                    </CardDescription>
                  </div>
                  <Badge className="bg-warning text-warning-foreground">
                    Pending Review
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Category</p>
                    <p className="font-medium text-foreground">
                      {request.category}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Submitted</p>
                    <p className="font-medium text-foreground">
                      {request.submittedDate}
                    </p>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full bg-transparent text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
                >
                  <FileTextIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
                  View Documents
                </Button>

                <div className="flex gap-3">
                  <Button
                    onClick={() => handleReject(request.id)}
                    variant="outline"
                    className="flex-1 bg-transparent text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                  >
                    <XCircleIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
                    Reject
                  </Button>

                  <Button
                    onClick={() => handleApprove(request.id)}
                    className="flex-1 bg-success text-success-foreground hover:bg-success/90"
                  >
                    <CheckCircleIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
                    Approve
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { useToast } from '@/hooks/use-toast';
// import { CheckCircleIcon, XCircleIcon, FileTextIcon } from 'lucide-react';

// interface VerificationRequest {
//   id: string;
//   workerName: string;
//   email: string;
//   category: string;
//   submittedDate: string;
//   status: 'pending' | 'approved' | 'rejected';
// }

// const mockRequests: VerificationRequest[] = [
//   {
//     id: '1',
//     workerName: 'John Smith',
//     email: 'john@example.com',
//     category: 'Plumber',
//     submittedDate: '2024-01-15',
//     status: 'pending',
//   },
//   {
//     id: '2',
//     workerName: 'Jane Doe',
//     email: 'jane@example.com',
//     category: 'Electrician',
//     submittedDate: '2024-01-16',
//     status: 'pending',
//   },
// ];

// export default function AdminVerify() {
//   const { toast } = useToast();
//   const [requests, setRequests] = useState(mockRequests);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const handleApprove = (id: string) => {
//     setRequests(
//       requests.map((req) =>
//         req.id === id ? { ...req, status: 'approved' as const } : req
//       )
//     );
//     toast({
//       title: 'Worker approved',
//       description: 'The worker has been verified and can now accept jobs',
//     });
//   };

//   const handleReject = (id: string) => {
//     setRequests(
//       requests.map((req) =>
//         req.id === id ? { ...req, status: 'rejected' as const } : req
//       )
//     );
//     toast({
//       title: 'Worker rejected',
//       description: 'The verification request has been declined',
//       variant: 'destructive',
//     });
//   };

//   const pendingRequests = requests.filter((req) => req.status === 'pending');

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
//           Worker Verification
//         </h1>
//         <p className="text-muted-foreground">
//           Review and approve worker applications
//         </p>
//       </div>

//       {pendingRequests.length === 0 ? (
//         <Card className="bg-background text-foreground">
//           <CardContent className="py-12 text-center">
//             <p className="text-muted-foreground">No pending verification requests</p>
//           </CardContent>
//         </Card>
//       ) : (
//         <div className="space-y-4">
//           {pendingRequests.map((request) => (
//             <Card key={request.id} className="bg-background text-foreground">
//               <CardHeader>
//                 <div className="flex items-start justify-between">
//                   <div>
//                     <CardTitle className="text-foreground">{request.workerName}</CardTitle>
//                     <CardDescription className="text-muted-foreground">
//                       {request.email}
//                     </CardDescription>
//                   </div>
//                   <Badge className="bg-warning text-warning-foreground">
//                     Pending Review
//                   </Badge>
//                 </div>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="grid md:grid-cols-2 gap-4 text-sm">
//                   <div>
//                     <p className="text-muted-foreground">Category</p>
//                     <p className="font-medium text-foreground">{request.category}</p>
//                   </div>
//                   <div>
//                     <p className="text-muted-foreground">Submitted</p>
//                     <p className="font-medium text-foreground">{request.submittedDate}</p>
//                   </div>
//                 </div>

//                 <Button
//                   variant="outline"
//                   className="w-full bg-transparent text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
//                 >
//                   <FileTextIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
//                   View Documents
//                 </Button>

//                 <div className="flex gap-3">
//                   <Button
//                     onClick={() => handleReject(request.id)}
//                     variant="outline"
//                     className="flex-1 bg-transparent text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
//                   >
//                     <XCircleIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
//                     Reject
//                   </Button>
//                   <Button
//                     onClick={() => handleApprove(request.id)}
//                     className="flex-1 bg-success text-success-foreground hover:bg-success/90"
//                   >
//                     <CheckCircleIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
//                     Approve
//                   </Button>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
