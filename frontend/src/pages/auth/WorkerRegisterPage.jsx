import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';

export default function WorkerRegisterPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const registerWorker = useAuthStore((state) => state.registerWorker);

  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  const allowedSkills = [
    "Plumbing", "Electrical", "Carpentry", "Painting", "HVAC", "Roofing",
    "Flooring", "Landscaping", "Wiring", "Panel Installation", "Maintenance",
    "Pipe Fitting", "Installation", "Repair", "Furniture Making", "Woodwork",
    "Construction", "Brick Work", "Plastering", "Wall Painting", "Texture",
    "Polish", "Arc Welding", "MIG Welding", "Fabrication", "General Work",
    "Cleaning", "Mechanic"
  ];

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/categories');
        const data = await response.json();

        if (data.success) {
          setCategories(data.data);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    bio: '',
    skills: '',
    hourlyRate: '',
    location: '',
    category: '', // Add category field
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    // Validation
    const newErrors = {};
    if (!formData.username) newErrors.username = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    const validatePassword = (password) => {
      const minLength = 8;
      const hasUpperCase = /[A-Z]/.test(password);
      const hasLowerCase = /[a-z]/.test(password);
      const hasNumber = /[0-9]/.test(password);
      const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

      if (password.length < minLength) return 'Password must be at least 8 characters long';
      if (!hasUpperCase) return 'Password must contain at least one uppercase letter';
      if (!hasLowerCase) return 'Password must contain at least one lowercase letter';
      if (!hasNumber) return 'Password must contain at least one number';
      if (!hasSpecialChar) return 'Password must contain at least one special character';
      return null;
    };

    const passwordError = validatePassword(formData.password);
    if (passwordError) newErrors.password = passwordError;

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.phone) newErrors.phone = 'Phone is required';
    if (!formData.category) newErrors.category = 'Category is required';

    // Validate skills
    const skillsArray = formData.skills.split(',').map(skill => skill.trim()).filter(skill => skill);
    const invalidSkills = skillsArray.filter(skill => !allowedSkills.includes(skill));
    if (invalidSkills.length > 0) {
      newErrors.skills = `Invalid skills: ${invalidSkills.join(', ')}. Please use allowed skills only.`;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await registerWorker(
        formData.username,
        formData.email,
        formData.password,
        formData.phone,
        formData.bio,
        skillsArray,
        parseInt(formData.hourlyRate) || 0,
        formData.location,
        formData.category // Add category parameter
      );

      toast({
        title: 'Worker registration successful',
        description: 'Your profile has been created. Please log in to your account.',
      });

      navigate('/login');
    } catch (error) {
      toast({
        title: 'Registration failed',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f4f8] flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-background text-foreground">
        <CardHeader className="space-y-1">
          <CardTitle className="text-3xl font-black font-heading text-center text-slate-900">
            Join as a Professional
          </CardTitle>
          <CardDescription className="text-center text-slate-500 font-medium">
            Tell us about your skills and start earning today.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Your Full Name</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Rajesh Kumar"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="bg-white text-slate-900 border-slate-300"
                />
                {errors.username && (
                  <p className="text-sm text-destructive">{errors.username}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Your Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="rajesh@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-white text-slate-900 border-slate-300"
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Create a Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="bg-white text-slate-900 border-slate-300"
                />
                {errors.password && (
                  <p className="text-sm text-destructive">{errors.password}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Confirm Your Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="bg-white text-slate-900 border-slate-300"
                />
                {errors.confirmPassword && (
                  <p className="text-sm text-destructive">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            {/* Worker Specific Info */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-foreground">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-white text-slate-900 border-slate-300"
              />
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="text-foreground">Location</Label>
              <Input
                id="location"
                type="text"
                placeholder="Delhi, NCR"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="bg-white text-slate-900 border-slate-300"
              />
            </div>

            {/* Category Dropdown */}
            <div className="space-y-2">
              <Label htmlFor="category" className="text-foreground">Job Category *</Label>
              {categoriesLoading ? (
                <Input
                  placeholder="Loading categories..."
                  disabled
                  className="bg-white text-slate-900 border-slate-300"
                />
              ) : (
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full p-2 border rounded-md bg-white text-slate-900 border-slate-300"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.icon} {category.name}
                    </option>
                  ))}
                </select>
              )}
              {errors.category && (
                <p className="text-sm text-destructive">{errors.category}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Select your primary job category
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Tell us about yourself</Label>
              <textarea
                id="bio"
                placeholder="Tell us about your experience and expertise..."
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full p-2 border rounded-md bg-white text-slate-900 border-slate-300 min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">What are your top skills?</Label>
              <Input
                id="skills"
                type="text"
                placeholder="Electrical, Wiring, Maintenance"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                className="bg-white text-slate-900 border-slate-300"
              />
              {errors.skills && (
                <p className="text-sm text-destructive">{errors.skills}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Enter your professional skills separated by commas (e.g. Plumbing, Repair, Installation)
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="hourlyRate" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Daily Wage (rs/day)</Label>
              <Input
                id="hourlyRate"
                type="number"
                placeholder="1200"
                value={formData.hourlyRate}
                onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                className="bg-white text-slate-900 border-slate-300"
              />
              <p className="text-xs text-muted-foreground">Specify your preferred salary amount per day</p>
            </div>

            <Button
              type="submit"
              className="w-full bg-tertiary text-tertiary-foreground hover:bg-tertiary/90"
              disabled={loading}
            >
              {loading ? 'Creating your profile...' : 'Create My Professional Profile'}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-primary hover:underline cursor-pointer"
              >
                Sign in
              </button>
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Want to hire services?{' '}
              <button
                onClick={() => navigate('/register')}
                className="text-primary hover:underline cursor-pointer"
              >
                Register as Customer
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
