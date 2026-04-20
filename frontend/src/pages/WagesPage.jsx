import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrendingUp,TrendingDown,MapPin,Clock,Calendar,DollarSign,BarChart3,Users,Search,Filter,
  Info,
  Star,
  Award,
  Briefcase,
  Building,
  Home,
  Car
} from 'lucide-react';

const WagesPage = () => {
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedExperience, setSelectedExperience] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const cities = [
    'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Pune', 
    'Hyderabad', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur'
  ];

  const categories = [
    'Electrician', 'Plumber', 'Carpenter', 'Painter', 'Mason', 
    'Welder', 'Mechanic', 'Helper', 'Gardener', 'Cleaner'
  ];

  const experienceLevels = [
    { value: 'beginner', label: 'Beginner (0-2 years)' },
    { value: 'intermediate', label: 'Intermediate (2-5 years)' },
    { value: 'experienced', label: 'Experienced (5-10 years)' },
    { value: 'expert', label: 'Expert (10+ years)' }
  ];

  const wageData = [
    {
      id: 1,
      category: "Electrician",
      city: "Delhi",
      experience: "experienced",
      dailyWage: 2800,
      hourlyWage: 350,
      monthlyWage: 67200,
      demandLevel: "High",
      trend: "up",
      trendPercentage: 12,
      skills: ["Wiring", "Panel Installation", "Maintenance"],
      workingHours: 8,
      overtimeRate: 450,
      benefits: ["Provident Fund", "Insurance", "Transport Allowance"]
    },
    {
      id: 2,
      category: "Plumber",
      city: "Mumbai",
      experience: "experienced",
      dailyWage: 2400,
      hourlyWage: 300,
      monthlyWage: 57600,
      demandLevel: "High",
      trend: "up",
      trendPercentage: 8,
      skills: ["Pipe Fitting", "Installation", "Repair"],
      workingHours: 8,
      overtimeRate: 380,
      benefits: ["Provident Fund", "Insurance"]
    },
    {
      id: 3,
      category: "Carpenter",
      city: "Bangalore",
      experience: "intermediate",
      dailyWage: 2560,
      hourlyWage: 320,
      monthlyWage: 61440,
      demandLevel: "Medium",
      trend: "stable",
      trendPercentage: 0,
      skills: ["Furniture Making", "Woodwork", "Repair"],
      workingHours: 8,
      overtimeRate: 400,
      benefits: ["Provident Fund"]
    },
    {
      id: 4,
      category: "Painter",
      city: "Chennai",
      experience: "beginner",
      dailyWage: 2000,
      hourlyWage: 250,
      monthlyWage: 48000,
      demandLevel: "Medium",
      trend: "down",
      trendPercentage: -5,
      skills: ["Wall Painting", "Texture", "Polish"],
      workingHours: 8,
      overtimeRate: 320,
      benefits: ["Insurance"]
    },
    {
      id: 5,
      category: "Mason",
      city: "Kolkata",
      experience: "expert",
      dailyWage: 2240,
      hourlyWage: 280,
      monthlyWage: 53760,
      demandLevel: "High",
      trend: "up",
      trendPercentage: 15,
      skills: ["Construction", "Brick Work", "Plastering"],
      workingHours: 8,
      overtimeRate: 350,
      benefits: ["Provident Fund", "Insurance", "Housing Allowance"]
    },
    {
      id: 6,
      category: "Welder",
      city: "Pune",
      experience: "experienced",
      dailyWage: 3040,
      hourlyWage: 380,
      monthlyWage: 72960,
      demandLevel: "Medium",
      trend: "up",
      trendPercentage: 10,
      skills: ["Arc Welding", "MIG Welding", "Fabrication"],
      workingHours: 8,
      overtimeRate: 480,
      benefits: ["Provident Fund", "Insurance", "Risk Allowance"]
    },
    {
      id: 7,
      category: "Mechanic",
      city: "Hyderabad",
      experience: "intermediate",
      dailyWage: 2560,
      hourlyWage: 320,
      monthlyWage: 61440,
      demandLevel: "High",
      trend: "up",
      trendPercentage: 18,
      skills: ["Vehicle Repair", "Maintenance", "Diagnostics"],
      workingHours: 8,
      overtimeRate: 400,
      benefits: ["Provident Fund", "Insurance", "Tool Allowance"]
    },
    {
      id: 8,
      category: "Helper",
      city: "Ahmedabad",
      experience: "beginner",
      dailyWage: 1600,
      hourlyWage: 200,
      monthlyWage: 38400,
      demandLevel: "High",
      trend: "stable",
      trendPercentage: 2,
      skills: ["General Labor", "Assistance", "Loading"],
      workingHours: 8,
      overtimeRate: 250,
      benefits: ["Insurance"]
    },
    {
      id: 9,
      category: "Gardener",
      city: "Jaipur",
      experience: "intermediate",
      dailyWage: 1760,
      hourlyWage: 220,
      monthlyWage: 42240,
      demandLevel: "Low",
      trend: "down",
      trendPercentage: -3,
      skills: ["Landscaping", "Garden Maintenance", "Plants"],
      workingHours: 8,
      overtimeRate: 280,
      benefits: ["Insurance"]
    },
    {
      id: 10,
      category: "Cleaner",
      city: "Lucknow",
      experience: "beginner",
      dailyWage: 1440,
      hourlyWage: 180,
      monthlyWage: 34560,
      demandLevel: "Medium",
      trend: "up",
      trendPercentage: 6,
      skills: ["House Cleaning", "Office Cleaning", "Maintenance"],
      workingHours: 8,
      overtimeRate: 230,
      benefits: ["Insurance"]
    }
  ];

  const cityAverages = cities.map(city => {
    const cityData = wageData.filter(w => w.city === city);
    if (cityData.length === 0) return { city, avgDailyWage: 0, avgHourlyWage: 0 };
    
    const avgDaily = cityData.reduce((sum, w) => sum + w.dailyWage, 0) / cityData.length;
    const avgHourly = cityData.reduce((sum, w) => sum + w.hourlyWage, 0) / cityData.length;
    
    return { 
      city, 
      avgDailyWage: Math.round(avgDaily), 
      avgHourlyWage: Math.round(avgHourly) 
    };
  }).sort((a, b) => b.avgDailyWage - a.avgDailyWage);

  const filteredWages = wageData.filter(wage => {
    const matchesCity = selectedCity === 'all' || wage.city === selectedCity;
    const matchesCategory = selectedCategory === 'all' || wage.category === selectedCategory;
    const matchesExperience = selectedExperience === 'all' || wage.experience === selectedExperience;
    const matchesSearch = wage.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         wage.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCity && matchesCategory && matchesExperience && matchesSearch;
  });

  const getDemandColor = (demand) => {
    switch(demand) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getExperienceColor = (experience) => {
    switch(experience) {
      case 'expert': return 'bg-purple-100 text-purple-800';
      case 'experienced': return 'bg-blue-100 text-blue-800';
      case 'intermediate': return 'bg-green-100 text-green-800';
      case 'beginner': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const overallAvgDaily = Math.round(wageData.reduce((sum, w) => sum + w.dailyWage, 0) / wageData.length);
  const overallAvgHourly = Math.round(wageData.reduce((sum, w) => sum + w.hourlyWage, 0) / wageData.length);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">LaborConnect Pro</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link to="/workers">
                <Button variant="outline">Workers</Button>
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
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Daily Wages Guide</h1>
            <p className="text-xl text-green-100 mb-8">
              Comprehensive wage information across cities and categories
            </p>
          </div>

          {/* Overall Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold">₹{overallAvgDaily}</div>
              <div className="text-green-100">Avg Daily Wage</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">₹{overallAvgHourly}</div>
              <div className="text-green-100">Avg Hourly Wage</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{cities.length}</div>
              <div className="text-green-100">Cities Covered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{categories.length}</div>
              <div className="text-green-100">Categories</div>
            </div>
          </div>
        </div>
      </div>

      {/* City Averages */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Average Wages by City</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {cityAverages.map((city, index) => (
            <Card key={city.city} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{city.city}</h3>
                  {index === 0 && <Badge className="bg-yellow-100 text-yellow-800">Highest</Badge>}
                </div>
                <div className="text-sm text-gray-600">
                  <div>Daily: ₹{city.avgDailyWage}</div>
                  <div>Hourly: ₹{city.avgHourlyWage}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold mb-4">Filter Wages</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search category or city..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger>
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {cities.map(city => (
                  <SelectItem key={city} value={city}>{city}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedExperience} onValueChange={setSelectedExperience}>
              <SelectTrigger>
                <SelectValue placeholder="Experience Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                {experienceLevels.map(level => (
                  <SelectItem key={level.value} value={level.value}>{level.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Wage Data */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid gap-6">
          {filteredWages.map(wage => (
            <Card key={wage.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <CardTitle className="text-xl">{wage.category}</CardTitle>
                      <Badge className={getDemandColor(wage.demandLevel)}>
                        {wage.demandLevel} Demand
                      </Badge>
                      <Badge className={getExperienceColor(wage.experience)}>
                        {wage.experience.charAt(0).toUpperCase() + wage.experience.slice(1)}
                      </Badge>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      {wage.city}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      {wage.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-600" />}
                      {wage.trend === 'down' && <TrendingDown className="h-4 w-4 text-red-600" />}
                      {wage.trend === 'stable' && <div className="h-4 w-4 bg-gray-400 rounded-full" />}
                      <span className={`text-sm font-semibold ${
                        wage.trend === 'up' ? 'text-green-600' : 
                        wage.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {wage.trendPercentage > 0 ? '+' : ''}{wage.trendPercentage}%
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6">
                  {/* Wages */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Wage Structure</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Daily:</span>
                        <span className="font-semibold">₹{wage.dailyWage}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Hourly:</span>
                        <span className="font-semibold">₹{wage.hourlyWage}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly:</span>
                        <span className="font-semibold">₹{wage.monthlyWage.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Overtime:</span>
                        <span className="font-semibold">₹{wage.overtimeRate}/hr</span>
                      </div>
                    </div>
                  </div>

                  {/* Work Details */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Work Details</h4>
                    <div className="space-y-2">
                      <div className="flex items-center text-gray-600">
                        <Clock className="h-4 w-4 mr-2" />
                        {wage.workingHours} hours/day
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        6 days/week
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Briefcase className="h-4 w-4 mr-2" />
                        {wage.experience} level
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Key Skills</h4>
                    <div className="flex flex-wrap gap-1">
                      {wage.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Benefits</h4>
                    <div className="space-y-1">
                      {wage.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-600">
                          <Award className="h-3 w-3 mr-2 text-green-600" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6 pt-6 border-t">
                  <Link to={`/workers?category=${wage.category}&city=${wage.city}`} className="flex-1">
                    <Button className="w-full">
                      Find {wage.category}s in {wage.city}
                    </Button>
                  </Link>
                  <Link to={`/register?category=${wage.category}`} className="flex-1">
                    <Button variant="outline" className="w-full">
                      Register as {wage.category}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredWages.length === 0 && (
          <div className="text-center py-12">
            <Filter className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No wage data found</h3>
            <p className="text-gray-600">Try adjusting your search criteria</p>
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="bg-blue-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <Info className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Daily Wages</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Wage Calculation</h3>
                <p className="text-sm text-gray-600">
                  Daily wages are calculated based on 8-hour work days. Overtime rates are typically 1.5x the hourly rate.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <TrendingUp className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Market Trends</h3>
                <p className="text-sm text-gray-600">
                  Wages fluctuate based on demand, season, and economic conditions. We update rates regularly.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <MapPin className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Location Impact</h3>
                <p className="text-sm text-gray-600">
                  Major metro cities typically offer higher wages due to higher cost of living and demand.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WagesPage;
