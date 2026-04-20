import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  CalendarIcon, ClockIcon, StarIcon, HistoryIcon, CheckCircleIcon,
  ZapIcon, AlertCircleIcon, SearchXIcon, IndianRupeeIcon, LoaderIcon,
  CreditCardIcon, TrendingUpIcon, BriefcaseIcon, ShieldCheckIcon,
  ChevronRightIcon, FilterIcon,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

/* ─── helpers ─── */
const STATUS_CFG = {
  completed: { label: 'Completed', dot: 'bg-emerald-400', badge: 'bg-emerald-50 text-emerald-700 border border-emerald-100', icon: CheckCircleIcon },
  accepted: { label: 'Confirmed', dot: 'bg-blue-400', badge: 'bg-blue-50 text-blue-700 border border-blue-100', icon: ZapIcon },
  'work in progress': { label: 'In Progress', dot: 'bg-violet-400', badge: 'bg-violet-50 text-violet-700 border border-violet-100', icon: ZapIcon },
  pending: { label: 'Pending', dot: 'bg-amber-400', badge: 'bg-amber-50 text-amber-700 border border-amber-100', icon: ClockIcon },
  cancelled: { label: 'Cancelled', dot: 'bg-red-400', badge: 'bg-red-50 text-red-600 border border-red-100', icon: AlertCircleIcon },
  rejected: { label: 'Rejected', dot: 'bg-red-400', badge: 'bg-red-50 text-red-600 border border-red-100', icon: AlertCircleIcon },
  reviewed: { label: 'Reviewed', dot: 'bg-slate-900', badge: 'bg-slate-900 text-white border-transparent', icon: StarIcon },
};

function getCfg(status) {
  return STATUS_CFG[status?.toLowerCase()] ?? { label: status, dot: 'bg-slate-300', badge: 'bg-slate-100 text-slate-500 border border-slate-100', icon: HistoryIcon };
}

