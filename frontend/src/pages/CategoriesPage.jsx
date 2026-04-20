import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Zap, Wrench, PaintBucket, Hammer, Drill, Scissors, WrenchIcon, HardHat, Brush, Package, Truck, Users, Search, Filter, TrendingUp, MapPin, Clock, ArrowLeft
} from 'lucide-react';

// Import Illustrations
import ElectricianImg from '@/assets/electrician.png';
import PlumberImg from '@/assets/plumber.png';
import PainterImg from '@/assets/painter.png';
import MasonImg from '@/assets/mason.png';
import WelderImg from '@/assets/welder.png';
import MechanicImg from '@/assets/mechanic.png';
import HelperImg from '@/assets/helper.png';

const CategoriesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSort, setSelectedSort] = useState('popular');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => {
    if (selectedSort === 'popular') return b.workerCount - a.workerCount;
    if (selectedSort === 'rating') return b.avgRating - a.avgRating;
    if (selectedSort === 'rate-low') return parseInt(a.avgHourlyRate.replace(/[₹,]/g, '')) - parseInt(b.avgHourlyRate.replace(/[₹,]/g, ''));
    if (selectedSort === 'rate-high') return parseInt(a.avgHourlyRate.replace(/[₹,]/g, '')) - parseInt(b.avgHourlyRate.replace(/[₹,]/g, ''));
    return 0;
  });

  const getDemandColor = (demand) => {
    switch (demand) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalWorkers = categories.reduce((sum, cat) => sum + cat.workerCount, 0);
  const trendingCategories = categories.filter(cat => cat.trending).length;

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/categories');
        const data = await response.json();
        if (data.success) {
          const formatted = data.data.map(cat => ({
            id: cat._id,
            name: cat.name,
            icon: cat.icon,
            description: cat.description,
            workerCount: cat.workerCount || 0,
            avgRating: 4.8,
            avgHourlyRate: "₹299",
            popularSkills: [],
            demandLevel: "High",
            trending: cat.workerCount > 10
          }));
          setCategories(formatted);
        }
      } catch (error) {
        console.error("Failed to fetch categories", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-gray-900 font-heading">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <Users className="h-6 w-6 text-white" />
            </div>
            <span>LaborConnect Pro</span>
          </Link>
          <div className="flex items-center space-x-6 text-sm font-medium text-gray-600">
            <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <Link to="/workers" className="hover:text-blue-600 transition-colors">Workers</Link>
            <Link to="/login" className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition-all shadow-md">Sign In</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section - Minimal */}
      <div className="py-20 text-center">
        <h1 className="text-5xl font-extrabold text-[#111827] mb-6 font-heading">
          Worker Categories
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto px-4">
          Education, new workers access verified good jobs and earn better wages based on skill.
        </p>
      </div>

      {/* Search Bar - Integrated Cleanly */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-xl mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all text-gray-900 placeholder:text-gray-500 shadow-sm"
            placeholder="Search categories (e.g. Electrician, Plumber)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredCategories.map(category => {
            const config = categoryImageMap[category.name] || { img: HelperImg, color: 'bg-gray-50' };
            return (
              <Link key={category.id} to={`/workers?category=${category.name}`} className="group group">
                <div className="bg-white rounded-[32px] overflow-hidden shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-2 transition-all duration-500 border border-gray-50">
                  {/* Top Illustration Half */}
                  <div className={`h-48 ${config.color} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]"></div>
                    <img 
                      src={config.img} 
                      alt={category.name} 
                      className="w-40 h-40 object-contain relative z-10 transform group-hover:scale-110 transition-transform duration-500" 
                    />
                  </div>
                  
                  {/* Bottom Text Half */}
                  <div className="p-6 text-left">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 font-heading group-hover:text-blue-600 transition-colors">
                      {category.name}
                    </h3>
                    <div className="flex items-center text-sm font-medium text-gray-400 space-x-1">
                      <span>₹{category.avgHourlyRate.replace('₹', '')} Starting</span>
                      <span>•</span>
                      <span className="flex items-center text-yellow-500">
                        {category.avgRating} <Zap className="h-3 w-3 ml-1 fill-current" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* No Categories Found */}
      {filteredCategories.length === 0 && (
        <div className="text-center py-12">
          <Filter className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No categories found</h3>
          <p className="text-gray-600">Try adjusting your search criteria</p>
        </div>
      )}

      {/* CTA Section */}
      <div className="bg-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-xl text-blue-100 mb-8">
            We're constantly adding new categories based on demand
          </p>
          <Link to="/register">
            <Button size="lg" variant="outline" className="bg-white text-blue-600 hover:bg-gray-100">
              Suggest a Category
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;
