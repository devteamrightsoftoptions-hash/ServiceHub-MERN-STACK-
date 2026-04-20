import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  CalendarIcon, SearchIcon, ArrowRightIcon, HistoryIcon,
  CheckCircle2Icon, ClockIcon, WalletIcon, TrendingUpIcon,
  StarIcon, ZapIcon, BriefcaseIcon, UserIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';

export default function UserHome() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { toast } = useToast();
  const [greeting, setGreeting] = useState('');
  const [greetEmoji, setGreetEmoji] = useState('👋');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const hour = new Date().getHours();
    if (hour < 12) { setGreeting('Good Morning'); setGreetEmoji('☀️'); }
    else if (hour < 17) { setGreeting('Good Afternoon'); setGreetEmoji('🌤️'); }
    else { setGreeting('Good Evening'); setGreetEmoji('🌙'); }
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/worker/jobs?role=customer', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      if (data.success) setBookings(data.data);
    } catch {
      toast({ title: 'Sync Error', description: 'Could not load dashboard data.', variant: 'destructive' });
    } finally { setLoading(false); }
  };

  const activeBookings = bookings.filter(b => ['Pending', 'Accepted', 'Confirmed', 'Work In Progress'].includes(b.status));
  const completedBookings = bookings.filter(b => ['Completed', 'Reviewed'].includes(b.status));
  const totalSpent = bookings.reduce((acc, b) => {
    let s = 0;
    if (b.paymentInfo?.advanceStatus === 'Paid') s += b.paymentInfo.advanceAmount || 0;
    if (b.paymentInfo?.balanceStatus === 'Paid') s += b.paymentInfo.balanceAmount || 0;
    return acc + s;
  }, 0);

  const STATUS_DOT = {
    Completed: 'bg-emerald-400', Reviewed: 'bg-emerald-400',
    Accepted: 'bg-blue-400', 'Work In Progress': 'bg-violet-400',
    Pending: 'bg-amber-400', Cancelled: 'bg-red-400',
  };

  const quickLinks = [
    { label: 'Book a Service', icon: CalendarIcon, color: 'bg-indigo-500', path: '/user/search' },
    { label: 'My Bookings', icon: BriefcaseIcon, color: 'bg-emerald-500', path: '/user/history' },
    { label: 'My Reviews', icon: StarIcon, color: 'bg-amber-500', path: '/user/reviews' },
    { label: 'My Profile', icon: UserIcon, color: 'bg-violet-500', path: '/user/profile' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* ── Greeting Header ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white rounded-3xl border border-slate-100 shadow-sm px-8 py-6">
        <div className="space-y-1">
          <p className="text-xs font-black uppercase tracking-widest text-slate-400">Dashboard</p>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            {greeting} {greetEmoji}, <span className="text-indigo-600">{user?.username || 'there'}</span>
          </h1>
          <p className="text-sm text-slate-500">Here's a summary of your account today.</p>
        </div>
        <Button
          onClick={() => navigate('/user/search')}
          className="h-11 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold gap-2 shadow-lg shadow-indigo-100"
        >
          <SearchIcon className="w-4 h-4" /> Find a Professional
        </Button>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Bookings', value: bookings.length, icon: CalendarIcon, color: 'bg-indigo-500', sub: 'all time' },
          { label: 'Active Jobs', value: activeBookings.length, icon: ClockIcon, color: 'bg-amber-500', sub: 'ongoing now' },
          { label: 'Completed', value: completedBookings.length, icon: CheckCircle2Icon, color: 'bg-emerald-500', sub: 'services done' },
          { label: 'Total Spent', value: `₹${totalSpent}`, icon: WalletIcon, color: 'bg-violet-500', sub: 'payments made' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 flex flex-col gap-4 hover:shadow-md transition-shadow group">
            <div className={`w-11 h-11 rounded-2xl ${s.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
              <s.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{s.label}</p>
              <p className="text-2xl font-black text-slate-900 tracking-tight">{s.value}</p>
              <p className="text-xs text-slate-400 font-medium mt-0.5">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ── Recent Activity ── */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-50">
            <div>
              <h2 className="font-black text-slate-900">Recent Activity</h2>
              <p className="text-xs text-slate-400 mt-0.5">Your latest bookings</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/user/history')} className="text-indigo-600 font-bold text-xs gap-1 hover:bg-indigo-50 rounded-xl">
              View All <ArrowRightIcon className="w-3 h-3" />
            </Button>
          </div>

          <div className="divide-y divide-slate-50">
            {loading ? (
              <div className="py-16 flex flex-col items-center gap-3 text-slate-300">
                <div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-500 rounded-full animate-spin" />
                <p className="text-xs font-medium">Loading…</p>
              </div>
            ) : bookings.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <HistoryIcon className="w-10 h-10 text-slate-100 mx-auto" />
                <p className="text-sm font-bold text-slate-600">No bookings yet</p>
                <p className="text-xs text-slate-400">Your activity will appear here once you book a service.</p>
                <Button size="sm" onClick={() => navigate('/user/search')} className="rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white mt-2">
                  Book Your First Service
                </Button>
              </div>
            ) : (
              bookings.slice(0, 6).map((b, i) => (
                <div key={i} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/60 transition-colors cursor-pointer" onClick={() => navigate('/user/history')}>
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-2xl overflow-hidden bg-slate-100">
                      <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${b.workerName || b.worker?.name}`} className="w-full h-full object-cover" alt="" />
                    </div>
                    <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white ${STATUS_DOT[b.status] || 'bg-slate-300'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 text-sm truncate">{b.worker?.name || b.workerName || 'Professional'}</p>
                    <p className="text-xs text-slate-400">{b.category} · {b.date ? new Date(b.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—'}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-slate-900">₹{b.price}</p>
                    <p className={`text-[10px] font-bold capitalize ${['Completed', 'Reviewed'].includes(b.status) ? 'text-emerald-600' : 'text-slate-400'}`}>{b.status}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ── Right Sidebar ── */}
        <div className="space-y-4">

          {/* Quick Links */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 space-y-3">
            <p className="text-xs font-black uppercase tracking-widest text-slate-400 px-1">Quick Links</p>
            {quickLinks.map((ql, i) => (
              <button
                key={i}
                onClick={() => navigate(ql.path)}
                className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 transition-colors group text-left"
              >
                <div className={`w-9 h-9 rounded-xl ${ql.color} flex items-center justify-center text-white group-hover:scale-105 transition-transform shrink-0`}>
                  <ql.icon className="w-4 h-4" />
                </div>
                <span className="font-semibold text-sm text-slate-700 group-hover:text-indigo-600 transition-colors">{ql.label}</span>
                <ArrowRightIcon className="w-3.5 h-3.5 text-slate-300 ml-auto group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all" />
              </button>
            ))}
          </div>

          {/* Dark CTA */}
          <div className="bg-slate-900 rounded-3xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/20 rounded-full blur-2xl" />
            <div className="relative space-y-4">
              <div className="w-11 h-11 bg-white/10 rounded-2xl flex items-center justify-center">
                <ZapIcon className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h3 className="font-black text-lg tracking-tight">Need Help Fast?</h3>
                <p className="text-sm text-slate-400 mt-1 leading-relaxed">Browse 2,500+ verified professionals and book instantly.</p>
              </div>
              <Button onClick={() => navigate('/user/search')} className="w-full rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-10 gap-2">
                <SearchIcon className="w-4 h-4" /> Search Now
              </Button>
            </div>
          </div>

          {/* Stats summary */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Your Score</p>
              <StarIcon className="w-4 h-4 fill-amber-400 text-amber-400" />
            </div>
            <div className="flex items-end gap-2">
              <p className="text-3xl font-black text-slate-900">4.9</p>
              <p className="text-xs text-slate-400 mb-1 font-medium">avg rating given</p>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-1.5 flex-1 rounded-full bg-indigo-500" />)}
            </div>
            <Button variant="outline" size="sm" onClick={() => navigate('/user/reviews')} className="w-full rounded-xl text-xs font-bold border-slate-100 hover:border-indigo-200 hover:text-indigo-600">
              View My Reviews
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