function StatCard({ icon: Icon, color, label, value, sub }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex items-center gap-5 hover:shadow-md transition-shadow">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">{label}</p>
        <p className="text-2xl font-black text-slate-900 leading-tight mt-0.5">{value}</p>
        {sub && <p className="text-xs text-slate-400 font-medium mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

/* ─── main component ─── */
export default function UserHistory() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [expandedRow, setExpandedRow] = useState(null);
  const { toast } = useToast();

  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); fetchBookings(); }, []);

  const fetchBookings = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/worker/jobs?role=customer', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
      const data = await res.json();
      if (data.success) setBookings(data.data);
    } catch { toast({ title: 'Error', description: 'Could not load your bookings.', variant: 'destructive' }); }
    finally { setLoading(false); }
  };

  const openReview = (jobId) => { setSelectedJobId(jobId); setRating('5'); setComment(''); setReviewDialogOpen(true); };

  const submitReview = async () => {
    if (!selectedJobId) return;
    setSubmitting(true);
    try {
      const res = await fetch(`http://localhost:5000/api/worker/jobs/${selectedJobId}/review`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` }, body: JSON.stringify({ rating: parseInt(rating), comment }) });
      const data = await res.json();
      if (data.success) { toast({ title: '⭐ Review Submitted', description: 'Thank you!' }); setReviewDialogOpen(false); fetchBookings(); }
      else toast({ title: 'Error', description: data.message, variant: 'destructive' });
    } catch { toast({ title: 'Network Error', description: 'Could not submit review.', variant: 'destructive' }); }
    finally { setSubmitting(false); }
  };

  const handlePayment = async (jobId, type) => {
    try {
      const res = await fetch(`http://localhost:5000/api/payment/${type}/create`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` }, body: JSON.stringify({ jobId }) });
      const orderData = await res.json();
      if (!orderData.success) { toast({ title: 'Payment Error', description: orderData.message, variant: 'destructive' }); return; }
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID, amount: orderData.order.amount, currency: orderData.order.currency,
        name: 'ServiceHub', description: type === 'advance' ? '50% Advance' : 'Remaining Balance', order_id: orderData.order.id,
        handler: async (response) => {
          const vRes = await fetch(`http://localhost:5000/api/payment/${type}/verify`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` }, body: JSON.stringify({ ...response, jobId }) });
          const vData = await vRes.json();
          if (vData.success) { toast({ title: '✅ Payment Successful' }); fetchBookings(); }
          else toast({ title: 'Verification Failed', description: vData.message, variant: 'destructive' });
        },
        prefill: { name: 'User', email: 'user@servicehub.com' }, theme: { color: '#6366f1' },
      };
      new window.Razorpay(options).open();
    } catch { toast({ title: 'Payment Error', description: 'Failed to initiate payment.', variant: 'destructive' }); }
  };

  /* ─── derived stats ─── */
  const totalPaid = bookings.reduce((s, b) => s + (b.paymentInfo?.advanceAmount || 0), 0);
  const activeCount = bookings.filter(b => ['accepted', 'work in progress'].includes(b.status?.toLowerCase())).length;
  const FILTERS = ['all', 'pending', 'accepted', 'completed', 'cancelled'];
  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status?.toLowerCase() === filter);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <LoaderIcon className="w-8 h-8 animate-spin text-indigo-500" />
      <p className="text-sm text-slate-400 font-medium">Loading your bookings…</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-500">

      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-indigo-500 mb-1">My Bookings</p>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Booking Dashboard</h1>
          <p className="text-sm text-slate-400 mt-1">Track all your services in one place.</p>
        </div>
        <Button onClick={() => window.location.href = '/user/search'} className="h-11 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-lg shadow-indigo-100 gap-2 shrink-0">
          <ZapIcon className="w-4 h-4" /> Book a Service
        </Button>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={BriefcaseIcon} color="bg-indigo-500" label="Total Bookings" value={bookings.length} sub={`${activeCount} active right now`} />
        <StatCard icon={IndianRupeeIcon} color="bg-emerald-500" label="Total Paid" value={`₹${totalPaid}`} sub="Advance payments made" />
        <StatCard icon={TrendingUpIcon} color="bg-violet-500" label="Active Jobs" value={activeCount} sub="In progress / confirmed" />
      </div>

      {/* ── Filter Tabs ── */}
      <div className="flex items-center gap-2 flex-wrap">
        <FilterIcon className="w-4 h-4 text-slate-300 shrink-0" />
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${filter === f ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white border border-slate-100 text-slate-500 hover:border-indigo-200 hover:text-indigo-600'}`}
          >
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        <span className="ml-auto text-xs text-slate-400 font-medium">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* ── Empty State ── */}
      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 gap-4 bg-white rounded-3xl border border-slate-100">
          <SearchXIcon className="w-10 h-10 text-slate-200" />
          <p className="font-bold text-slate-600">No bookings for this filter</p>
          <p className="text-sm text-slate-400">Try selecting a different status above.</p>
        </div>
      )}

      {/* ── Booking List ── */}
      {filtered.length > 0 && (
        <div className="space-y-3">
          {filtered.map((booking) => {
            const cfg = getCfg(booking.status);
            const Icon = cfg.icon;
            const isOpen = expandedRow === booking._id;

            return (
              <div
                key={booking._id}
                className={`bg-white rounded-3xl border transition-all duration-300 overflow-hidden ${isOpen ? 'border-indigo-200 shadow-lg shadow-indigo-50' : 'border-slate-100 shadow-sm hover:border-slate-200 hover:shadow-md'}`}
              >
                {/* ── Row Summary (always visible) ── */}
                <button
                  onClick={() => setExpandedRow(isOpen ? null : booking._id)}
                  className="w-full text-left px-6 py-5 flex items-center gap-5"
                >
                  {/* Avatar + Status dot */}
                  <div className="relative shrink-0">
                    <div className="w-11 h-11 rounded-2xl overflow-hidden bg-slate-100">
                      <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${booking.worker?.name || booking.workerName || 'P'}`} className="w-full h-full object-cover" alt="" />
                    </div>
                    <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${cfg.dot}`} />
                  </div>

                  {/* Name & category */}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 truncate">{booking.worker?.name || booking.workerName || 'Professional'}</p>
                    <p className="text-xs text-slate-400 font-medium">{booking.category}</p>
                  </div>

                  {/* Date */}
                  <div className="hidden sm:flex items-center gap-1.5 text-slate-500 text-sm shrink-0">
                    <CalendarIcon className="w-3.5 h-3.5 text-slate-300" />
                    {booking.date ? new Date(booking.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                  </div>

                  {/* Time */}
                  <div className="hidden md:flex items-center gap-1.5 text-slate-500 text-sm shrink-0">
                    <ClockIcon className="w-3.5 h-3.5 text-slate-300" />
                    {booking.time || booking.timeSlot || '—'}
                  </div>

                  {/* Price */}
                  <div className="hidden sm:flex items-center gap-0.5 font-bold text-slate-900 shrink-0">
                    <IndianRupeeIcon className="w-3.5 h-3.5 text-slate-400" />
                    {booking.price ?? '—'}
                  </div>

                  {/* Status badge */}
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[11px] font-bold shrink-0 ${cfg.badge}`}>
                    <Icon className="w-3 h-3" />
                    {cfg.label}
                  </span>

                  {/* Expand chevron */}
                  <ChevronRightIcon className={`w-4 h-4 text-slate-300 transition-transform shrink-0 ${isOpen ? 'rotate-90' : ''}`} />
                </button>

                {/* ── Expanded Detail Panel ── */}
                {isOpen && (
                  <div className="border-t border-slate-50 px-6 py-5 bg-slate-50/40 animate-in slide-in-from-top-2 duration-200">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">

                      <div className="bg-white rounded-2xl p-4 border border-slate-100">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Date</p>
                        <p className="font-bold text-slate-800 text-sm">{booking.date ? new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) : '—'}</p>
                      </div>

                      <div className="bg-white rounded-2xl p-4 border border-slate-100">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Time Slot</p>
                        <p className="font-bold text-indigo-700 text-sm">{booking.time || booking.timeSlot || '—'}</p>
                      </div>

                      <div className="bg-white rounded-2xl p-4 border border-slate-100">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Total Price</p>
                        <p className="font-bold text-slate-800 text-sm">₹{booking.price ?? '—'}</p>
                        {booking.paymentInfo?.advanceStatus === 'Paid' && (
                          <p className="text-[10px] text-emerald-600 font-semibold mt-1">✓ ₹{booking.paymentInfo?.advanceAmount} advance paid</p>
                        )}
                      </div>

                      <div className="bg-white rounded-2xl p-4 border border-slate-100">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Special Notes</p>
                        <p className="text-xs text-slate-500 italic leading-relaxed line-clamp-2">{booking.description || 'No special instructions.'}</p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2">
                      {booking.status === 'Completed' && booking.paymentInfo?.balanceStatus === 'Pending' && (
                        <Button size="sm" onClick={() => handlePayment(booking._id, 'balance')} className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold gap-1 h-9">
                          <CreditCardIcon className="w-3.5 h-3.5" /> Pay Balance ₹{booking.paymentInfo?.balanceAmount}
                        </Button>
                      )}
                      {booking.status === 'Accepted' && booking.paymentInfo?.advanceStatus === 'Pending' && (
                        <Button size="sm" onClick={() => handlePayment(booking._id, 'advance')} className="rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold gap-1 h-9">
                          <CreditCardIcon className="w-3.5 h-3.5" /> Pay Advance ₹{booking.paymentInfo?.advanceAmount}
                        </Button>
                      )}
                      {booking.status === 'Completed' && !booking.review && (
                        <Button size="sm" variant="outline" onClick={() => openReview(booking._id)} className="rounded-xl border-slate-200 hover:border-indigo-200 hover:text-indigo-600 text-xs font-bold gap-1 h-9">
                          <StarIcon className="w-3.5 h-3.5" /> Leave a Review
                        </Button>
                      )}
                      {booking.status === 'Reviewed' && (
                        <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100">
                          <ShieldCheckIcon className="w-3.5 h-3.5" /> Review Submitted
                        </span>
                      )}
                      {!['Completed', 'Reviewed', 'Accepted'].includes(booking.status) && (
                        <span className="text-xs text-slate-400 font-medium py-1.5">No actions needed right now.</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── Review Dialog ── */}
      <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
        <DialogContent className="max-w-md rounded-3xl border-none shadow-2xl bg-white p-8">
          <DialogHeader className="space-y-3 text-center">
            <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto">
              <StarIcon className="w-7 h-7 text-amber-500" />
            </div>
            <DialogTitle className="text-2xl font-black tracking-tight">Rate Your Experience</DialogTitle>
            <DialogDescription className="text-slate-500 text-sm">Your feedback helps others find great professionals.</DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-6">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Your Rating</Label>
              <Select value={rating} onValueChange={setRating}>
                <SelectTrigger className="h-12 bg-slate-50 border-slate-100 rounded-2xl font-semibold text-slate-700">
                  <SelectValue placeholder="Select rating" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-none shadow-2xl">
                  <SelectItem value="5">⭐⭐⭐⭐⭐ &nbsp;Excellent</SelectItem>
                  <SelectItem value="4">⭐⭐⭐⭐ &nbsp;Very Good</SelectItem>
                  <SelectItem value="3">⭐⭐⭐ &nbsp;Good</SelectItem>
                  <SelectItem value="2">⭐⭐ &nbsp;Fair</SelectItem>
                  <SelectItem value="1">⭐ &nbsp;Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Your Comment</Label>
              <Textarea
                placeholder="Tell us what you liked or how it could be better…"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="min-h-[120px] resize-none bg-slate-50 border-slate-100 rounded-2xl text-sm font-medium text-slate-700 placeholder:text-slate-300 focus:bg-white focus:border-indigo-200 transition-all outline-none"
              />
            </div>
          </div>

          <DialogFooter className="gap-3">
            <Button variant="ghost" className="flex-1 h-11 rounded-2xl font-semibold text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100" onClick={() => setReviewDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={submitReview} disabled={submitting} className="flex-[2] h-11 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-lg shadow-indigo-200 flex items-center justify-center gap-2">
              {submitting ? <LoaderIcon className="w-4 h-4 animate-spin" /> : <StarIcon className="w-4 h-4" />}
              {submitting ? 'Submitting…' : 'Submit Review'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
