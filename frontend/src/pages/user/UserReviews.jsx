import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    StarIcon, EditIcon, Trash2Icon, MessageCircleIcon,
    TrendingUpIcon, HistoryIcon, LoaderIcon, AlertCircleIcon,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import ReviewForm from '@/components/ReviewForm';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';

function StarRow({ rating }) {
    return (
        <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map(i => (
                <StarIcon key={i} className={`w-4 h-4 ${i <= rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-100 text-slate-100'}`} />
            ))}
        </div>
    );
}

export default function UserReviews() {
    const [userReviews, setUserReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingReview, setEditingReview] = useState(null);
    const { user } = useAuthStore();
    const { toast } = useToast();

    useEffect(() => { fetchUserReviews(); }, []);

    const fetchUserReviews = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/reviews/user', { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } });
            if (res.ok) { const data = await res.json(); setUserReviews(data.data || []); }
            else setError('Failed to load reviews.');
        } catch (e) { setError('Error: ' + e.message); }
        finally { setLoading(false); }
    };

    const handleReviewAction = (data, action) => {
        if (action === 'delete') {
            setUserReviews(p => p.filter(r => r._id !== data));
            toast({ title: 'Review Deleted', description: 'The review has been removed.' });
        } else if (action === 'update') {
            setUserReviews(p => p.map(r => r._id === data._id ? data : r));
            toast({ title: '✅ Review Updated', description: 'Your feedback has been saved.' });
            setEditingReview(null);
        }
    };

    const averageRating = userReviews.length > 0
        ? (userReviews.reduce((s, r) => s + r.rating, 0) / userReviews.length).toFixed(1)
        : '—';

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh] gap-3 text-slate-400">
            <LoaderIcon className="w-6 h-6 animate-spin text-indigo-500" /><span className="text-sm font-medium">Loading reviews…</span>
        </div>
    );

    if (error) return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
            <AlertCircleIcon className="w-10 h-10 text-red-300" />
            <p className="text-sm font-bold text-slate-600">{error}</p>
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto px-4 py-6 space-y-6 animate-in fade-in duration-500">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-indigo-500">Feedback</p>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">My Reviews</h1>
                    <p className="text-sm text-slate-400 mt-1">Manage the feedback you've left for professionals.</p>
                </div>
            </div>

            {/* Summary Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-amber-50 flex items-center justify-center">
                        <MessageCircleIcon className="w-5 h-5 text-amber-500" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Reviews</p>
                        <p className="text-2xl font-black text-slate-900">{userReviews.length}</p>
                    </div>
                </div>
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-amber-50 flex items-center justify-center">
                        <StarIcon className="w-5 h-5 fill-amber-400 text-amber-400" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Avg Rating Given</p>
                        <p className="text-2xl font-black text-slate-900">{averageRating}</p>
                    </div>
                </div>
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 flex items-center gap-4 col-span-2 sm:col-span-1">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-50 flex items-center justify-center">
                        <TrendingUpIcon className="w-5 h-5 text-indigo-500" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">5-Star Reviews</p>
                        <p className="text-2xl font-black text-slate-900">{userReviews.filter(r => r.rating === 5).length}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Edit Form Sidebar */}
                {editingReview && (
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl border border-indigo-200 shadow-md p-6 sticky top-8 space-y-4">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500">Editing Review</p>
                                <h3 className="font-black text-slate-900 mt-1">{editingReview.workerId?.name}</h3>
                            </div>
                            <ReviewForm existingReview={editingReview} onReviewSubmitted={handleReviewAction} />
                            <Button variant="ghost" size="sm" onClick={() => setEditingReview(null)} className="w-full rounded-xl text-slate-400 hover:text-slate-700 text-xs font-bold">
                                Cancel Editing
                            </Button>
                        </div>
                    </div>
                )}

                {/* Reviews List */}
                <div className={editingReview ? 'lg:col-span-2' : 'lg:col-span-3'}>
                    {userReviews.length === 0 ? (
                        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm py-24 text-center space-y-4">
                            <HistoryIcon className="w-10 h-10 text-slate-100 mx-auto" />
                            <p className="font-bold text-slate-600">No reviews yet</p>
                            <p className="text-sm text-slate-400">You haven't reviewed any services yet.</p>
                            <Button onClick={() => window.location.href = '/user/search'} className="rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white h-10 px-6 font-semibold">
                                Find a Professional
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {userReviews.map((review) => (
                                <div
                                    key={review._id}
                                    className={`bg-white rounded-3xl border shadow-sm hover:shadow-md transition-all p-6 ${editingReview?._id === review._id ? 'border-indigo-300 ring-2 ring-indigo-100' : 'border-slate-100'}`}
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="relative shrink-0">
                                                <Avatar className="w-12 h-12 rounded-2xl">
                                                    <AvatarFallback className="bg-indigo-50 text-indigo-700 font-black rounded-2xl">
                                                        {review.workerId?.name?.charAt(0) || 'W'}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-indigo-600 rounded-lg flex items-center justify-center text-[9px] text-white font-black shadow">
                                                    {review.rating}
                                                </div>
                                            </div>
                                            <div>
                                                <p className="font-black text-slate-900">{review.workerId?.name || 'Professional'}</p>
                                                <p className="text-xs text-slate-400 font-medium">{review.workerId?.category?.name || 'Service'}</p>
                                                <StarRow rating={review.rating} />
                                            </div>
                                        </div>
                                        <div className="flex gap-2 shrink-0">
                                            <Button
                                                size="sm" variant="ghost"
                                                onClick={() => { setEditingReview(review); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                                disabled={!!editingReview}
                                                className="h-8 w-8 rounded-xl p-0 hover:bg-indigo-50 hover:text-indigo-600 text-slate-400"
                                            >
                                                <EditIcon className="w-3.5 h-3.5" />
                                            </Button>
                                            <Button
                                                size="sm" variant="ghost"
                                                onClick={() => { if (confirm('Delete this review?')) handleReviewAction(review._id, 'delete'); }}
                                                disabled={!!editingReview}
                                                className="h-8 w-8 rounded-xl p-0 hover:bg-red-50 hover:text-red-500 text-slate-400"
                                            >
                                                <Trash2Icon className="w-3.5 h-3.5" />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="mt-4 pl-16">
                                        <p className="text-sm text-slate-600 leading-relaxed italic">"{review.review}"</p>
                                        <p className="text-[10px] text-slate-300 font-bold mt-2 uppercase tracking-widest">
                                            {new Date(review.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
