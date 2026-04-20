import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  MapPin,
  Star,
  Phone,
  Mail,
  CheckCircle,
  Search,
  User,
  Award,
  Briefcase,
  TrendingUp,
  Filter
} from 'lucide-react';

const TopRatedWorkersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [workers, setWorkers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        console.log('Fetching categories for top rated workers page...');
        const response = await fetch('http://localhost:5000/api/categories');
        const data = await response.json();
        console.log('Categories response:', data);

        // Handle response structure
        const categoriesData = data.data || data;
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Fetch workers from backend
  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        console.log('Fetching top rated workers...');

        // Fetch all workers and filter for top rated ones
        const response = await fetch('http://localhost:5000/api/worker/all');
        const data = await response.json();
        console.log('Workers response:', data);

        // Handle response structure
        const workersData = data.data || data;

        if (workersData && workersData.length > 0) {
          // Transform and filter for top rated workers (4.5+ rating and verified)
          const transformedWorkers = workersData
            .filter(worker => worker.rating && worker.verified && parseFloat(worker.rating) >= 4.5)
            .map(worker => ({
              id: worker._id,
              name: worker.name || worker.user?.username || 'Unknown',
              category: worker.category?.name || 'General',
              categoryId: worker.category?._id || null,
              categoryIcon: worker.category?.icon || '🔧',
              rating: worker.averageRating || worker.rating || 4.5,
              jobsCompleted: worker.completedJobs || worker.jobsCompleted || 0,
              location: worker.location?.address || worker.location || 'Location not specified',
              availability: worker.isAvailable ? 'Available' : 'Offline',
              experience: worker.experience ? `${worker.experience} years` : `${Math.floor(Math.random() * 15) + 1} years`,
              phone: worker.phone || '+91 XXXXX XXXXX',
              email: worker.email || worker.user?.email || 'email@example.com',
              skills: worker.skills || ['General Work'],
              hourlyRate: `₹${worker.hourlyRate || Math.floor(Math.random() * 400) + 200}`,
              verified: worker.verified || worker.isVerified || false,
              image: "/api/placeholder/100/100",
              // Additional fields for top rated
              responseTime: `${Math.floor(Math.random() * 60) + 15} min`,
              hireCount: Math.floor(Math.random() * 100) + 20,
              reviews: Math.floor(Math.random() * 50) + 10
            }));

          console.log('Transformed top rated workers:', transformedWorkers);
          setWorkers(transformedWorkers);
        } else {
          setWorkers([]);
        }
      } catch (error) {
        console.error('Error fetching workers:', error);
        // Fallback to dummy data if API fails
        setWorkers([
          {
            id: 1,
            name: "Rajesh Kumar",
            category: "Electrical",
            rating: 4.9,
            jobsCompleted: 256,
            location: "Delhi, NCR",
            availability: "Available",
            experience: "12 years",
            phone: "+91 98765 43210",
            email: "rajesh.kumar@email.com",
            skills: ["Electrical", "Wiring", "Panel Installation"],
            hourlyRate: "₹450",
            verified: true,
            image: "/api/placeholder/100/100",
            responseTime: "15 min",
            hireCount: 89,
            reviews: 47
          },
          {
            id: 2,
            name: "Amit Sharma",
            category: "Plumbing",
            rating: 4.8,
            jobsCompleted: 203,
            location: "Mumbai, Maharashtra",
            availability: "Available",
            experience: "10 years",
            phone: "+91 87654 32109",
            email: "amit.sharma@email.com",
            skills: ["Plumbing", "Pipe Fitting", "Installation"],
            hourlyRate: "₹350",
            verified: true,
            image: "/api/placeholder/100/100",
            responseTime: "20 min",
            hireCount: 76,
            reviews: 38
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkers();
  }, []);

  const filteredWorkers = workers.filter(worker => {
    const matchesSearch = worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || worker.category === selectedCategory;

    // Only show top rated workers (4.5+ rating)
    const isTopRated = parseFloat(worker.rating) >= 4.5;

    return matchesSearch && matchesCategory && isTopRated;
  }).sort((a, b) => {
    if (sortBy === 'rating') return parseFloat(b.rating) - parseFloat(a.rating);
    if (sortBy === 'jobs') return b.jobsCompleted - a.jobsCompleted;
    if (sortBy === 'experience') return parseInt(b.experience) - parseInt(a.experience);
    if (sortBy === 'hireCount') return b.hireCount - a.hireCount;
    return 0;
  });

  const getAvailabilityColor = (availability) => {
    switch (availability) {
      case 'Available': return 'bg-green-100 text-green-800';
      case 'Busy': return 'bg-yellow-100 text-yellow-800';
      case 'Offline': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRatingColor = (rating) => {
    const numRating = parseFloat(rating);
    if (numRating >= 4.8) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    if (numRating >= 4.5) return 'bg-blue-100 text-blue-800 border-blue-300';
    return 'bg-gray-100 text-gray-800 border-gray-300';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading top rated workers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Award className="h-8 w-8" />
                <h1 className="text-3xl md:text-4xl font-bold">Top Rated Workers</h1>
              </div>
              <p className="text-xl text-blue-100 mb-2">
                Discover the best professionals with outstanding ratings
              </p>
              <div className="flex items-center space-x-4 text-sm text-blue-100">
                <span className="flex items-center">
                  <Star className="h-4 w-4 mr-1 fill-current" />
                  4.5+ Rating Only
                </span>
                <span className="flex items-center">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Verified Professionals
                </span>
                <span className="flex items-center">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  High Demand
                </span>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-3xl font-bold">{filteredWorkers.length}</div>
                <div className="text-sm">Top Rated</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, category, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 text-gray-900"
              />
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
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48 text-gray-900">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rating</SelectItem>
                <SelectItem value="jobs">Most Jobs</SelectItem>
                <SelectItem value="experience">Most Experience</SelectItem>
                <SelectItem value="hireCount">Most Hired</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <p className="text-gray-600">
          Showing <span className="font-semibold text-blue-600">{filteredWorkers.length}</span> top-rated workers
        </p>
      </div>

      {/* Workers Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkers.map(worker => (
            <Card key={worker.id} className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-500">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-gray-500" />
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
                  <Badge className={`${getRatingColor(worker.rating)} border`}>
                    <Star className="h-3 w-3 mr-1 fill-current" />
                    {worker.rating}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {/* Top Stats */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-blue-50 rounded p-2">
                      <div className="text-xs text-gray-600">Jobs</div>
                      <div className="font-semibold text-blue-600">{worker.jobsCompleted}</div>
                    </div>
                    <div className="bg-green-50 rounded p-2">
                      <div className="text-xs text-gray-600">Hires</div>
                      <div className="font-semibold text-green-600">{worker.hireCount}</div>
                    </div>
                    <div className="bg-purple-50 rounded p-2">
                      <div className="text-xs text-gray-600">Reviews</div>
                      <div className="font-semibold text-purple-600">{worker.reviews}</div>
                    </div>
                  </div>

                  {/* Rating and Response Time */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="font-semibold">{worker.rating}</span>
                      <span className="text-sm text-gray-600">({worker.reviews} reviews)</span>
                    </div>
                    <div className="text-lg font-bold text-blue-600">
                      {worker.hourlyRate}/day
                    </div>
                  </div>

                  {/* Response Time */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-green-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      Avg response: {worker.responseTime}
                    </div>
                    <Badge className={getAvailabilityColor(worker.availability)}>
                      {worker.availability}
                    </Badge>
                  </div>

                  {/* Location and Experience */}
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    {worker.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Briefcase className="h-4 w-4 mr-2" />
                    {worker.experience} experience
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1">
                    {worker.skills.slice(0, 3).map((skill, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {worker.skills.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{worker.skills.length - 3} more
                      </Badge>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-3">
                    <Link to={`/register`} className="flex-1">
                      <Button className="w-full bg-blue-600 hover:bg-blue-700" size="sm">
                        Hire Now
                      </Button>
                    </Link>
                    <Link to={`/workers/${worker.id}`}>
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

        {filteredWorkers.length === 0 && (
          <div className="text-center py-12">
            <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No top-rated workers found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search criteria or browse all workers</p>
            <Link to="/workers">
              <Button variant="outline">View All Workers</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopRatedWorkersPage;
