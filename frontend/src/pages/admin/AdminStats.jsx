import { useEffect, useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Users,
  Briefcase,
  DollarSign,
  TrendingUp,
  Calendar,
  ArrowUpRight,
  Search,
  Plus,
  Bell,
  ShieldCheck,
  UserPlus,
  Activity
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const API_BASE = "http://localhost:5000/api/admin";

export default function AdminStats() {
  const [userStats, setUserStats] = useState({
    totalUsers: 0,
    totalWorkers: 0,
    totalCustomers: 0,
    verifiedWorkers: 0,
    recentUsers: [],
    growthData: []
  });

  const [bookingStats, setBookingStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    statusCounts: [],
    revenueTrend: []
  });

  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      // Fetch User Stats
      const userRes = await fetch(`${API_BASE}/users/stats`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const userData = await userRes.json();
      if (userData.success) setUserStats(userData.data);

      // Fetch Booking Stats
      const bookingRes = await fetch(`${API_BASE}/bookings/stats`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const bookingData = await bookingRes.json();
      if (bookingData.success) setBookingStats(bookingData.data);

    } catch (error) {
      console.error('Error fetching admin stats:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchData();
  }, [fetchData]);

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

  const statusPieData = bookingStats.statusCounts.map(item => ({
    name: item._id,
    value: item.count
  }));

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-heading font-extrabold text-foreground tracking-tight">
            Dashboard <span className="text-primary">Overview</span>
          </h1>
          <p className="text-muted-foreground text-lg mt-1 italic">
            Welcome back, Admin. Here's what's happening with ServiceHub today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="h-11 shadow-sm border-primary/20 hover:bg-primary/5">
            <Calendar className="w-4 h-4 mr-2" />
            Last 30 Days
          </Button>
          <Button className="h-11 shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Create Report
          </Button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            label: 'Platform Revenue',
            value: `₹${bookingStats.totalRevenue.toLocaleString()}`,
            icon: DollarSign,
            color: 'text-success',
            bg: 'bg-success/10',
            trend: '+12.5% from last month'
          },
          {
            label: 'Total Users',
            value: userStats.totalUsers,
            icon: Users,
            color: 'text-primary',
            bg: 'bg-primary/10',
            trend: '+43 new registrations'
          },
          {
            label: 'Active Bookings',
            value: bookingStats.totalBookings,
            icon: Calendar,
            color: 'text-warning',
            bg: 'bg-warning/10',
            trend: '5 pending approval'
          },
          {
            label: 'Verified Workers',
            value: `${userStats.verifiedWorkers}`,
            icon: ShieldCheck,
            color: 'text-tertiary',
            bg: 'bg-tertiary/10',
            trend: '82% total workforce'
          }
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 group overflow-hidden bg-card/50 backdrop-blur-sm">
            <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full ${stat.bg} opacity-20 group-hover:scale-150 transition-transform duration-500`} />
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                  <stat.icon className="w-6 h-6" strokeWidth={2} />
                </div>
                <Badge variant="secondary" className="bg-success/10 text-success border-none font-bold">
                  <ArrowUpRight className="w-3 h-3 mr-1" />
                  Live
                </Badge>
              </div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-3xl font-heading font-bold mt-1 tracking-tight">
                {loading ? '...' : stat.value}
              </h3>
              <p className="text-xs text-muted-foreground mt-2 flex items-center font-medium">
                <span className="text-success font-bold mr-1 italic">{stat.trend}</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Area Chart */}
        <Card className="lg:col-span-2 border-none shadow-2xl bg-card overflow-hidden">
          <CardHeader className="bg-muted/30 pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-heading font-bold">Revenue & User Growth</CardTitle>
                <CardDescription>Performance trends over the last 6 months</CardDescription>
              </div>
              <div className="flex gap-2">
                <div className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 rounded-full">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-xs font-bold text-primary italic">Revenue</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-tertiary/10 rounded-full">
                  <div className="w-2 h-2 rounded-full bg-tertiary" />
                  <span className="text-xs font-bold text-tertiary italic">Users</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={bookingStats.revenueTrend.length > 0 ? bookingStats.revenueTrend : userStats.growthData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#0d9488" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Booking Status Pie */}
        <Card className="border-none shadow-2xl bg-card overflow-hidden">
          <CardHeader className="bg-muted/30">
            <CardTitle className="text-xl font-heading font-bold">Booking Status</CardTitle>
            <CardDescription>Distribution of service states</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusPieData.length > 0 ? statusPieData : [{ name: 'Empty', value: 1 }]}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 mt-4">
              {statusPieData.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                    <span className="text-sm font-medium text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Users */}
        <Card className="border-none shadow-2xl bg-card">
          <CardHeader className="border-b border-border/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-heading font-bold">Recent Registrations</CardTitle>
                <CardDescription>New community members</CardDescription>
              </div>
              <Button variant="ghost" className="text-primary font-bold hover:bg-primary/5">View All</Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/50">
              {userStats.recentUsers.map((user, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/10 transition-colors group px-6">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10 border-2 border-primary/20 bg-background">
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">
                        {user.username?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">{user.username}</h4>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <Badge variant="outline" className={`capitalize font-bold border-none px-3 py-1 ${user.role === 'worker' ? 'bg-tertiary/10 text-tertiary' : 'bg-primary/10 text-primary'}`}>
                      {user.role}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground mt-1 italic">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions / Activity Feed */}
        <Card className="border-none shadow-2xl bg-card">
          <CardHeader className="border-b border-border/50">
            <CardTitle className="text-xl font-heading font-bold">System Health</CardTitle>
            <CardDescription>Live monitoring of platform services</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              {[
                { label: 'Worker Verification Queue', count: '5 Pending', icon: ShieldCheck, color: 'text-warning', bg: 'bg-warning/10' },
                { label: 'Unresolved Disputes', count: '0 Issues', icon: Bell, color: 'text-success', bg: 'bg-success/10' },
                { label: 'Server Status', count: '99.9% Uptime', icon: Activity, color: 'text-success', bg: 'bg-success/10' },
                { label: 'Active Sessions', count: '124 Live', icon: UserPlus, color: 'text-primary', bg: 'bg-primary/10' }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-transparent hover:border-primary/20 transition-all cursor-default group">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${item.bg} ${item.color} group-hover:scale-110 transition-transform`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground font-medium italic">System is stable</p>
                    </div>
                  </div>
                  <span className={`text-sm font-extrabold ${item.color} tracking-tighter`}>{item.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
