// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { useAuthStore } from '@/stores/authStore';
// import { useToast } from '@/hooks/use-toast';
// import { ShieldIcon } from 'lucide-react';

// export default function AdminLoginPage() {
//   const navigate = useNavigate();
//   const { toast } = useToast();
//   const login = useAuthStore((state) => state.login);

//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//   });

//   const [errors, setErrors] = useState<Record<string, string>>({});
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setErrors({});

//     // Validation
//     const newErrors: Record<string, string> = {};
//     if (!formData.email) newErrors.email = 'Email is required';
//     if (!formData.password) newErrors.password = 'Password is required';

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     setLoading(true);
//     try {
//       await login(formData.email, formData.password, 'admin');
//       toast({
//         title: 'Admin login successful',
//         description: 'Welcome to the admin panel',
//       });
//       navigate('/admin/stats');
//     } catch (error) {
//       toast({
//         title: 'Login failed',
//         description: 'Invalid admin credentials',
//         variant: 'destructive',
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
//       <Card className="w-full max-w-md bg-gray-800 text-gray-100 border-gray-700">
//         <CardHeader className="space-y-1">
//           <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-tertiary flex items-center justify-center">
//             <ShieldIcon className="w-8 h-8 text-tertiary-foreground" strokeWidth={1.5} />
//           </div>
//           <CardTitle className="text-2xl font-heading text-center text-gray-100">
//             Admin Access
//           </CardTitle>
//           <CardDescription className="text-center text-gray-400">
//             Sign in to the admin panel
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="space-y-2">
//               <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-gray-400">Admin Email Address</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 placeholder="admin@servicehub.com"
//                 value={formData.email}
//                 onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                 className="bg-gray-700 text-gray-100 border-gray-600"
//               />
//               {errors.email && (
//                 <p className="text-sm text-destructive">{errors.email}</p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-gray-400">Secure Password</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 value={formData.password}
//                 onChange={(e) => setFormData({ ...formData, password: e.target.value })}
//                 className="bg-gray-700 text-gray-100 border-gray-600"
//               />
//               {errors.password && (
//                 <p className="text-sm text-destructive">{errors.password}</p>
//               )}
//             </div>

//             <Button
//               type="submit"
//               className="w-full bg-tertiary text-tertiary-foreground hover:bg-tertiary/90"
//               disabled={loading}
//             >
//               {loading ? 'Authenticating...' : 'Authenticate & Enter'}
//             </Button>
//           </form>

//           <div className="mt-4 text-center">
//             <button
//               onClick={() => navigate('/login')}
//               className="text-sm text-tertiary hover:underline cursor-pointer"
//             >
//               Back to user login
//             </button>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';
import { ShieldIcon } from 'lucide-react';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const login = useAuthStore((state) => state.login);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    // Validation
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await login(formData.email, formData.password, 'admin');
      toast({
        title: 'Welcome back, Admin!',
        description: 'Initializing management dashboard...',
      });
      navigate('/admin/dashboard');
    } catch (error) {
      toast({
        title: 'Authentication Failed',
        description: 'Please check your administrative credentials.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1b3e] flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-gray-800 text-gray-100 border-gray-700">
        <CardHeader className="space-y-1">
          <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-tertiary flex items-center justify-center">
            <ShieldIcon className="w-8 h-8 text-tertiary-foreground" strokeWidth={1.5} />
          </div>
          <CardTitle className="text-2xl font-black font-heading text-center text-gray-100 uppercase tracking-wider">
            Admin Portal
          </CardTitle>
          <CardDescription className="text-center text-gray-400 font-medium tracking-tight">
            Please enter your administrative credentials to continue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-200">Admin Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@servicehub.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-gray-700 text-gray-100 border-gray-600"
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-200">Password</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="bg-gray-700 text-gray-100 border-gray-600"
              />
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-tertiary text-tertiary-foreground hover:bg-tertiary/90"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign in as Admin'}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => navigate('/login')}
              className="text-sm text-tertiary hover:underline cursor-pointer"
            >
              Back to user login
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

