import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
    StarIcon, MapPinIcon, BriefcaseIcon, ClockIcon, CheckCircleIcon,
    MessageCircle, ShieldCheckIcon, ArrowLeftIcon, AwardIcon, ZapIcon,
    ImageIcon, BanknoteIcon, CalendarCheckIcon, LoaderIcon, AlertCircleIcon,
} from 'lucide-react';
import { useUserStore } from '@/stores/userStore';
import { useBookingStore } from '@/stores/bookingStore';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import WorkerChat from '@/components/WorkerChat';
import ReviewForm from '@/components/ReviewForm';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';

export default function UserWorkerProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { toast } = useToast();
    const { selectedWorker, getWorkerById, isLoading, error } = useUserStore();
    const { bookings, fetchBookings } = useBookingStore();
    const { user } = useAuthStore();
    const setCurrentBooking = useBookingStore(s => s.setCurrentBooking);
    const [activeTab, setActiveTab] = useState('about');
    const [editingReview, setEditingReview] = useState(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (id) { getWorkerById(id); fetchBookings(); }
    }, [id, getWorkerById, fetchBookings]);

    const handleBookNow = () => {
        if (selectedWorker) {
            setCurrentBooking({ workerId: selectedWorker._id, workerName: selectedWorker.name, category: selectedWorker.categories?.[0]?.name || 'General', price: selectedWorker.hourlyRate });
            navigate('/user/booking');
        }
    };

    const handleReviewSubmitted = (data, action) => {
        toast({ title: action === 'delete' ? 'Review Deleted' : '⭐ Review Submitted', description: action === 'delete' ? 'Your review has been removed.' : 'Thank you for your feedback!' });
        getWorkerById(id);
    };

    const handleEditReview = (review) => { setEditingReview(review); setActiveTab('reviews'); };

    if (isLoading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <LoaderIcon className="w-8 h-8 animate-spin text-indigo-500" />
            <p className="text-sm text-slate-400 font-medium">Loading profile…</p>
        </div>
    );

    if (error || !selectedWorker) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-5 text-center px-4">
            <AlertCircleIcon className="w-12 h-12 text-red-300" />
            <div>
                <p className="text-xl font-black text-slate-700">Profile Not Found</p>
                <p className="text-sm text-slate-400 mt-1">This professional's profile could not be loaded.</p>
            </div>
            <Button onClick={() => navigate('/user/search')} className="rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white h-10 px-6 font-semibold gap-2">
                <ArrowLeftIcon className="w-4 h-4" /> Back to Search
            </Button>
        </div>
    );

    const worker = selectedWorker;
    const activeBooking = bookings.find(b =>
        (typeof b.worker === 'string' ? b.worker : b.worker?._id) === worker._id &&
        ['Pending', 'Accepted', 'Work In Progress'].includes(b.status)
    );
    const isAvailable = worker.availabilityStatus === 'Available';

    return (
        <div className="max-w-5xl mx-auto space-y-6 pb-20 animate-in fade-in duration-500 px-4 pt-2">

            {/* ── Back Button ── */}
            <Button variant="ghost" onClick={() => navigate(-1)} className="text-slate-500 hover:text-slate-900 rounded-2xl gap-2 font-semibold text-sm -ml-2">
                <ArrowLeftIcon className="w-4 h-4" /> Back to Search
            </Button>

            {/* ── Hero Card ── */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="px-8 pb-8 pt-6">
                    {/* Avatar row */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                        <div className="flex items-end gap-5">
                            <div className="w-24 h-24 rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-gradient-to-br from-indigo-100 to-violet-100 shrink-0">
                                {worker.profileImage ? (
                                    <img src={worker.profileImage} alt={worker.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-indigo-600 text-4xl font-black">
                                        {worker.name?.charAt(0)}
                                    </div>
                                )}
                            </div>
                            <div className="pb-1">
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                    {worker.isVerified && (
                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-lg border border-indigo-100">
                                            <ShieldCheckIcon className="w-3 h-3" /> Verified Pro
                                        </span>
                                    )}
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-[10px] font-bold border ${isAvailable ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-slate-100 text-slate-500 border-slate-100'}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${isAvailable ? 'bg-emerald-400 animate-pulse' : 'bg-slate-300'}`} />
                                        {isAvailable ? 'Available Now' : (worker.availabilityStatus || 'Offline')}
                                    </span>
                                </div>
                                <h1 className="text-2xl font-black text-slate-900 leading-tight">{worker.name}</h1>
                                <p className="text-sm text-indigo-600 font-semibold">{worker.categories?.[0]?.name || 'General Service'}</p>
                            </div>
                        </div>

                        {/* Book Button */}
                        <div className="sm:pb-1">
                            {activeBooking ? (
                                <div className="flex items-center gap-2 bg-amber-50 border border-amber-100 text-amber-700 px-5 py-3 rounded-2xl text-sm font-bold">
                                    <ClockIcon className="w-4 h-4" /> Booking: {activeBooking.status}
                                </div>
                            ) : (
                                <Button
                                    onClick={handleBookNow}
                                    disabled={!isAvailable}
                                    className="h-11 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold gap-2 shadow-lg shadow-indigo-100 disabled:opacity-50"
                                >
                                    <CalendarCheckIcon className="w-4 h-4" />
                                    {isAvailable ? 'Book Now' : 'Not Available'}
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Quick stats row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="bg-slate-50 rounded-2xl p-4 text-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Daily Rate</p>
                            <p className="text-xl font-black text-slate-900 mt-1">₹{worker.hourlyRate || '—'}</p>
                        </div>
                        <div className="bg-slate-50 rounded-2xl p-4 text-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Rating</p>
                            <div className="flex items-center justify-center gap-1 mt-1">
                                <StarIcon className="w-4 h-4 fill-amber-400 text-amber-400" />
                                <p className="text-xl font-black text-slate-900">{worker.averageRating?.toFixed(1) || 'New'}</p>
                            </div>
                        </div>
                        <div className="bg-slate-50 rounded-2xl p-4 text-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Jobs Done</p>
                            <p className="text-xl font-black text-slate-900 mt-1">{worker.completedJobs || 0}</p>
                        </div>
                        <div className="bg-slate-50 rounded-2xl p-4 text-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Reviews</p>
                            <p className="text-xl font-black text-slate-900 mt-1">{worker.reviews?.length || 0}</p>
                        </div>
                    </div>

                    {/* Location */}
                    {(worker.location?.address || worker.address) && (
                        <div className="flex items-center gap-2 mt-4 text-sm text-slate-500 font-medium">
                            <MapPinIcon className="w-4 h-4 text-slate-300" />
                            {worker.location?.address || worker.address}
                        </div>
                    )}
                </div>
            </div>

            {/* ── Tabs ── */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-5">
                <TabsList className="h-12 bg-white border border-slate-100 shadow-sm rounded-2xl p-1 gap-1 w-full sm:w-auto">
                    {[
                        { id: 'about', label: 'About', icon: BriefcaseIcon },
                        { id: 'portfolio', label: 'Portfolio', icon: ImageIcon },
                        { id: 'chat', label: 'Message', icon: MessageCircle },
                        { id: 'reviews', label: 'Reviews', icon: StarIcon },
                    ].map(tab => (
                        <TabsTrigger
                            key={tab.id}
                            value={tab.id}
                            className="flex-1 rounded-xl h-full font-bold text-xs gap-2 data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-sm transition-all"
                        >
                            <tab.icon className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">{tab.label}</span>
                        </TabsTrigger>
                    ))}
                </TabsList>

                {/* About Tab */}
                <TabsContent value="about" className="space-y-4 animate-in fade-in duration-300">
                    {/* Bio */}
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                        <h2 className="font-black text-slate-900 mb-3">About {worker.name}</h2>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            {worker.bio || `${worker.name} is a professional service provider on ServiceHub. Book an appointment to get started.`}
                        </p>
                    </div>

                    {/* Skills */}
                    {worker.skills && worker.skills.length > 0 && (
                        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                            <h2 className="font-black text-slate-900 mb-4">Skills & Expertise</h2>
                            <div className="flex flex-wrap gap-2">
                                {worker.skills.map(skill => (
                                    <span key={skill} className="px-3 py-1.5 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-xl border border-indigo-100">{skill}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Work Experience */}
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                        <h2 className="font-black text-slate-900 mb-4 flex items-center gap-2">
                            <AwardIcon className="w-4 h-4 text-indigo-500" /> Work Experience
                        </h2>
                        {worker.experience && worker.experience.length > 0 ? (
                            <div className="space-y-3">
                                {worker.experience.map((exp, i) => (
                                    <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-500 shadow-sm shrink-0">
                                            <BriefcaseIcon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 text-sm">{exp.title}</p>
                                            <p className="text-xs text-indigo-600 font-semibold">{exp.company}</p>
                                            <p className="text-xs text-slate-400 font-medium mt-0.5">{exp.years} year{exp.years !== 1 ? 's' : ''}</p>
                                        </div>
                                        <span className="ml-auto shrink-0 text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-xl flex items-center gap-1">
                                            <CheckCircleIcon className="w-3 h-3" /> Verified
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-10 text-slate-300">
                                <BriefcaseIcon className="w-10 h-10 mx-auto mb-2" />
                                <p className="text-sm font-bold text-slate-400">No experience listed yet.</p>
                            </div>
                        )}
                    </div>
                </TabsContent>

                {/* Portfolio Tab */}
                <TabsContent value="portfolio" className="animate-in fade-in duration-300">
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                        <h2 className="font-black text-slate-900 mb-5">Work Portfolio</h2>
                        {worker.portfolio && worker.portfolio.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {worker.portfolio.map((item, i) => (
                                    <div key={i} className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 shadow-sm">
                                        <img
                                            src={item.url}
                                            alt={item.title || `Work sample ${i + 1}`}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            onError={e => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop'; }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                            <p className="text-white font-bold text-sm">{item.title || 'Project'}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 text-slate-300">
                                <ImageIcon className="w-12 h-12 mx-auto mb-3" />
                                <p className="font-bold text-slate-400">No portfolio photos yet</p>
                                <p className="text-xs text-slate-300 mt-1">This professional hasn't uploaded work samples yet.</p>
                            </div>
                        )}
                    </div>
                </TabsContent>

                {/* Chat Tab */}
                <TabsContent value="chat" className="animate-in fade-in duration-300">
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-50 bg-slate-50/40">
                            <h2 className="font-black text-slate-900">Message {worker.name}</h2>
                            <p className="text-xs text-slate-400 mt-0.5">Ask questions before booking.</p>
                        </div>
                        <WorkerChat workerId={worker.user?._id} workerName={worker.name} currentUserId={user?._id || user?.userId} />
                    </div>
                </TabsContent>

                {/* Reviews Tab */}
                <TabsContent value="reviews" className="animate-in fade-in duration-300">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

                        {/* Review Form */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sticky top-8">
                                <h2 className="font-black text-slate-900 mb-1">{editingReview ? 'Edit Your Review' : 'Leave a Review'}</h2>
                                <p className="text-xs text-slate-400 mb-5">Share your experience with {worker.name}.</p>
                                <ReviewForm workerId={worker._id} existingReview={editingReview} onReviewSubmitted={handleReviewSubmitted} />
                                {editingReview && (
                                    <Button variant="ghost" onClick={() => setEditingReview(null)} className="w-full mt-3 rounded-2xl h-10 text-xs font-bold text-slate-400 hover:bg-slate-50">
                                        Cancel Editing
                                    </Button>
                                )}
                            </div>
                        </div>

                        {/* Reviews List */}
                        <div className="lg:col-span-2 space-y-4">
                            <div className="flex items-center justify-between bg-white rounded-3xl border border-slate-100 shadow-sm px-6 py-4">
                                <h3 className="font-black text-slate-900">Customer Reviews</h3>
                                <div className="flex items-center gap-2 bg-amber-50 border border-amber-100 px-4 py-2 rounded-2xl">
                                    <StarIcon className="w-4 h-4 fill-amber-400 text-amber-400" />
                                    <span className="font-black text-slate-900 text-sm">{worker.averageRating?.toFixed(1) || '0.0'}</span>
                                    <span className="text-xs text-slate-400 font-medium">avg</span>
                                </div>
                            </div>

                            {worker.reviews && worker.reviews.length > 0 ? (
                                worker.reviews.map(review => {
                                    const isOwn = review.userId?._id === user?.id || review.userId === user?.userId;
                                    return (
                                        <div key={review._id} className={`bg-white rounded-3xl border shadow-sm p-6 ${isOwn ? 'border-indigo-200' : 'border-slate-100'}`}>
                                            <div className="flex items-start gap-4">
                                                <Avatar className="w-11 h-11 rounded-2xl shrink-0">
                                                    <AvatarFallback className="bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-700 font-black rounded-2xl">
                                                        {review.userId?.username?.charAt(0)?.toUpperCase() || 'U'}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-start justify-between gap-3">
                                                        <div>
                                                            <p className="font-bold text-slate-900 text-sm">{review.userId?.username || 'Customer'}</p>
                                                            <div className="flex gap-0.5 mt-1">
                                                                {[1, 2, 3, 4, 5].map(i => (
                                                                    <StarIcon key={i} className={`w-3.5 h-3.5 ${i <= review.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-100 text-slate-100'}`} />
                                                                ))}
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-2 shrink-0">
                                                            <p className="text-[10px] text-slate-400 font-medium">
                                                                {new Date(review.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                            </p>
                                                            {isOwn && (
                                                                <Button size="sm" variant="ghost" onClick={() => handleEditReview(review)} className="h-7 px-3 rounded-xl text-[10px] font-bold text-indigo-600 hover:bg-indigo-50">
                                                                    Edit
                                                                </Button>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <p className="text-sm text-slate-600 leading-relaxed mt-3 italic">"{review.review}"</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm py-16 text-center">
                                    <StarIcon className="w-10 h-10 text-slate-100 mx-auto mb-3" />
                                    <p className="font-bold text-slate-600">No reviews yet</p>
                                    <p className="text-sm text-slate-400 mt-1">Be the first to review {worker.name}!</p>
                                </div>
                            )}
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
