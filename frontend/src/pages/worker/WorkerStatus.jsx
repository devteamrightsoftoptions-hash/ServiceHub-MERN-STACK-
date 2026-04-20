import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useWorkerStore } from '@/stores/workerStore';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';
import { 
  BanknoteIcon, 
  BriefcaseIcon, 
  StarIcon, 
  WifiIcon, 
  ClockIcon, 
  ShieldCheck,
  Zap,
  Award,
  ChevronRight,
  MessageSquare,
  Activity,
  UserIcon,
  Settings,
  MoreVertical
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function WorkerStatus() {
  const { toast } = useToast();
  const { user } = useAuthStore();
  const {
    availabilityStatus,
    jobRequests,
    setAvailability,
    fetchJobs,
    fetchProfile,
    completedJobsCount,
    earnings,
    rating,
    profile,
    reviews
  } = useWorkerStore();

  const [isLive, setIsLive] = useState(availabilityStatus === 'Available');

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchJobs();
    fetchProfile();
  }, [fetchJobs, fetchProfile]);

  useEffect(() => {
    setIsLive(availabilityStatus === 'Available');
  }, [availabilityStatus]);

  const handleToggleStatus = (checked) => {
    const newStatus = checked ? 'Available' : 'Offline';
    setAvailability(newStatus);
    setIsLive(checked);
    toast({
      title: checked ? "Online Now" : "Currently Offline",
      description: checked ? "You are now visible to clients in your service area." : "You've taken a break and are hidden from search.",
      className: checked ? "bg-success text-white" : "bg-slate-900 text-white"
    });
  };

  const pendingJobs = jobRequests.filter((job) => job.status === 'pending').length;
  
  // Rating breakdown calculation
  const ratingCounts = [0, 0, 0, 0, 0];
  reviews?.forEach(rev => {
    if (rev.rating >= 1 && rev.rating <= 5) {
      ratingCounts[5 - rev.rating]++;
    }
  });
  const maxReviews = Math.max(...ratingCounts) || 1;

  return (
    <div className="max-w-[1600px] mx-auto space-y-12 pb-24 animate-in fade-in duration-1000 px-4 md:px-8 pt-8">
      {/* Dynamic Command Bar */}
      <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="relative group">
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-primary to-blue-500 rounded-[2rem] blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
            <Avatar className="w-24 h-24 rounded-[2rem] border-4 border-white shadow-2xl relative z-10 transition-transform group-hover:scale-105">
              <AvatarFallback className="bg-slate-900 text-white text-3xl font-black">{profile?.name?.charAt(0) || user?.username?.charAt(0) || 'W'}</AvatarFallback>
            </Avatar>
            {isLive && (
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-success rounded-full border-4 border-white flex items-center justify-center z-20 shadow-lg">
                <WifiIcon className="w-3.5 h-3.5 text-white animate-pulse" />
              </div>
            )}
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-black tracking-tight text-slate-900 leading-none">{profile?.name || user?.username}</h1>
              <Badge className="bg-primary/10 text-primary border-none text-[10px] font-black uppercase tracking-widest px-3 py-1.5">Elite Partner</Badge>
            </div>
            <p className="text-slate-400 font-bold text-sm tracking-wide uppercase">Worker Dashboard • {profile?.categories?.[0]?.name || 'Professional Service'}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 bg-white/50 backdrop-blur-xl p-3 rounded-[2.5rem] border border-white shadow-xl shadow-slate-200/50">
          <div className={`flex items-center gap-4 px-8 py-4 rounded-[2rem] transition-all duration-500 ${isLive ? 'bg-success text-white shadow-2xl shadow-success/30' : 'bg-slate-100 text-slate-400'}`}>
             <div className="flex flex-col">
               <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-60">Visibility Status</span>
               <span className="text-sm font-black uppercase tracking-widest">{isLive ? 'Online & Indexed' : 'Mode: Invisible'}</span>
             </div>
             <Switch 
               checked={isLive} 
               onCheckedChange={handleToggleStatus} 
               className="data-[state=checked]:bg-white data-[state=unchecked]:bg-slate-300" 
             />
          </div>
          <div className="h-10 w-px bg-slate-200 mx-2 hidden md:block" />
          <Button variant="ghost" size="icon" className="w-14 h-14 rounded-2xl hover:bg-white hover:shadow-lg text-slate-400 hover:text-primary transition-all">
            <Settings className="w-6 h-6" />
          </Button>
          <Button variant="ghost" size="icon" className="w-14 h-14 rounded-2xl hover:bg-white hover:shadow-lg text-slate-400 hover:text-primary transition-all">
            <MoreVertical className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Main Stats Infrastructure */}
      <div className="grid grid-cols-1 md:grid-cols-1 gap-8 max-w-sm">
        <Card className="group border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden hover:-translate-y-2 transition-all duration-500">
          <CardContent className="p-10 relative">
             <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-600 to-blue-500 opacity-[0.03] group-hover:opacity-[0.08] rounded-full -mr-12 -mt-12 transition-all" />
             <div className="flex justify-between items-start mb-10">
               <div className="p-4 bg-gradient-to-br from-indigo-600 to-blue-500 text-white rounded-2xl shadow-xl shadow-slate-900/10">
                 <BanknoteIcon className="w-6 h-6" />
               </div>
               <Badge className="bg-slate-50 text-slate-600 border border-slate-100 rounded-lg text-[9px] font-black uppercase tracking-widest">+12.4%</Badge>
             </div>
             <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">Platform Revenue</p>
             <h3 className="text-4xl font-black font-heading text-slate-900 tracking-tighter">
               rs {earnings?.toLocaleString()}
             </h3>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-1 gap-10">
        {/* Rating and Reputation Matrix */}
        <div className="xl:col-span-1 space-y-10">
          <Card className="border-none shadow-2xl bg-white rounded-[3.5rem] overflow-hidden lg:flex">
             <div className="lg:w-1/3 bg-slate-950 p-12 text-white flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary rounded-full blur-[100px] opacity-20 -mr-20 -mt-20" />
                <div className="relative z-10 space-y-8">
                  <Badge className="bg-white/10 text-white border-none text-[9px] font-black uppercase tracking-widest mb-4">Overall Performance</Badge>
                  <div className="space-y-2">
                    <h2 className="text-8xl font-black font-heading tracking-tighter leading-none">{rating?.toFixed(1) || '0.0'}</h2>
                    <div className="flex items-center gap-1">
                      {[1,2,3,4,5].map(s => (
                        <StarIcon key={s} className={`w-5 h-5 ${s <= Math.round(rating) ? 'fill-yellow-500 text-yellow-500' : 'text-white/10'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-white/40 font-bold text-sm">Summary of {reviews?.length || 0} client reviews.</p>
                </div>
                
                <div className="space-y-4 pt-12">
                   {[5,4,3,2,1].map((s, idx) => (
                     <div key={s} className="flex items-center gap-4 group/row">
                        <span className="text-[10px] font-black text-white/40 w-4">{s}</span>
                        <div className="h-2 flex-1 bg-white/5 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-primary to-blue-500 rounded-full transition-all duration-1000" 
                            style={{ width: `${(ratingCounts[idx] / maxReviews) * 100}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-black text-white/20 w-8 text-right">{ratingCounts[idx]}</span>
                     </div>
                   ))}
                </div>
             </div>

             <div className="lg:w-2/3 p-12">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-black font-heading tracking-tight text-slate-900">What Clients Say</h3>
                  <Button variant="ghost" className="text-[10px] font-black uppercase tracking-[0.2em] text-primary gap-2 h-10 px-6 rounded-xl hover:bg-primary/5">
                    View All Feedback <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-8 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
                   {reviews?.length > 0 ? (
                     reviews.map((rev, i) => (
                       <div key={i} className="group relative p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 text-left">
                          <div className="flex items-start justify-between mb-6">
                            <div className="flex items-center gap-4">
                              <Avatar className="w-12 h-12 rounded-xl ring-4 ring-white shadow-lg">
                                <AvatarFallback className="bg-primary text-white font-black">{rev.userId?.username?.charAt(0) || 'U'}</AvatarFallback>
                              </Avatar>
                              <div className="text-left">
                                <p className="font-black text-slate-900">{rev.userId?.username || 'Client Anonymous'}</p>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{new Date(rev.createdAt).toLocaleDateString()}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 p-2 bg-white rounded-lg shadow-sm">
                               <StarIcon className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                               <span className="text-xs font-black">{rev.rating}.0</span>
                            </div>
                          </div>
                          <p className="text-slate-600 font-medium italic leading-relaxed">"{rev.review}"</p>
                       </div>
                     ))
                   ) : (
                     <div className="py-20 text-center space-y-4">
                        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto opacity-50">
                          <MessageSquare className="w-10 h-10 text-slate-300" />
                        </div>
                        <p className="font-black text-lg text-slate-400 uppercase tracking-widest">No Feedback Yet</p>
                     </div>
                   )}
                </div>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
