import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';
import { Mail, Lock, ArrowRight, ShieldCheck, User, Hammer, Loader2, Eye, EyeOff } from 'lucide-react';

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
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email required';
    if (!formData.password) newErrors.password = 'Password required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const data = await login(formData.email, formData.password, 'customer');

      toast({
        title: 'Authentication Success',
        description: `Welcome back, ${data.user?.username || 'User'}!`,
      });

      const role = data.user?.role || data.role;
      if (role === 'worker') navigate('/worker/profile');
      else if (role === 'admin') navigate('/admin');
      else navigate('/');

    } catch (error) {
      toast({
        title: 'Authentication Failed',
        description: error.message || 'Verification unsuccessful.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef2ff] via-[#f8fafc] to-[#e0f2fe] flex items-center justify-center p-6">

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden">

        {/* LEFT SIDE */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-[#1e1b4b] to-[#312e81] text-white">

          <div>
            <Link to="/" className="text-3xl font-black flex items-center gap-2">
              <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              ServiceHub
            </Link>
          </div>

          <div className="space-y-6">
            <h2 className="text-5xl font-black leading-tight">
              The Professional <br />
              <span className="text-indigo-300 italic">Standard</span>
            </h2>

            <p className="text-indigo-200">
              Connect with trusted professionals across India.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="p-4 bg-white/10 rounded-xl">
                <p className="text-2xl font-bold">15k+</p>
                <p className="text-xs text-indigo-200">Workers</p>
              </div>
              <div className="p-4 bg-white/10 rounded-xl">
                <p className="text-2xl font-bold">4.9★</p>
                <p className="text-xs text-indigo-200">Rating</p>
              </div>
            </div>
          </div>

          <p className="text-xs text-indigo-300 text-center">
            Empowering local labor
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-8 md:p-16 flex flex-col justify-center">

          <div className="mb-10">
            <h3 className="text-3xl font-bold text-gray-800 mb-2">
              Welcome Back 👋
            </h3>
            <p className="text-gray-500">
              Login to continue your journey
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* EMAIL */}
            <div>
              <Label>Email</Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-4 text-gray-400 w-5" />
                <Input
                  type="email"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-10 h-12"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
            </div>

            {/* PASSWORD */}
            <div>
              <Label>Password</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-4 text-gray-400 w-5" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="pl-10 h-12 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-4 text-gray-400 hover:text-indigo-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}
            </div>

            {/* BUTTON */}
            <Button
              type="submit"
              className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin mr-2" /> Loading...
                </>
              ) : (
                <>
                  Login <ArrowRight className="ml-2 w-4" />
                </>
              )}
            </Button>

          </form>

          {/* REGISTER */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            <Button variant="outline" onClick={() => navigate('/register')}>
              <User className="mr-2 w-4" /> Customer
            </Button>
            <Button variant="outline" onClick={() => navigate('/register')}>
              <Hammer className="mr-2 w-4" /> Worker
            </Button>
          </div>

          <p className="text-center text-sm mt-6">
            Admin? <Link to="/admin/login" className="text-indigo-600 font-semibold">Login here</Link>
          </p>

        </div>
      </div>
    </div>
  );
}