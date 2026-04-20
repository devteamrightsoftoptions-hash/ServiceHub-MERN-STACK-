import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    SearchIcon, StarIcon, MapPinIcon, ZapIcon, ArrowRightIcon,
    SlidersHorizontalIcon, SearchXIcon, SparklesIcon, LoaderIcon,
    CheckCircleIcon, ClockIcon, WifiOffIcon, XIcon, GridIcon,
} from 'lucide-react';
import { useUserStore } from '@/stores/userStore';
import { useBookingStore } from '@/stores/bookingStore';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const AVAIL_STYLES = {
    Available: { label: 'Available', dot: 'bg-emerald-400', badge: 'bg-emerald-50 text-emerald-700', icon: CheckCircleIcon },
    Busy: { label: 'Busy', dot: 'bg-amber-400', badge: 'bg-amber-50 text-amber-700', icon: ClockIcon },
    Offline: { label: 'Offline', dot: 'bg-slate-300', badge: 'bg-slate-100 text-slate-500', icon: WifiOffIcon },
};

export default function UserSearch() {
    const location = useLocation();
    const navigate = useNavigate();
    const { workers, fetchWorkers, isLoading, error } = useUserStore();
    const setCurrentBooking = useBookingStore(s => s.setCurrentBooking);

    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [availabilityFilter, setAvailabilityFilter] = useState('all');
    const [showFilters, setShowFilters] = useState(false);
    const [categories, setCategories] = useState([]);
    const [catsLoading, setCatsLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/category')
            .then(r => r.json())
            .then(d => { if (d.success) setCategories(d.data || d.categories || []); })
            .catch(() => { })
            .finally(() => setCatsLoading(false));
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
        const initialCategory = location.state?.category || 'all';
        setCategoryFilter(initialCategory);
        fetchWorkers({ category: initialCategory !== 'all' ? initialCategory : undefined, search: searchQuery || undefined });
    }, [location.state, fetchWorkers]);

    const handleSearch = () => {
        fetchWorkers({
            search: searchQuery,
            category: categoryFilter !== 'all' ? categoryFilter : undefined,
            availability: availabilityFilter !== 'all' ? availabilityFilter : undefined,
        });
    };

    const handleCategoryChip = (id) => {
        setCategoryFilter(id);
        fetchWorkers({ category: id !== 'all' ? id : undefined, search: searchQuery || undefined });
    };

    const handleBookWorker = (worker) => {
        setCurrentBooking({ workerId: worker._id, workerName: worker.name, category: worker.skills?.[0] || 'General', price: worker.hourlyRate });
        navigate('/user/booking');
    };

    const resetFilters = () => {
        setSearchQuery(''); setCategoryFilter('all'); setAvailabilityFilter('all'); fetchWorkers();
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-20 animate-in fade-in duration-500">

            {/* ── Hero Search Banner ── */}
            <div className="relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 rounded-3xl p-8 md:p-12 text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-2xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-violet-500/20 rounded-full -ml-16 -mb-16 blur-2xl" />

                <div className="relative z-10 space-y-6 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                        <SparklesIcon className="w-3.5 h-3.5 text-amber-300" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Find the Right Professional</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                        Book a Trusted<br />
                        <span className="text-indigo-200">Professional Near You</span>
                    </h1>

                    {/* Search Bar */}
                    <div className="flex gap-3 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/10">
                        <div className="relative flex-1">
                            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                            <Input
                                placeholder="Search by name or skill…"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleSearch()}
                                className="h-12 pl-11 bg-transparent border-none text-white placeholder:text-white/40 focus-visible:ring-0 font-medium"
                            />
                            {searchQuery && (
                                <button onClick={() => { setSearchQuery(''); fetchWorkers({ category: categoryFilter !== 'all' ? categoryFilter : undefined }); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors">
                                    <XIcon className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                        <Button onClick={handleSearch} className="h-12 px-6 bg-white text-indigo-700 hover:bg-white/90 rounded-xl font-bold gap-2 shrink-0">
                            <SearchIcon className="w-4 h-4" /> Search
                        </Button>
                    </div>
                </div>
            </div>

            {/* ── Category Chips ── */}
            <div className="overflow-x-auto pb-1">
                <div className="flex gap-2 min-w-max px-1">
                    <button
                        onClick={() => handleCategoryChip('all')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${categoryFilter === 'all'
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                            : 'bg-white border border-slate-100 text-slate-600 hover:border-indigo-200 hover:text-indigo-600 shadow-sm'
                            }`}
                    >
                        ✨ All
                    </button>

                    {catsLoading ? (
                        <div className="flex items-center gap-2 px-4 py-2">
                            <LoaderIcon className="w-3.5 h-3.5 animate-spin text-slate-300" />
                            <span className="text-xs text-slate-400">Loading…</span>
                        </div>
                    ) : (
                        categories.map(cat => (
                            <button
                                key={cat._id}
                                onClick={() => handleCategoryChip(cat._id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${categoryFilter === cat._id
                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                                    : 'bg-white border border-slate-100 text-slate-600 hover:border-indigo-200 hover:text-indigo-600 shadow-sm'
                                    }`}
                            >
                                {cat.icon ? <span>{cat.icon}</span> : <span>🛠️</span>} {cat.name}
                            </button>
                        ))
                    )}
                </div>
            </div>

            {/* ── Filter Bar ── */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center gap-2 h-9 px-4 rounded-2xl text-xs font-bold border transition-all ${showFilters ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-200 hover:text-indigo-600 shadow-sm'}`}
                    >
                        <SlidersHorizontalIcon className="w-3.5 h-3.5" />
                        {showFilters ? 'Hide Filters' : 'More Filters'}
                    </button>

                    {(categoryFilter !== 'all' || availabilityFilter !== 'all' || searchQuery) && (
                        <button onClick={resetFilters} className="flex items-center gap-1.5 h-9 px-4 rounded-2xl text-xs font-bold bg-red-50 text-red-500 hover:bg-red-100 border border-red-100 transition-all">
                            <XIcon className="w-3 h-3" /> Clear All
                        </button>
                    )}
                </div>

                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    {isLoading ? 'Searching…' : `${workers.length} professional${workers.length !== 1 ? 's' : ''} found`}
                </p>
            </div>

            {/* ── Extra Filters Panel ── */}
            {showFilters && (
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 animate-in slide-in-from-top-2 duration-300">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Category</label>
                            <Select value={categoryFilter} onValueChange={v => handleCategoryChip(v)}>
                                <SelectTrigger className="h-11 rounded-2xl border-slate-100 bg-slate-50 font-semibold">
                                    <SelectValue placeholder="All Categories" />
                                </SelectTrigger>
                                <SelectContent className="rounded-2xl border-none shadow-2xl">
                                    <SelectItem value="all">✨ All Categories</SelectItem>
                                    {categories.map(c => <SelectItem key={c._id} value={c._id}>{c.icon || '🛠️'} {c.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Availability</label>
                            <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                                <SelectTrigger className="h-11 rounded-2xl border-slate-100 bg-slate-50 font-semibold">
                                    <SelectValue placeholder="Any Status" />
                                </SelectTrigger>
                                <SelectContent className="rounded-2xl border-none shadow-2xl">
                                    <SelectItem value="all">Anyone</SelectItem>
                                    <SelectItem value="Available">✅ Available Now</SelectItem>
                                    <SelectItem value="Busy">🕐 Busy</SelectItem>
                                    <SelectItem value="Offline">🔕 Offline</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex items-end">
                            <Button onClick={handleSearch} className="w-full h-11 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
                                Apply Filters
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Results ── */}
            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-24 gap-4">
                    <LoaderIcon className="w-8 h-8 animate-spin text-indigo-500" />
                    <p className="text-sm text-slate-400 font-medium">Finding professionals for you…</p>
                </div>
            ) : error ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4 bg-white rounded-3xl border border-red-100 shadow-sm">
                    <p className="text-sm font-bold text-red-500">{error}</p>
                    <Button variant="outline" onClick={() => fetchWorkers()} className="rounded-2xl font-bold text-sm">Try Again</Button>
                </div>
            ) : workers.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 gap-5 text-center bg-white rounded-3xl border border-slate-100 shadow-sm">
                    <SearchXIcon className="w-12 h-12 text-slate-100" strokeWidth={1.5} />
                    <div>
                        <p className="text-xl font-black text-slate-700">No Professionals Found</p>
                        <p className="text-sm text-slate-400 mt-1 max-w-xs mx-auto">Try a different search term or remove filters.</p>
                    </div>
                    <Button onClick={resetFilters} variant="outline" className="rounded-2xl font-bold border-slate-200 h-10 px-6">Reset Filters</Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {workers.map((worker) => {
                        const avail = AVAIL_STYLES[worker.availabilityStatus] || AVAIL_STYLES.Offline;
                        const AvailIcon = avail.icon;
                        const isAvailable = worker.availabilityStatus === 'Available';

                        return (
                            <div
                                key={worker._id}
                                className={`relative bg-white rounded-3xl border shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group flex flex-col ${!isAvailable ? 'opacity-75' : 'border-slate-100 hover:-translate-y-1'}`}
                            >
                                {/* Busy / Offline overlay badge */}
                                {!isAvailable && (
                                    <div className="absolute top-3 right-3 z-10">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[10px] font-bold ${avail.badge}`}>
                                            <AvailIcon className="w-3 h-3" /> {avail.label}
                                        </span>
                                    </div>
                                )}

                                {/* Card Top */}
                                <div className="p-6 pb-0">
                                    <div className="flex items-start gap-4">
                                        {/* Avatar */}
                                        <div className="relative shrink-0">
                                            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-100 to-violet-100 border-2 border-white shadow">
                                                {worker.profileImage ? (
                                                    <img src={worker.profileImage} alt={worker.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-indigo-600 text-2xl font-black">
                                                        {worker.name?.charAt(0)}
                                                    </div>
                                                )}
                                            </div>
                                            {isAvailable && (
                                                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white" />
                                            )}
                                        </div>

                                        {/* Name & Skills */}
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-black text-slate-900 text-base group-hover:text-indigo-600 transition-colors truncate">{worker.name}</h3>
                                            <div className="flex flex-wrap gap-1 mt-1.5">
                                                {worker.skills?.slice(0, 2).map(skill => (
                                                    <span key={skill} className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-lg">{skill}</span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Rate */}
                                        <div className="shrink-0 text-right">
                                            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Rate</p>
                                            <p className="font-black text-slate-900 text-sm">₹{worker.hourlyRate}</p>
                                            <p className="text-[9px] text-slate-400">/day</p>
                                        </div>
                                    </div>

                                    {/* Stats Row */}
                                    <div className="flex items-center justify-between mt-5 py-4 border-t border-slate-50">
                                        <div className="flex items-center gap-1.5">
                                            <StarIcon className="w-4 h-4 fill-amber-400 text-amber-400" />
                                            <span className="font-bold text-sm text-slate-900">{worker.averageRating?.toFixed(1) || '0.0'}</span>
                                            <span className="text-xs text-slate-400">({worker.reviewCount || 0} reviews)</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                                            <MapPinIcon className="w-3.5 h-3.5" />
                                            <span className="truncate max-w-[100px]">{worker.location?.address?.split(',')[0] || 'Nearby'}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Bio */}
                                <div className="px-6 pb-4">
                                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                                        {worker.bio || 'Experienced professional ready to help with your needs.'}
                                    </p>
                                </div>

                                {/* Action Buttons */}
                                <div className="p-5 pt-0 mt-auto flex gap-3">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => navigate(`/user/worker/${worker._id}`)}
                                        className="flex-1 h-10 rounded-2xl border-slate-100 text-slate-600 hover:text-indigo-600 hover:border-indigo-200 font-bold text-xs"
                                    >
                                        View Profile
                                    </Button>
                                    <Button
                                        size="sm"
                                        disabled={!isAvailable}
                                        onClick={() => handleBookWorker(worker)}
                                        className="flex-[2] h-10 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs gap-1.5 shadow-lg shadow-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isAvailable ? (
                                            <><ZapIcon className="w-3.5 h-3.5" /> Book Now</>
                                        ) : (
                                            <>{avail.label}</>
                                        )}
                                        {isAvailable && <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />}
                                    </Button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
