// import { useNavigate } from 'react-router-dom';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { useAuthStore } from '@/stores/authStore';
// import { BriefcaseIcon, ShoppingBagIcon } from 'lucide-react';

// export default function RoleSelectionPage() {
//   const navigate = useNavigate();
//   const selectRole = useAuthStore((state) => state.selectRole);

//   const handleRoleSelection = (role: 'customer' | 'worker') => {
//     selectRole(role);
//     if (role === 'customer') {
//       navigate('/user/home');
//     } else {
//       navigate('/worker/profile');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
//       <div className="w-full max-w-4xl">
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
//             Choose Your Role
//           </h1>
//           <p className="text-muted-foreground">
//             Select how you want to use ServiceHub
//           </p>
//         </div>
        
//         <div className="grid md:grid-cols-2 gap-6">
//           <Card
//             className="bg-background text-foreground cursor-pointer transition-transform hover:scale-105 border-2 border-border hover:border-primary"
//             onClick={() => handleRoleSelection('customer')}
//           >
//             <CardHeader className="text-center pb-4">
//               <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
//                 <ShoppingBagIcon className="w-8 h-8 text-secondary-foreground" strokeWidth={1.5} />
//               </div>
//               <CardTitle className="text-2xl font-heading text-foreground">
//                 Customer
//               </CardTitle>
//               <CardDescription className="text-muted-foreground">
//                 Find and book services
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="text-center">
//               <ul className="space-y-2 text-sm text-foreground mb-6">
//                 <li>Browse service categories</li>
//                 <li>Book appointments</li>
//                 <li>Track service history</li>
//                 <li>Make secure payments</li>
//               </ul>
//               <Button
//                 className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   handleRoleSelection('customer');
//                 }}
//               >
//                 Continue as Customer
//               </Button>
//             </CardContent>
//           </Card>

//           <Card
//             className="bg-background text-foreground cursor-pointer transition-transform hover:scale-105 border-2 border-border hover:border-primary"
//             onClick={() => handleRoleSelection('worker')}
//           >
//             <CardHeader className="text-center pb-4">
//               <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-tertiary flex items-center justify-center">
//                 <BriefcaseIcon className="w-8 h-8 text-tertiary-foreground" strokeWidth={1.5} />
//               </div>
//               <CardTitle className="text-2xl font-heading text-foreground">
//                 Worker
//               </CardTitle>
//               <CardDescription className="text-muted-foreground">
//                 Offer your services
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="text-center">
//               <ul className="space-y-2 text-sm text-foreground mb-6">
//                 <li>Create your profile</li>
//                 <li>Receive job requests</li>
//                 <li>Manage availability</li>
//                 <li>Track earnings</li>
//               </ul>
//               <Button
//                 className="w-full bg-tertiary text-tertiary-foreground hover:bg-tertiary/90"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   handleRoleSelection('worker');
//                 }}
//               >
//                 Continue as Worker
//               </Button>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/stores/authStore';
import { BriefcaseIcon, ShoppingBagIcon } from 'lucide-react';

export default function RoleSelectionPage() {
  const navigate = useNavigate();
  const selectRole = useAuthStore((state) => state.selectRole);

  const handleRoleSelection = (role) => {
    selectRole(role);
    if (role === 'customer') {
      navigate('/user/home');
    } else {
      navigate('/worker/profile');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Choose Your Role
          </h1>
          <p className="text-muted-foreground">
            Select how you want to use ServiceHub
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card
            className="bg-background text-foreground cursor-pointer transition-transform hover:scale-105 border-2 border-border hover:border-primary"
            onClick={() => handleRoleSelection('customer')}
          >
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                <ShoppingBagIcon className="w-8 h-8 text-secondary-foreground" strokeWidth={1.5} />
              </div>
              <CardTitle className="text-2xl font-heading text-foreground">
                Customer
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Find and book services
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <ul className="space-y-2 text-sm text-foreground mb-6">
                <li>Browse service categories</li>
                <li>Book appointments</li>
                <li>Track service history</li>
                <li>Make secure payments</li>
              </ul>
              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRoleSelection('customer');
                }}
              >
                Continue as Customer
              </Button>
            </CardContent>
          </Card>

          <Card
            className="bg-background text-foreground cursor-pointer transition-transform hover:scale-105 border-2 border-border hover:border-primary"
            onClick={() => handleRoleSelection('worker')}
          >
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-tertiary flex items-center justify-center">
                <BriefcaseIcon className="w-8 h-8 text-tertiary-foreground" strokeWidth={1.5} />
              </div>
              <CardTitle className="text-2xl font-heading text-foreground">
                Worker
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Offer your services
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <ul className="space-y-2 text-sm text-foreground mb-6">
                <li>Create your profile</li>
                <li>Receive job requests</li>
                <li>Manage availability</li>
                <li>Track earnings</li>
              </ul>
              <Button
                className="w-full bg-tertiary text-tertiary-foreground hover:bg-tertiary/90"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRoleSelection('worker');
                }}
              >
                Continue as Worker
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
