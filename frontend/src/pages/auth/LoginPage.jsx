// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { useAuthStore } from '@/stores/authStore';
// import { useToast } from '@/hooks/use-toast';

// export default function LoginPage() {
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
//       await login(formData.email, formData.password, 'customer');
//       toast({
//         title: 'Login successful',
//         description: 'Welcome back!',
//       });
//       navigate('/user/home');
//     } catch (error) {
//       toast({
//         title: 'Login failed',
//         description: 'Invalid credentials',
//         variant: 'destructive',
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
//       <Card className="w-full max-w-md bg-background text-foreground">
//         <CardHeader className="space-y-1">
//           <CardTitle className="text-2xl font-heading text-center text-foreground">
//             Welcome back
//           </CardTitle>
//           <CardDescription className="text-center text-muted-foreground">
//             Sign in to your account
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="space-y-2">
//               <Label htmlFor="email" className="text-foreground">Email</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 placeholder="john@example.com"
//                 value={formData.email}
//                 onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                 className="bg-background text-foreground border-border"
//               />
//               {errors.email && (
//                 <p className="text-sm text-destructive">{errors.email}</p>
//               )}
//             </div>
            
//             <div className="space-y-2">
//               <Label htmlFor="password" className="text-foreground">Password</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 value={formData.password}
//                 onChange={(e) => setFormData({ ...formData, password: e.target.value })}
//                 className="bg-background text-foreground border-border"
//               />
//               {errors.password && (
//                 <p className="text-sm text-destructive">{errors.password}</p>
//               )}
//             </div>
            
//             <Button
//               type="submit"
//               className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
//               disabled={loading}
//             >
//               {loading ? 'Signing in...' : 'Sign in'}
//             </Button>
//           </form>
          
//           <div className="mt-6 space-y-4">
//             <div className="relative">
//               <div className="absolute inset-0 flex items-center">
//                 <span className="w-full border-t border-border" />
//               </div>
//               <div className="relative flex justify-center text-xs uppercase">
//                 <span className="bg-background px-2 text-muted-foreground">Or</span>
//               </div>
//             </div>
            
//             <Button
//               type="button"
//               variant="outline"
//               className="w-full bg-background text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
//               onClick={() => navigate('/register')}
//             >
//               Create new account
//             </Button>
            
//             <div className="text-center">
//               <button
//                 onClick={() => navigate('/admin/login')}
//                 className="text-sm text-primary hover:underline cursor-pointer"
//               >
//                 Admin login
//               </button>
//             </div>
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

export default function LoginPage() {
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

    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await login(formData.email, formData.password, 'customer');
      toast({
        title: 'Login successful',
        description: 'Welcome back!',
      });
      navigate('/user/home');
    } catch (error) {
      toast({
        title: 'Login failed',
        description: 'Invalid credentials',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-background text-foreground">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-heading text-center text-foreground">
            Welcome back
          </CardTitle>
          <CardDescription className="text-center text-muted-foreground">
            Sign in to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-background text-foreground border-border"
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">Password</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="bg-background text-foreground border-border"
              />
              {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <div className="mt-6 space-y-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full bg-background text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
              onClick={() => navigate('/register')}
            >
              Create new account
            </Button>

            <div className="text-center">
              <button
                onClick={() => navigate('/admin/login')}
                className="text-sm text-primary hover:underline cursor-pointer"
              >
                Admin login
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
