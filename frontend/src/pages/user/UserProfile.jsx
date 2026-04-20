import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CameraIcon, SaveIcon, UserIcon, MailIcon, PhoneIcon, LockIcon, ShieldCheckIcon, LoaderIcon } from 'lucide-react';

export default function UserProfile() {
  const { user, setUser } = useAuthStore();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ username: '', email: '', phone: '', password: '', profileImage: '' });

  useEffect(() => { fetchProfile(); }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/data/profile', { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } });
      const data = await res.json();
      if (data.success) setFormData({ username: data.data.username || '', email: data.data.email || '', phone: data.data.phone || '', password: '', profileImage: data.data.profileImage || '' });
    } catch { console.error('Error fetching profile'); }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/upload/single', { method: 'POST', headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }, body: fd });
      const data = await res.json();
      if (data.success) { setFormData(p => ({ ...p, profileImage: data.url })); toast({ title: '📸 Photo Updated', description: 'Your profile picture has been changed.' }); }
    } catch { toast({ title: 'Upload Failed', description: 'Could not upload image.', variant: 'destructive' }); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/data/update', { method: 'PUT', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` }, body: JSON.stringify(formData) });
      const data = await res.json();
      if (data.success) { toast({ title: '✅ Profile Saved', description: 'Your changes have been saved.' }); if (user) setUser({ ...user, ...data.user }); }
      else toast({ title: 'Update Failed', description: data.message, variant: 'destructive' });
    } catch { toast({ title: 'Error', description: 'Failed to save profile.', variant: 'destructive' }); }
    finally { setLoading(false); }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500 px-4">

      {/* Header */}
      <div>
        <p className="text-[11px] font-black uppercase tracking-widest text-indigo-500">Account</p>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 mt-1">My Profile</h1>
        <p className="text-sm text-slate-400 mt-1">Update your personal details and account settings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ── Left: Avatar Card ── */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 flex flex-col items-center text-center gap-5 sticky top-8">
            <div className="relative group">
              <Avatar className="h-28 w-28 border-4 border-slate-50 shadow-xl">
                <AvatarImage src={formData.profileImage} className="object-cover" />
                <AvatarFallback className="bg-indigo-600 text-white text-4xl font-black">
                  {formData.username?.charAt(0)?.toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              <label className="absolute bottom-1 right-1 p-2.5 bg-indigo-600 text-white rounded-2xl shadow-lg cursor-pointer hover:bg-indigo-700 transition-all border-2 border-white">
                <CameraIcon className="w-4 h-4" />
                <input type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
              </label>
            </div>

            <div>
              <h3 className="text-xl font-black text-slate-900">{formData.username || 'Your Name'}</h3>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Customer Account</p>
            </div>

            <div className="w-full space-y-2 pt-4 border-t border-slate-50">
              <div className="flex items-center gap-3 bg-slate-50 rounded-2xl p-3">
                <MailIcon className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-600 truncate">{formData.email || 'No email'}</span>
              </div>
              {formData.phone && (
                <div className="flex items-center gap-3 bg-slate-50 rounded-2xl p-3">
                  <PhoneIcon className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="text-xs font-semibold text-slate-600">{formData.phone}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold">
              <ShieldCheckIcon className="w-4 h-4" />
              Verified Account
            </div>
          </div>
        </div>

        {/* ── Right: Form ── */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-50 bg-slate-50/40">
              <h2 className="font-black text-slate-900">Account Settings</h2>
              <p className="text-xs text-slate-400 mt-0.5">Keep your information up to date.</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Full Name</Label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <Input value={formData.username} onChange={e => setFormData({ ...formData, username: e.target.value })} className="h-12 pl-11 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white transition-all" placeholder="Your name" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Phone Number</Label>
                  <div className="relative">
                    <PhoneIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <Input value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="h-12 pl-11 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white transition-all" placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email Address</Label>
                <div className="relative opacity-60">
                  <MailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                  <Input disabled value={formData.email} className="h-12 pl-11 rounded-2xl border-slate-100 bg-slate-100 font-semibold" />
                </div>
                <p className="text-[10px] text-slate-400 font-medium ml-1">Email is locked and cannot be changed.</p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-50">
                <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Change Password</Label>
                <p className="text-[10px] text-slate-400 font-medium -mt-1 mb-2">Leave blank to keep your current password.</p>
                <div className="relative">
                  <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                  <Input type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} className="h-12 pl-11 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white transition-all" placeholder="New password" />
                </div>
              </div>

              <Button disabled={loading} className="w-full h-12 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-lg shadow-indigo-100 gap-2 transition-all">
                {loading ? <><LoaderIcon className="w-4 h-4 animate-spin" /> Saving…</> : <><SaveIcon className="w-4 h-4" /> Save Changes</>}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
