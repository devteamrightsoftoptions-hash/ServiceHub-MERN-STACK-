import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';
import {
  Mail, Lock, User, ArrowRight,
  ShieldCheck, Briefcase, CheckCircle2,
  Loader2, Eye, EyeOff, AlertCircle, CheckCircle
} from 'lucide-react';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const register = useAuthStore((state) => state.register);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'customer',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStats, setPasswordStats] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false
  });

  // Real-time password validation
  useEffect(() => {
    const password = formData.password;
    setPasswordStats({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[!@#$%^&*]/.test(password)
    });
  }, [formData.password]);

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const newErrors = {};
    if (!formData.name) newErrors.name = 'Full name required';
    
    if (!formData.email) {
      newErrors.email = 'Email required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password required';
    } else {
      if (!passwordStats.length || !passwordStats.uppercase || !passwordStats.lowercase || !passwordStats.number || !passwordStats.special) {
        newErrors.password = 'Password must meet all security requirements';
      }
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await register(formData.name, formData.email, formData.password, formData.role);
      toast({
        title: 'Success',
        description: 'Account created successfully. Please login.',
      });
      navigate('/login');
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message || 'Registration failed',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const PasswordRule = ({ met, text }) => (
    <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-wider ${met ? 'text-green-500' : 'text-gray-400'}`}>
      {met ? <CheckCircle className="w-3 h-3" /> : <div className="w-3 h-3 rounded-full border border-gray-300" />}
      {text}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef2ff] via-[#f8fafc] to-[#e0f2fe] flex items-center justify-center p-6">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">

        {/* LEFT SIDE: Branding */}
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
              Join the <br />
              <span className="text-indigo-300 italic">Future</span>
            </h2>
            <p className="text-indigo-200">
              Start your journey with trusted services across India.
            </p>
            <div className="space-y-4 pt-6">
              {[
                'Verified Marketplace',
                'Certified Professionals',
                'Insured Operations'
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <CheckCircle2 className="text-indigo-300 w-5 h-5" />
                  <p className="text-indigo-200 text-sm font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-indigo-300 text-center font-bold uppercase tracking-widest">
            Trusted by 5,000+ citizens
          </p>
        </div>

        {/* RIGHT SIDE: Reg Form */}
        <div className="p-8 md:p-14 flex flex-col justify-center max-h-[90vh] overflow-y-auto custom-scrollbar">
          <div className="mb-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-2">Create Account 🚀</h3>
            <p className="text-gray-500 font-medium">Register to explore elite services near you.</p>
          </div>

          {/* Role selection toggle */}
          <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1.5 rounded-2xl mb-8">
            <button
              onClick={() => setFormData({ ...formData, role: 'customer' })}
              className={`p-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                formData.role === 'customer'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <User className="w-3.5 h-3.5 inline mr-2" /> Customer
            </button>
            <button
              onClick={() => setFormData({ ...formData, role: 'worker' })}
              className={`p-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                formData.role === 'worker'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 inline mr-2" /> Worker
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* FULL NAME */}
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</Label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                <Input
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="pl-12 h-14 bg-gray-50 border-gray-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 transition-all font-medium"
                />
              </div>
              {errors.name && <p className="text-red-500 text-xs font-bold mt-1 ml-1">{errors.name}</p>}
            </div>

            {/* EMAIL */}
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</Label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                <Input
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-12 h-14 bg-gray-50 border-gray-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 transition-all font-medium"
                />
              </div>
              {errors.email && (
                <div className="flex items-center gap-1.5 text-red-500 text-xs font-bold mt-1 ml-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.email}
                </div>
              )}
            </div>

            {/* PASSWORD */}
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Password</Label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="pl-12 pr-12 h-14 bg-gray-50 border-gray-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 transition-all font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              
              {/* PASSWORD RULES */}
              <div className="mt-4 grid grid-cols-2 gap-y-2 px-1">
                <PasswordRule met={passwordStats.length} text="8+ Characters" />
                <PasswordRule met={passwordStats.uppercase} text="Uppercase" />
                <PasswordRule met={passwordStats.lowercase} text="Lowercase" />
                <PasswordRule met={passwordStats.number} text="Number" />
                <PasswordRule met={passwordStats.special} text="Special Symbol" />
              </div>
              {errors.password && <p className="text-red-500 text-xs font-bold mt-2 ml-1">{errors.password}</p>}
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Confirm Password</Label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="pl-12 h-14 bg-gray-50 border-gray-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 transition-all font-medium"
                />
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-xs font-bold mt-1 ml-1">{errors.confirmPassword}</p>}
            </div>

            <Button
              type="submit"
              className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 transition-all text-lg flex gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Verifying...
                </>
              ) : (
                <>
                  Register <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
          </form>

          <p className="text-center text-sm mt-8 text-gray-500 font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-600 font-bold hover:underline">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}