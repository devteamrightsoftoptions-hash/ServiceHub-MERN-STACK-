import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useBookingStore } from '@/stores/bookingStore';
import { useToast } from '@/hooks/use-toast';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  CreditCardIcon,
  CalendarIcon,
  ShieldCheckIcon,
  StarIcon,
  InfoIcon,
  LoaderIcon,
  SunIcon,
  SunsetIcon,
  MoonIcon,
} from 'lucide-react';
import BookingCalendar from '@/components/BookingCalendar';
import { format } from 'date-fns';

// ----- Step Config -----
const STEPS = [
  { id: 1, label: 'Pick a Date', icon: CalendarIcon },
  { id: 2, label: 'Choose a Time', icon: ClockIcon },
  { id: 3, label: 'Confirm & Pay', icon: CreditCardIcon },
];

// ----- Group slots by time of day -----
function groupSlots(slots) {
  const morning = slots.filter(s => parseInt(s.time) < 12);
  const afternoon = slots.filter(s => parseInt(s.time) >= 12 && parseInt(s.time) < 17);
  const evening = slots.filter(s => parseInt(s.time) >= 17);
  return { morning, afternoon, evening };
}

export default function UserBooking() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { currentBooking } = useBookingStore();

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [slots, setSlots] = useState([]);
  const [description, setDescription] = useState('');
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!currentBooking) navigate('/user/search');
  }, [currentBooking, navigate]);

  useEffect(() => {
    if (selectedDate && currentBooking?.workerId) fetchSlots();
  }, [selectedDate, currentBooking]);

  const fetchSlots = async () => {
    setLoadingSlots(true);
    try {
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      const res = await fetch(`http://localhost:5000/api/availability/${currentBooking.workerId}?date=${dateStr}`);
      const data = await res.json();
      if (data.success) {
        setSlots(data.data.slots || []);
        setSelectedSlot('');
      }
    } catch (err) {
      toast({ title: 'Could not load time slots', description: 'Please check your connection and try again.', variant: 'destructive' });
    } finally {
      setLoadingSlots(false);
    }
  };

  const handlePayment = async (jobId, order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_SSyqrcQxKnEy2z',
      amount: order.amount,
      currency: order.currency,
      name: 'ServiceHub',
      description: `Advance payment for ${currentBooking.category} service`,
      order_id: order.id,
      handler: async (response) => {
        try {
          const verifyRes = await fetch('http://localhost:5000/api/payment/advance/verify', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              jobId,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.success) {
            toast({ title: '🎉 Booking Confirmed!', description: 'Your appointment is all set. See you soon!' });
            navigate('/user/history');
          } else {
            throw new Error(verifyData.message);
          }
        } catch {
          toast({ title: 'Payment issue', description: 'Payment went through but booking sync failed. Please contact support.', variant: 'destructive' });
        }
      },
      prefill: { name: 'User', email: 'user@example.com' },
      theme: { color: '#6366f1' },
    };
    new window.Razorpay(options).open();
  };

  const handleSubmit = async () => {
    if (!selectedDate || !selectedSlot) return;
    setIsSubmitting(true);
    try {
      const jobRes = await fetch('http://localhost:5000/api/worker/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          workerId: currentBooking.workerId,
          date: format(selectedDate, 'yyyy-MM-dd'),
          timeSlot: selectedSlot,
          time: selectedSlot,
          description: description,
          price: currentBooking.price,
          category: currentBooking.category,
        }),
      });
      const jobData = await jobRes.json();
      if (!jobData.success) throw new Error(jobData.message);

      const orderRes = await fetch('http://localhost:5000/api/payment/advance/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ jobId: jobData.data._id }),
      });
      const orderData = await orderRes.json();
      if (!orderData.success) throw new Error(orderData.message);

      handlePayment(jobData.data._id, orderData.order);
    } catch (error) {
      toast({ title: 'Booking failed', description: error.message || 'Something went wrong. Please try again.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const next = () => setStep(s => Math.min(s + 1, 3));
  const back = () => (step > 1 ? setStep(s => s - 1) : navigate(-1));

  if (!currentBooking) return null;

  const { morning, afternoon, evening } = groupSlots(slots);
  const advanceAmount = Math.round(currentBooking.price * 0.5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">

        {/* ── Top Bar ── */}
        <div className="flex items-center justify-between">
          <button
            onClick={back}
            className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors group"
          >
            <ArrowLeftIcon className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            {step > 1 ? 'Go Back' : 'Find Another Pro'}
          </button>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Step {step} of 3</span>
        </div>

        {/* ── Progress Steps ── */}
        <div className="flex items-center gap-0">
          {STEPS.map((s, i) => {
            const done = step > s.id;
            const current = step === s.id;
            const Icon = s.icon;
            return (
              <div key={s.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 ${done ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' :
                      current ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-110' :
                        'bg-white text-slate-300 border-2 border-slate-100'
                    }`}>
                    {done ? <CheckIcon className="w-5 h-5" strokeWidth={3} /> : <Icon className="w-4 h-4" />}
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest hidden sm:block ${current ? 'text-indigo-600' : done ? 'text-emerald-500' : 'text-slate-300'
                    }`}>{s.label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`h-0.5 flex-1 mx-2 rounded-full transition-all duration-500 ${done ? 'bg-emerald-300' : 'bg-slate-100'}`} />
                )}
              </div>
            );
          })}
        </div>

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ── LEFT: Step Content ── */}
          <div className="lg:col-span-2 space-y-4">

            {/* STEP 1 — Date Picker */}
            {step === 1 && (
              <div className="animate-in slide-in-from-bottom-4 fade-in duration-400 space-y-5">
                <div>
                  <h1 className="text-2xl font-black tracking-tight text-slate-900">When would you like the service? 📅</h1>
                  <p className="text-sm text-slate-500 mt-1">Pick a date that works best for you and we'll show you the available time slots.</p>
                </div>
                <Card className="border-0 shadow-xl shadow-slate-100 rounded-3xl overflow-hidden">
                  <CardContent className="p-0">
                    <BookingCalendar
                      workerId={currentBooking.workerId}
                      onDateSelect={setSelectedDate}
                      selectedDate={selectedDate}
                    />
                  </CardContent>
                </Card>
                <div className="flex justify-end">
                  <Button
                    onClick={next}
                    disabled={!selectedDate}
                    className="h-12 px-8 rounded-2xl font-bold flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 disabled:opacity-40 disabled:shadow-none transition-all"
                  >
                    See Available Times
                    <ArrowRightIcon className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 2 — Slot Picker */}
            {step === 2 && (
              <div className="animate-in slide-in-from-bottom-4 fade-in duration-400 space-y-5">
                <div>
                  <h1 className="text-2xl font-black tracking-tight text-slate-900">What time works for you? ⏰</h1>
                  <p className="text-sm text-slate-500 mt-1">
                    Showing slots for <span className="font-semibold text-slate-700">{selectedDate ? format(selectedDate, 'EEEE, MMMM d') : ''}</span>. Tap a green slot to select it.
                  </p>
                </div>
                <Card className="border-0 shadow-xl shadow-slate-100 rounded-3xl overflow-hidden">
                  <CardContent className="p-6 space-y-6">
                    {loadingSlots ? (
                      <div className="py-16 flex flex-col items-center gap-3 text-slate-400">
                        <LoaderIcon className="w-7 h-7 animate-spin" />
                        <p className="text-sm font-medium">Fetching available slots…</p>
                      </div>
                    ) : slots.length === 0 ? (
                      <div className="py-16 text-center space-y-3">
                        <p className="text-2xl">😔</p>
                        <p className="font-bold text-slate-700">No slots available on this day</p>
                        <p className="text-sm text-slate-400">This professional is fully booked. Try a different date.</p>
                        <Button variant="outline" onClick={back} className="rounded-xl mt-2">← Pick Another Date</Button>
                      </div>
                    ) : (
                      <>
                        {[
                          { label: '🌅 Morning', slots: morning },
                          { label: '☀️ Afternoon', slots: afternoon },
                          { label: '🌆 Evening', slots: evening },
                        ].filter(g => g.slots.length > 0).map(group => (
                          <div key={group.label} className="space-y-3">
                            <p className="text-xs font-black uppercase tracking-widest text-slate-400">{group.label}</p>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                              {group.slots.map(slot => {
                                const isSelected = selectedSlot === slot.time;
                                return (
                                  <button
                                    key={slot.time}
                                    disabled={slot.isBooked}
                                    onClick={() => setSelectedSlot(slot.time)}
                                    className={`h-14 rounded-2xl text-sm font-bold transition-all duration-200 border-2 ${slot.isBooked
                                        ? 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed line-through'
                                        : isSelected
                                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700 scale-105 shadow-lg shadow-indigo-100'
                                          : 'border-slate-100 bg-white hover:border-indigo-200 hover:bg-indigo-50/50 text-slate-600'
                                      }`}
                                  >
                                    <span>{slot.time}</span>
                                    {!slot.isBooked && (
                                      <p className="text-[9px] font-black uppercase tracking-widest opacity-50 mt-0.5">
                                        {isSelected ? '✓ Selected' : 'Available'}
                                      </p>
                                    )}
                                    {slot.isBooked && (
                                      <p className="text-[9px] font-black uppercase tracking-widest mt-0.5">Taken</p>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </CardContent>
                </Card>
                <div className="flex justify-between">
                  <Button variant="ghost" onClick={back} className="h-12 px-6 rounded-2xl font-bold text-slate-500">
                    ← Change Date
                  </Button>
                  <Button
                    onClick={next}
                    disabled={!selectedSlot}
                    className="h-12 px-8 rounded-2xl font-bold flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 disabled:opacity-40 disabled:shadow-none transition-all"
                  >
                    Continue
                    <ArrowRightIcon className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 3 — Confirm */}
            {step === 3 && (
              <div className="animate-in slide-in-from-bottom-4 fade-in duration-400 space-y-5">
                <div>
                  <h1 className="text-2xl font-black tracking-tight text-slate-900">Almost done! 🎉</h1>
                  <p className="text-sm text-slate-500 mt-1">Review your booking details and pay the 50% advance to lock in your slot.</p>
                </div>

                {/* Booking Summary Card */}
                <Card className="border-0 shadow-xl shadow-slate-100 rounded-3xl overflow-hidden">
                  <CardContent className="p-6 space-y-4">
                    <p className="text-xs font-black uppercase tracking-widest text-slate-400">Your Booking Summary</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 rounded-2xl p-4 space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Date</p>
                        <p className="font-bold text-slate-800">{selectedDate ? format(selectedDate, 'EEE, MMM d yyyy') : '—'}</p>
                      </div>
                      <div className="bg-slate-50 rounded-2xl p-4 space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Time Slot</p>
                        <p className="font-bold text-indigo-700">{selectedSlot || '—'}</p>
                      </div>
                      <div className="bg-slate-50 rounded-2xl p-4 space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Service</p>
                        <p className="font-bold text-slate-800">{currentBooking.category}</p>
                      </div>
                      <div className="bg-slate-50 rounded-2xl p-4 space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Price</p>
                        <p className="font-bold text-slate-800">₹{currentBooking.price}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Notes Textarea */}
                <Card className="border-0 shadow-xl shadow-slate-100 rounded-3xl overflow-hidden">
                  <CardContent className="p-6 space-y-3">
                    <p className="text-xs font-black uppercase tracking-widest text-slate-400">Any Special Instructions? (Optional)</p>
                    <Textarea
                      placeholder="E.g. 'Please bring extra tools', 'Ring the bell twice', 'The issue is in the kitchen'…"
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      className="min-h-[120px] border-2 border-slate-100 focus:border-indigo-200 rounded-2xl bg-slate-50 focus:bg-white resize-none text-sm placeholder:text-slate-300 transition-all outline-none"
                    />
                    <p className="text-[10px] text-slate-400">This helps the professional come prepared for your job.</p>
                  </CardContent>
                </Card>

                {/* Payment Info Banner */}
                <div className="bg-amber-50 border border-amber-100 text-amber-700 rounded-2xl px-5 py-4 flex items-start gap-3">
                  <InfoIcon className="w-4 h-4 mt-0.5 shrink-0" />
                  <p className="text-xs font-semibold leading-relaxed">
                    You'll pay <strong>₹{advanceAmount}</strong> now (50% advance) to confirm your booking. The remaining <strong>₹{advanceAmount}</strong> will be collected after the service is done.
                  </p>
                </div>

                <div className="flex justify-between">
                  <Button variant="ghost" onClick={back} className="h-12 px-6 rounded-2xl font-bold text-slate-500">
                    ← Change Time
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="h-12 px-8 rounded-2xl font-bold flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 disabled:opacity-60 transition-all"
                  >
                    {isSubmitting ? (
                      <><LoaderIcon className="w-4 h-4 animate-spin" /> Processing…</>
                    ) : (
                      <><ShieldCheckIcon className="w-4 h-4" /> Pay ₹{advanceAmount} & Confirm</>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* ── RIGHT: Sticky Summary ── */}
          <div className="hidden lg:block">
            <div className="sticky top-8 space-y-4">
              <Card className="border-0 shadow-xl shadow-slate-100 rounded-3xl overflow-hidden">
                <CardContent className="p-6 space-y-5">
                  {/* Worker Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 ring-2 ring-white shadow">
                      <img
                        src={`https://api.dicebear.com/7.x/initials/svg?seed=${currentBooking.workerName}`}
                        className="w-full h-full object-cover"
                        alt={currentBooking.workerName}
                      />
                    </div>
                    <div>
                      <p className="font-black text-slate-900 leading-tight">{currentBooking.workerName}</p>
                      <p className="text-xs text-slate-400 font-semibold mt-0.5">{currentBooking.category}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <StarIcon className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-bold text-slate-600">Top Rated Pro</span>
                      </div>
                    </div>
                  </div>

                  <hr className="border-slate-100" />

                  {/* Details */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500 font-medium">📅 Date</span>
                      <span className="font-bold text-slate-800">{selectedDate ? format(selectedDate, 'MMM d, yyyy') : <span className="text-slate-300 font-normal">Not selected</span>}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500 font-medium">⏰ Time</span>
                      <span className={`font-bold ${selectedSlot ? 'text-indigo-600' : 'text-slate-300 font-normal'}`}>{selectedSlot || 'Not selected'}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500 font-medium">💰 Total</span>
                      <span className="font-bold text-slate-800">₹{currentBooking.price}</span>
                    </div>
                  </div>

                  <hr className="border-slate-100" />

                  {/* Advance */}
                  <div className={`rounded-2xl p-4 space-y-1 transition-all duration-300 ${step === 3 ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-400'}`}>
                    <p className={`text-[10px] font-black uppercase tracking-widest ${step === 3 ? 'text-indigo-200' : ''}`}>Pay Now (50% Advance)</p>
                    <p className="text-2xl font-black tracking-tight">₹{advanceAmount}</p>
                    {step === 3 && (
                      <div className="flex items-center gap-1.5 mt-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-[9px] font-bold uppercase tracking-widest text-indigo-200">Secure Payment Ready</span>
                      </div>
                    )}
                  </div>

                  {step === 3 && (
                    <Button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="w-full h-13 rounded-2xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? <LoaderIcon className="w-4 h-4 animate-spin" /> : <ShieldCheckIcon className="w-4 h-4" />}
                      {isSubmitting ? 'Processing…' : `Pay ₹${advanceAmount} & Book`}
                    </Button>
                  )}
                </CardContent>
              </Card>

              <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
                <ShieldCheckIcon className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                  100% secure payment. You're protected by our customer guarantee.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
