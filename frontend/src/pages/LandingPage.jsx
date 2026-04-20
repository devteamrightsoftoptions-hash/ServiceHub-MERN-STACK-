import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  MapPin, Users, Star, TrendingUp, Shield, Clock, CheckCircle, ArrowRight, Smartphone, BarChart3, MessageSquare, Award, Zap, Globe,
  Search,
  Wrench,
  PaintBucket,
  Hammer,
  Drill,
  WrenchIcon,
  HardHat,
  Briefcase,
  LogOut,
  User
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useNavigate } from 'react-router-dom';
import HeroIllustration from '@/assets/hero-illustration.png';

// Import Category Illustrations
import ElectricianImg from '@/assets/electrician.png';
import PlumberImg from '@/assets/plumber.png';
import PainterImg from '@/assets/painter.png';
import MasonImg from '@/assets/mason.png';
import WelderImg from '@/assets/welder.png';
import MechanicImg from '@/assets/mechanic.png';
import HelperImg from '@/assets/helper.png';

const LandingPage = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const [topRatedWorkers, setTopRatedWorkers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Fetching data from backend...');


        const workersResponse = await fetch('http://localhost:5000/api/worker/all');

        if (workersResponse.ok) {
          const workersResult = await workersResponse.json();
          const rawWorkersData = workersResult.data || [];

          // Transform and sort workers
          const transformedWorkers = rawWorkersData.map(worker => {
            // Calculate total experience
            let totalYears = 0;
            if (Array.isArray(worker.experience)) {
              totalYears = worker.experience.reduce((sum, exp) => sum + (parseFloat(exp.years) || 0), 0);
            }

            // Build location string
            let locationDisplay = worker.location?.address || 'Location not specified';
            if (locationDisplay === 'Location not specified' && worker.location?.coordinates?.length === 2) {
              locationDisplay = `Lat: ${worker.location.coordinates[1].toFixed(1)}, Lng: ${worker.location.coordinates[0].toFixed(1)}`;
            }

            return {
              _id: worker._id,
              name: worker.name || worker.user?.username || 'Unknown',
              category: worker.categories?.[0]?.name || worker.category?.name || null,
              rating: worker.averageRating || 0,
              jobsCompleted: worker.completedJobs || 0,
              location: locationDisplay,
              experience: totalYears > 0 ? `${totalYears} years` : 'New',
              experienceYears: totalYears,
              hourlyRate: worker.hourlyRate || 0,
              verified: worker.isVerified || false,
              skills: worker.skills || [],
              image: worker.profileImage || null
            };
          });

          // Filter for elite section (verified or highest rated)
          const eliteWorkers = transformedWorkers
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 4);

          setTopRatedWorkers(eliteWorkers);
        }

        const categoriesResponse = await fetch('http://localhost:5000/api/categories');
        console.log('Categories response status:', categoriesResponse.status);

        if (categoriesResponse.ok) {
          const categoriesResult = await categoriesResponse.json();
          console.log('Categories data:', categoriesResult);


          const categoriesData = categoriesResult.data || categoriesResult;
          setCategories(categoriesData);
        }
      } catch (error) {
        console.error('Error fetching data:', error);

        setTopRatedWorkers([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };
  const features = [
    {
      icon: <MapPin className="h-6 w-6 text-blue-600" />,
      title: "Location-Based Search",
      description: "Find workers near you with real-time GPS tracking and map-based visualization"
    },
    {
      icon: <Users className="h-6 w-6 text-blue-600" />,
      title: "Verified Workers",
      description: "All workers are verified with detailed profiles, ratings, and work history"
    },
    {
      icon: <Star className="h-6 w-6 text-blue-600" />,
      title: "Rating System",
      description: "Transparent rating and feedback system to ensure quality service"
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-blue-600" />,
      title: "AI Analytics",
      description: "Smart insights on demand patterns, worker performance, and hiring trends"
    },
    {
      icon: <Shield className="h-6 w-6 text-blue-600" />,
      title: "Secure Platform",
      description: "End-to-end encryption and secure authentication for all users"
    },
    {
      icon: <Clock className="h-6 w-6 text-blue-600" />,
      title: "Real-Time Updates",
      description: "Instant notifications for job requests, status updates, and payments"
    }
  ];

  const categoryImageMap = {
    'Electrician': { img: ElectricianImg, color: 'bg-[#FFF9F0]' },
    'Plumber': { img: PlumberImg, color: 'bg-[#F0F7FF]' },
    'Painter': { img: PainterImg, color: 'bg-[#FFF3EC]' },
    'Mason': { img: MasonImg, color: 'bg-[#F0FFF4]' },
    'Welder': { img: WelderImg, color: 'bg-[#F7FAFC]' },
    'Mechanic': { img: MechanicImg, color: 'bg-[#EDF2F7]' },
    'Helper': { img: HelperImg, color: 'bg-[#FFF5F5]' },
    'Maintenance': { img: HelperImg, color: 'bg-[#F0F5FF]' }
  };

  const stats = [
    { number: "4,815", label: "Verified Workers", icon: <Users className="h-6 w-6 text-blue-500" />, color: "bg-blue-100" },
    { number: "50,000+", label: "Jobs Completed", icon: <Briefcase className="h-6 w-6 text-purple-500" />, color: "bg-purple-100" },
    { number: "10,000+", label: "Happy Employers", icon: <Star className="h-6 w-6 text-yellow-500" />, color: "bg-yellow-100" }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Contractor",
      content: "LaborConnect Pro made finding skilled workers so much easier. The location-based search saves me hours every day.",
      rating: 5
    },
    {
      name: "Amit Sharma",
      role: "Electrician",
      content: "I get more job opportunities through this platform. The rating system helped me build trust with employers.",
      rating: 5
    },
    {
      name: "Priya Patel",
      role: "Homeowner",
      content: "Very reliable platform! Found excellent workers for my home renovation. The verification process gives peace of mind.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-lg border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">LaborConnect Pro</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/workers" className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 hover:scale-105">Workers</Link>
              <Link to="/categories" className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 hover:scale-105">Categories</Link>
              <a href="#features" className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 hover:scale-105">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 hover:scale-105">How It Works</a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 hover:scale-105">Testimonials</a>
            </div>
            <div className="flex items-center space-x-4">
              {isAuthenticated && user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-blue-600 text-white">
                          {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <div className="flex items-center justify-start gap-2 p-2">
                      <div className="flex flex-col space-y-1 leading-none">
                        <p className="font-medium">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                        {user.role && <Badge variant="outline" className="mt-1 w-fit text-[10px]">{user.role}</Badge>}
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate(user.role === 'worker' ? '/worker/profile' : '/user/home')}>
                      <User className="mr-2 h-4 w-4" />
                      <span>Dashboard</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <Link to="/login">
                    <Button variant="outline">Sign In</Button>
                  </Link>
                  <Link to="/register">
                    <Button>Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 text-left z-10">
            <h1 className="text-5xl md:text-7xl font-extrabold text-[#111827] mb-6 leading-tight">
              Connect with
              <br />
              <span className="text-blue-600">Skilled Workers</span>
              <br />
              Instantly
            </h1>
            <p className="text-lg text-gray-500 mb-10 max-w-lg leading-relaxed">
              Easily find reliable, top-rated workers in your area based on
              location, skill, salary, and availability. Hire efficiently and
              save your time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link to="/login">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                  Find Skilled Workers
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:w-1/2 relative mt-12 lg:mt-0">
            <div className="absolute -z-10 w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl -top-20 -right-20 opacity-50"></div>
            <img
              src={HeroIllustration}
              alt="Skilled workers illustration"
              className="w-full h-auto object-contain transform transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>

        {/* Stats Bar */}
        <div className="max-w-5xl mx-auto mt-16 px-4">
          <div className="bg-white rounded-2xl p-8 shadow-2xl border border-gray-100 flex flex-col md:flex-row justify-around items-center gap-8 md:gap-4 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(8,112,184,0.1)]">
            {stats.map((stat, index) => (
              <React.Fragment key={index}>
                <div className="flex items-center space-x-4 w-full md:w-auto">
                  <div className={`p-4 rounded-xl ${stat.color} flex items-center justify-center shadow-sm`}>
                    {stat.icon}
                  </div>
                  <div className="flex flex-col">
                    <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                    <div className="text-gray-500 font-medium text-sm">{stat.label}</div>
                  </div>
                </div>
                {index < stats.length - 1 && (
                  <div className="hidden md:block w-px h-12 bg-gray-100"></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Worker Categories */}
      <section id="categories" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#111827] mb-6">
              Browse by <span className="text-blue-600">Categories</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Find the right professional for your specific needs from our wide range of services.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {loading ? (
              // Loading skeleton for categories
              Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-gray-200 rounded-[32px] h-64"></div>
                </div>
              ))
            ) : categories.length > 0 ? (
              categories.slice(0, 8).map((category, index) => {
                const config = categoryImageMap[category.name] || { img: HelperImg, color: 'bg-gray-50' };

                return (
                  <Link key={category._id} to={`/workers?category=${category.name}`} className="group">
                    <div className="bg-white rounded-[32px] overflow-hidden shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-2 transition-all duration-500 border border-gray-50">
                      {/* Top Illustration Half */}
                      <div className={`h-40 ${config.color} flex items-center justify-center relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]"></div>
                        <img
                          src={config.img}
                          alt={category.name}
                          className="w-32 h-32 object-contain relative z-10 transform group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>

                      {/* Bottom Text Half */}
                      <div className="p-6 text-center">
                        <h3 className="text-xl font-bold text-gray-900 mb-1 font-heading group-hover:text-blue-600 transition-colors">
                          {category.name}
                        </h3>
                        <p className="text-sm text-gray-400 font-medium tracking-wide">
                          {category.workerCount || 0} Professionals
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })
            ) : (
              <div className="col-span-4 text-center py-12">
                <p className="text-gray-500 text-lg">No categories available at the moment.</p>
              </div>
            )}
          </div>
          <div className="text-center">
            <Link to="/categories">
              <Button size="lg" className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200">
                <Globe className="h-5 w-5 mr-2" />
                Explore All Categories
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Top Rated Workers Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#111827] mb-6">
              Our <span className="text-blue-600">Top Professionals</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              The highest-rated workers in your community, verified and ready to help.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              // Loading skeleton
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-gray-200 rounded-2xl h-96"></div>
                </div>
              ))
            ) : topRatedWorkers.length > 0 ? (
              topRatedWorkers.slice(0, 4).map((worker, index) => {
                // Determine badge based on rating
                let badge = "Professional";
                if (worker.rating >= 4.9) badge = "Top Performer";
                else if (worker.rating >= 4.8) badge = "Expert";
                else if (worker.rating >= 4.7) badge = "Rising Star";
                else if (worker.experienceYears >= 10) badge = "Veteran";

                return (
                  <Card key={worker._id} className="group hover:shadow-xl transition-all duration-300 border border-gray-100 bg-white rounded-3xl overflow-hidden hover:-translate-y-1">
                    <CardHeader className="text-center pb-4 pt-8">
                      <div className="relative">
                        <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg overflow-hidden">
                          {worker.image ? (
                            <img src={worker.image} alt={worker.name} className="w-full h-full object-cover" />
                          ) : (
                            <Users className="h-10 w-10 text-gray-500" />
                          )}
                        </div>
                        {worker.verified && (
                          <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                            <CheckCircle className="h-4 w-4 text-white" />
                          </div>
                        )}
                        <Badge className="absolute -top-2 -left-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs px-2 py-1 rounded-full">
                          {badge}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 mb-2">{worker.name}</CardTitle>
                      <Badge className="mb-3 bg-blue-100 text-blue-800 font-medium">{worker.category}</Badge>
                      <div className="flex items-center justify-center space-x-2 mb-3">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-4 w-4 ${i < Math.floor(worker.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                          ))}
                        </div>
                        <span className="font-bold text-lg text-gray-900 ml-2">{worker.rating}</span>
                      </div>
                      <div className="text-sm text-gray-600 mb-3">
                        {worker.jobsCompleted} jobs completed
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-4">
                        {worker.location && worker.location !== 'Location not specified' && (
                          <div className="flex items-center text-sm text-gray-600">
                            <MapPin className="h-4 w-4 mr-2 text-blue-500" />
                            {worker.location}
                          </div>
                        )}
                        <div className="flex items-center text-sm text-gray-600">
                          <Briefcase className="h-4 w-4 mr-2 text-blue-500" />
                          {worker.experience} experience
                        </div>
                        <div className="text-center py-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            ₹{worker.hourlyRate}
                            <span className="text-sm text-gray-600">/day</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 justify-center mb-4">
                          {worker.skills?.slice(0, 3).map((skill, skillIndex) => (
                            <Badge key={skillIndex} variant="outline" className="text-xs border-blue-200 text-blue-700">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        <Link to={`/user/worker/${worker._id}`} className="w-full">
                          <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200">
                            View Full Profile
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            ) : (
              <div className="col-span-4 text-center py-12">
                <p className="text-gray-500 text-lg">No top rated workers available at the moment.</p>
              </div>
            )}
          </div>
          <div className="text-center mt-12">
            <Link to="/workers">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200">
                <Users className="h-5 w-5 mr-2" />
                View All Workers
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#111827] mb-6">
              Why <span className="text-blue-600">Choose Us?</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              We provide the most reliable platform for hiring skilled labor with modern tracking and verification.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:scale-105">
                <CardHeader className="text-center pb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <div className="text-white">
                      {feature.icon}
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-gray-700 text-lg leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#111827] mb-6">
              How It <span className="text-blue-600">Works</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Find and hire skilled workers in just a few simple steps.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Search Workers",
                desc: "Find workers by location, skill, and availability with AI-powered matching",
                icon: <Search className="h-6 w-6" />,
                badge: "Smart Search"
              },
              {
                step: "2",
                title: "Send Request",
                desc: "Send detailed job requests to selected workers instantly",
                icon: <MessageSquare className="h-6 w-6" />,
                badge: "Instant Connect"
              },
              {
                step: "3",
                title: "Track Progress",
                desc: "Monitor work status in real-time with live updates",
                icon: <Clock className="h-6 w-6" />,
                badge: "Live Tracking"
              },
              {
                step: "4",
                title: "Complete & Rate",
                desc: "Pay securely and provide feedback to build community trust",
                icon: <Star className="h-6 w-6" />,
                badge: "Secure Payment"
              }
            ].map((item, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:scale-105">
                <CardHeader className="text-center pb-6">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                      <div className="text-white text-3xl font-bold">{item.step}</div>
                    </div>
                    <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-400 to-red-400 text-white text-xs px-2 py-1 rounded-full">
                      {item.badge}
                    </Badge>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <div className="text-orange-600">
                      {item.icon}
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-4">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-gray-700 text-lg leading-relaxed">
                    {item.desc}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>



      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#111827] mb-6">
              Success <span className="text-blue-600">Stories</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Hear from employers and workers who have built their success on our platform.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:scale-105">
                <CardContent className="pt-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <div className="text-2xl font-bold text-blue-600">
                      {testimonial.rating}.0
                    </div>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center space-x-4 pt-4 border-t border-gray-100">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                      <div className="text-sm text-gray-600 font-medium">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Manage Everything On The Go
              </h2>
              <p className="text-xl text-blue-100 mb-6">
                Download our mobile app to find workers, manage jobs, and track progress from anywhere.
              </p>
              <div className="space-y-4">
                <div className="flex items-center text-white">
                  <Smartphone className="h-5 w-5 mr-3" />
                  <span>Real-time notifications</span>
                </div>
                <div className="flex items-center text-white">
                  <MapPin className="h-5 w-5 mr-3" />
                  <span>GPS-based worker discovery</span>
                </div>
                <div className="flex items-center text-white">
                  <MessageSquare className="h-5 w-5 mr-3" />
                  <span>In-app messaging</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-lg p-8 inline-block">
                <Smartphone className="h-32 w-32 text-blue-600 mx-auto mb-4" />
                <p className="text-gray-600">Mobile App Coming Soon</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of employers and workers who trust LaborConnect Pro
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/workers">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                <Users className="h-4 w-4 mr-2" />
                View All Workers
              </Button>
            </Link>
            <Link to="/role-selection">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Start Hiring Workers
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="outline">
                Register as Worker
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-xl font-bold">LaborConnect Pro</span>
                </div>
                <p className="text-gray-400">
                  Connecting skilled workers with opportunities, powered by technology.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4">For Employers</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>Post Jobs</li>
                  <li>Find Workers</li>
                  <li>Track Progress</li>
                  <li>Make Payments</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4">For Workers</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>Create Profile</li>
                  <li>Find Jobs</li>
                  <li>Build Reputation</li>
                  <li>Get Paid</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4">Support</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>Help Center</li>
                  <li>Contact Us</li>
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 LaborConnect Pro. All rights reserved. Built for academic demonstration.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
