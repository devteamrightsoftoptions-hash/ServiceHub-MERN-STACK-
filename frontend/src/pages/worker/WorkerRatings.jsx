
import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Star,
  MessageCircle,
  TrendingUp,
  Users,
  Calendar,
  Activity,
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle,
  Zap,
  Briefcase,
  Settings as SettingsIcon,
  Award
} from 'lucide-react';
import WorkerChatDashboard from '@/components/WorkerChatDashboard';
import WorkerReviewsDashboard from '@/components/WorkerReviewsDashboard';
import { useWorkerStore } from '@/stores/workerStore';
import { useAuthStore } from '@/stores/authStore';

const WorkerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { profile, rating, completedJobsCount, jobRequests, fetchJobs, fetchProfile, availabilityStatus, setAvailability } = useWorkerStore();
  const { user } = useAuthStore();

  useEffect(() => {
    fetchProfile();
    fetchJobs();
  }, [fetchProfile, fetchJobs]);

  const earnings = useMemo(() => {
    return jobRequests
      .filter(j => j.status === 'completed')
      .reduce((acc, current) => acc + (current.price || 0), 0);
  }, [jobRequests]);

  const pendingCount = jobRequests.filter(j => j.status === 'pending').length;

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12 animate-in fade-in duration-700">
      {/* Dynamic Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2rem] shadow-sm border border-border/50">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-3xl font-black text-primary border-2 border-primary/20 overflow-hidden shadow-inner">
              {user?.username?.charAt(0) || 'W'}
              {/* Visual Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent pointer-events-none" />
            </div>
            <div className={`absolute -bottom-1 -right-1 w-6 h-6 border-4 border-white rounded-full shadow-lg ${availabilityStatus === 'Available' ? 'bg-success' :
              availabilityStatus === 'Busy' ? 'bg-warning' : 'bg-gray-400'
              }`} />
          </div>
          <div>
            <h1 className="text-4xl font-heading font-black tracking-tight text-foreground">
              Welcome back, <span className="text-primary">{user?.username || 'Partner'}</span>
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <Badge className={`${availabilityStatus === 'Available' ? 'bg-success/10 text-success' :
                availabilityStatus === 'Busy' ? 'bg-warning/10 text-warning' : 'bg-muted text-muted-foreground'
                } border-none font-bold px-3 py-1 rounded-lg`}>
                {availabilityStatus}
              </Badge>
              <span className="text-muted-foreground font-medium flex items-center gap-1">
                <Star className="w-4 h-4 text-warning fill-warning" /> {rating || '5.0'} Rating
              </span>
              <span className="text-muted-foreground font-medium">• {profile?.category?.name || 'Professional'}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="h-12 px-6 rounded-2xl border-border/50 hover:bg-secondary/50 font-bold">
            View Public Profile
          </Button>
          <Button
            className={`h-12 px-8 rounded-2xl shadow-xl transition-all font-bold ${availabilityStatus === 'Available'
              ? 'bg-destructive/10 text-destructive hover:bg-destructive hover:text-white shadow-destructive/10'
              : 'bg-primary text-white shadow-primary/20 hover:scale-105'
              }`}
            onClick={() => setAvailability(availabilityStatus === 'Available' ? 'Offline' : 'Available')}
          >
            {availabilityStatus === 'Available' ? 'Go Offline' : 'Go Online'}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full space-y-8">
        <div className="flex justify-center">
          <TabsList className="bg-white/50 backdrop-blur-md p-1.5 rounded-2xl border border-border/50 h-auto gap-2">
           
            <TabsTrigger value="chat" className="rounded-xl px-8 py-3 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-lg font-bold transition-all duration-300">
              Messages
            </TabsTrigger>
            <TabsTrigger value="reviews" className="rounded-xl px-8 py-3 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-lg font-bold transition-all duration-300">
              Reviews
            </TabsTrigger>
           
          </TabsList>
        </div>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-none shadow-xl bg-gradient-to-br from-primary to-primary/80 text-white rounded-[2rem] p-4 overflow-hidden relative group">
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-700" />
              <CardHeader className="pb-2">
                <CardTitle className="text-white/80 text-sm font-bold uppercase tracking-widest">Total Earnings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <h3 className="text-4xl font-black font-heading tracking-tighter">₹{earnings.toLocaleString()}</h3>
                  <div className="p-3 bg-white/20 rounded-2xl"><DollarSign className="w-6 h-6" /></div>
                </div>
                <p className="text-[10px] font-bold text-white/60 mt-4 flex items-center gap-1 uppercase tracking-wider">
                  <TrendingUp className="w-3 h-3" /> +14% from last week
                </p>
              </CardContent>
            </Card>

           

           

            
          </div>
        </TabsContent>

        {/* Chat Tab */}
        <TabsContent value="chat" className="animate-in slide-in-from-bottom-4 duration-500">
          <WorkerChatDashboard />
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="animate-in slide-in-from-bottom-4 duration-500">
          <WorkerReviewsDashboard />
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="animate-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="md:col-span-2 p-8 rounded-[2.5rem] border-none shadow-2xl bg-white">
              <h3 className="text-2xl font-black font-heading flex items-center gap-3 mb-8">
                <Activity className="text-primary w-6 h-6" /> Profile Visit Trends
              </h3>
              <div className="h-64 flex items-end gap-2 px-4 pb-4">
                {[40, 60, 45, 80, 55, 90, 75].map((h, i) => (
                  <div key={i} className="flex-1 bg-primary/10 rounded-t-xl relative group">
                    <div
                      style={{ height: `${h}%` }}
                      className="absolute bottom-0 inset-x-0 bg-primary rounded-t-xl group-hover:bg-primary/80 transition-all duration-500"
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-4">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </Card>

            <div className="space-y-6">
              <Card className="p-8 rounded-[2.5rem] border-none shadow-xl bg-primary text-white text-center space-y-4">
                <Award className="w-12 h-12 mx-auto text-white/40 mb-2" />
                <h4 className="text-xl font-black font-heading leading-tight">Top Performer Program</h4>
                <p className="text-xs text-white/60 font-medium">Top workers receive special benefits and 0% commission on weekends.</p>
                <div className="pt-4">
                  <Button className="w-full bg-white text-primary rounded-xl font-black hover:bg-white/90">Apply Path</Button>
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default WorkerDashboard;
