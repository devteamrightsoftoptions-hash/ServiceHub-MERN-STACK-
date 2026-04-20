import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBookingStore } from '@/stores/bookingStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  MapPin,
  Star,
  Users,
  Phone,
  Mail,
  CheckCircle,
  Clock,
  Filter,
  Search,
  User,
  Calendar,
  Award,
  Briefcase
} from 'lucide-react';

const WorkersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedAvailability, setSelectedAvailability] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [workers, setWorkers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  const navigate = useNavigate();
  const { setCurrentBooking } = useBookingStore();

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

  const handleHire = (worker) => {
    const rawRate = worker.hourlyRate?.replace('₹', '').trim();
    const parsedRate = parseInt(rawRate) || 0;
    setCurrentBooking({
      workerId: worker.id,
      workerName: worker.name,
      category: worker.category,
      price: parsedRate,
      status: 'pending'
    });
    navigate('/user/booking');
  };

  const [radius, setRadius] = useState(10);
  const [userLocation, setUserLocation] = useState(null);

  // Get User Location
  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          // Trigger fetch immediately or depend on useEffect
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("Could not get your location. Please enable location services.");
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  // Fetch workers from backend with filters
  useEffect(() => {
    const fetchWorkers = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (searchTerm && searchTerm !== 'undefined') params.append('search', searchTerm);
        if (selectedCategory && selectedCategory !== 'all' && selectedCategory !== 'undefined') params.append('category', selectedCategory);
        if (selectedAvailability && selectedAvailability !== 'all' && selectedAvailability !== 'undefined') params.append('availability', selectedAvailability);

        if (userLocation) {
          params.append('lat', userLocation.lat);
          params.append('lng', userLocation.lng);
          params.append('radius', radius);
        }

        const response = await fetch(`http://localhost:5000/api/worker/all?${params.toString()}`);
        const data = await response.json();

        if (data.success) {
          // Transform backend data to match frontend format
          const transformedWorkers = data.data.map(worker => {
            // Calculate total experience from experience array
            let experienceDisplay = 'Not specified';
            if (Array.isArray(worker.experience) && worker.experience.length > 0) {
              // Sum up years from each experience entry if available
              const totalYears = worker.experience.reduce((sum, exp) => {
                const yr = parseFloat(exp.years) || 0;
                return sum + yr;
              }, 0);
              if (totalYears > 0) {
                experienceDisplay = `${totalYears} years`;
              } else {
                // Just show the number of experience entries
                experienceDisplay = `${worker.experience.length} position${worker.experience.length > 1 ? 's' : ''}`;
              }
            }

            // Build location string
            let locationDisplay = 'Location not specified';
            if (worker.address) {
              locationDisplay = worker.address;
            } else if (worker.location?.address) {
              locationDisplay = worker.location.address;
            } else if (worker.location?.coordinates?.length === 2 && worker.location.coordinates[0] !== 0) {
              locationDisplay = `${worker.location.coordinates[1].toFixed(2)}, ${worker.location.coordinates[0].toFixed(2)}`;
            }

            return {
              id: worker._id,
              name: worker.name || worker.user?.username || 'Unknown',
              category: worker.category?.name || 'General',
              categoryId: worker.category?._id || null,
              categoryIcon: worker.category?.icon || '🔧',
              rating: worker.averageRating || 0,
              jobsCompleted: worker.completedJobs || 0,
              location: locationDisplay,
              availability: worker.availabilityStatus || 'Offline',
              experience: experienceDisplay,
              phone: worker.phone || 'Not provided',
              email: worker.email || worker.user?.email || 'Not provided',
              skills: Array.isArray(worker.skills) && worker.skills.length > 0 ? worker.skills : ['General Work'],
              hourlyRate: worker.hourlyRate ? `₹${worker.hourlyRate}` : 'Negotiable',
              verified: worker.isVerified || false,
              image: worker.profileImage || worker.user?.profileImage || null
            };
          });

          setWorkers(transformedWorkers);
        } else {
          setError(data.message || 'Failed to load workers');
        }
      } catch (error) {
        console.error('Error fetching workers:', error);
        setError('Could not connect to the server. Please make sure the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    // Debounce search
    const timer = setTimeout(() => {
      fetchWorkers();
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, selectedAvailability, userLocation, radius]);

  const sortedWorkers = [...workers].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'jobs') return b.jobsCompleted - a.jobsCompleted;
    if (sortBy === 'experience') return parseInt(b.experience) - parseInt(a.experience);
    return 0;
  });

  const filteredWorkers = sortedWorkers;

  const getAvailabilityColor = (availability) => {
    switch (availability) {
      case 'Available': return 'bg-green-100 text-green-800';
      case 'Busy': return 'bg-yellow-100 text-yellow-800';
      case 'Offline': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-8 w-8 text-red-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to Load Workers</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">LaborConnect Pro</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link to="/workers">
                <Button variant="outline" className="border-blue-500 text-blue-600 hover:bg-blue-50">
                  <Users className="h-4 w-4 mr-2" />
                  All Workers
                </Button>
              </Link>
              <Link to="/categories">
                <Button variant="outline">Categories</Button>
              </Link>

              <Link to="/register">
                <Button>Register as Worker</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Find Skilled Workers</h1>
              <p className="text-xl text-blue-100 mb-4">
                Connect with verified professionals in your area
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/workers">
                  <Button className="bg-white text-blue-600 hover:bg-gray-100 font-semibold shadow-md">
                    <Users className="h-4 w-4 mr-2" />
                    Browse All Workers
                  </Button>
                </Link>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  All Workers
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 text-center">
                <div className="text-3xl font-bold">{workers.length}</div>
                <div className="text-sm text-blue-100">Total Workers</div>
                <div className="text-xs text-blue-200 mt-1">Available Now</div>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col md:flex-row gap-4 max-w-4xl">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, category, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 text-gray-900"
              />
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={userLocation ? "secondary" : "outline"}
                className={`transition-all ${userLocation ? 'bg-white text-blue-600 border-none' : 'border-white/50 text-white hover:bg-white hover:text-blue-600'}`}
                onClick={userLocation ? () => setUserLocation(null) : getUserLocation}
              >
                <MapPin className="h-4 w-4 mr-2" />
                {userLocation ? "Clear Location" : "Near Me"}
              </Button>

              {userLocation && (
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1 flex items-center gap-2 text-white border border-white/20">
                  <span className="text-[10px] font-black uppercase tracking-widest">{radius} km</span>
                  <input
                    type="range" min="1" max="50"
                    value={radius} onChange={(e) => setRadius(Number(e.target.value))}
                    className="w-20 accent-yellow-400 h-1"
                  />
                </div>
              )}
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48 text-gray-900">
                <SelectValue placeholder={categoriesLoading ? "Loading..." : "Category"} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category._id} value={category._id}>
                    {category.icon} {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedAvailability} onValueChange={setSelectedAvailability}>
              <SelectTrigger className="w-full md:w-48 text-gray-900">
                <SelectValue placeholder="Availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Available">Available</SelectItem>
                <SelectItem value="Busy">Busy</SelectItem>
                <SelectItem value="Offline">Offline</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48 text-gray-900">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rating</SelectItem>
                <SelectItem value="jobs">Most Jobs</SelectItem>
                <SelectItem value="experience">Most Experience</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <p className="text-gray-600">
          Showing {filteredWorkers.length} of {workers.length} workers
        </p>
      </div>

      {/* Workers Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 min-h-[400px]">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
            <p className="text-gray-500 font-medium">Updating results...</p>
          </div>
        ) : filteredWorkers.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorkers.map(worker => (
              <Card key={worker.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                        {worker.image ? (
                          <img src={worker.image} alt={worker.name} className="w-full h-full object-cover" />
                        ) : (
                          <User className="h-6 w-6 text-gray-500" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <CardTitle className="text-lg">{worker.name}</CardTitle>
                          {worker.verified && (
                            <CheckCircle className="h-4 w-4 text-blue-600" />
                          )}
                        </div>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-lg">{worker.categoryIcon}</span>
                          <Badge variant="secondary" className="text-xs font-medium">
                            {worker.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Badge className={getAvailabilityColor(worker.availability)}>
                      {worker.availability}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {/* Rating and Jobs */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="font-semibold">{worker.rating}</span>
                        <span className="text-sm text-gray-600">({worker.jobsCompleted} jobs)</span>
                      </div>
                      <div className="text-lg font-bold text-blue-600">
                        {worker.hourlyRate}/day
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      {worker.location}
                    </div>

                    {/* Experience */}
                    <div className="flex items-center text-sm text-gray-600">
                      <Briefcase className="h-4 w-4 mr-2" />
                      {worker.experience} experience
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1">
                      {worker.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* Contact */}
                    <div className="pt-3 border-t space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="h-4 w-4 mr-2" />
                        {worker.phone}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Mail className="h-4 w-4 mr-2" />
                        {worker.email}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-3">
                      <div className="flex-1">
                        <Button
                          className="w-full"
                          size="sm"
                          onClick={() => handleHire(worker)}
                        >
                          Hire Now
                        </Button>
                      </div>
                      <Link to={`/user/worker/${worker.id}`}>
                        <Button variant="outline" size="sm">
                          View Profile
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
            <Users className="h-16 w-16 text-slate-300 mx-auto mb-6" />
            <h3 className="text-xl font-black font-heading text-slate-900 mb-2 tracking-tight uppercase tracking-widest text-xs">No Results Found</h3>
            <p className="text-slate-500 font-medium">Try broadening your search or resetting the filters.</p>
            <Button
              variant="link"
              className="mt-4 text-primary font-bold"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedAvailability('all');
                setUserLocation(null);
              }}
            >
              Reset All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkersPage;
