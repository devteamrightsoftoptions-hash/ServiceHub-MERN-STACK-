import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useWorkerStore } from '@/stores/workerStore';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';
import {
  UploadIcon,
  XIcon,
  BriefcaseIcon,
  MapPinIcon,
  UserIcon,
  PhoneIcon,
  MailIcon,
  BanknoteIcon,
  ZapIcon,
  GlobeIcon,
  ShieldCheckIcon,
  PlusIcon,
  ImageIcon
} from 'lucide-react';

const availableSkills = [
  'Plumbing',
  'Electrical',
  'Carpentry',
  'Painting',
  'HVAC',
  'Roofing',
  'Flooring',
  'Landscaping',
];

export default function WorkerProfile() {
  const { toast } = useToast();
  const { skills, addSkill, removeSkill, profile: storeProfile, updateProfile, fetchProfile, uploadImage, uploadImages } = useWorkerStore();

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    bio: '',
    hourlyRate: 0,
    experience: [],
    address: '',
    location: null, // New: { lat, lng }
    categories: [],
    profileImage: '',
    portfolio: [],
  });

  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [newExperience, setNewExperience] = useState({ title: '', company: '', years: '' });
  const [uploadingProfileImage, setUploadingProfileImage] = useState(false);
  const [uploadingPortfolio, setUploadingPortfolio] = useState(false);
  const [detectingLocation, setDetectingLocation] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/categories');
        const data = await response.json();
        if (data.success) {
          setCategories(data.data);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setCategoriesLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const { user } = useAuthStore();

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    if (storeProfile) {
      setProfile({
        name: storeProfile.name || user?.username || '',
        email: storeProfile.email || user?.email || '',
        phone: storeProfile.phone || user?.phone || '',
        bio: storeProfile.bio || '',
        hourlyRate: storeProfile.hourlyRate || 0,
        experience: storeProfile.experience || [],
        address: storeProfile.address || '',
        location: storeProfile.location?.coordinates?.length === 2 
          ? { lng: storeProfile.location.coordinates[0], lat: storeProfile.location.coordinates[1] } 
          : null,
        categories: Array.isArray(storeProfile.categories) 
          ? storeProfile.categories.map(c => c._id || c) 
          : [storeProfile.category?._id || storeProfile.category].filter(Boolean),
        profileImage: storeProfile.profileImage || '',
        portfolio: storeProfile.portfolio || [],
      });
    } else if (user) {
      setProfile((prev) => ({
        ...prev,
        username: user.username || '',
        email: user.email || '',
        phone: user.phone || ''
      }));
    }
  }, [storeProfile, user]);

  const handleSetLocation = () => {
    if (navigator.geolocation) {
      setDetectingLocation(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setProfile(prev => ({
            ...prev,
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            }
          }));
          setDetectingLocation(false);
          toast({ title: 'Location Detected', description: 'Your service coordinates have been captured successfully.' });
        },
        (error) => {
          setDetectingLocation(false);
          toast({ variant: 'destructive', title: 'Location Error', description: 'Could not detect location. Please check permissions.' });
        }
      );
    }
  };

  const handleSaveProfile = async () => {
    const payload = { ...profile, skills };
    const success = await updateProfile(payload);
    if (success) {
      toast({
        title: 'Profile Synchronized',
        description: 'Your professional credentials have been updated.',
      });
    } else {
      toast({
        variant: "destructive",
        title: 'Sync Failed',
        description: 'Internal error while updating profile.',
      });
    }
  };

  const handleSkillToggle = (skill) => {
    if (skills.includes(skill)) {
      removeSkill(skill);
    } else {
      addSkill(skill);
    }
  };

  const addExperience = () => {
    if (newExperience.title && newExperience.company) {
      setProfile({
        ...profile,
        experience: [...profile.experience, newExperience]
      });
      setNewExperience({ title: '', company: '', years: '' });
    }
  };

  const removeExperience = (index) => {
    const updatedExp = profile.experience.filter((_, i) => i !== index);
    setProfile({ ...profile, experience: updatedExp });
  };

  const handleProfileImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadingProfileImage(true);
      const url = await uploadImage(file);
      if (url) {
        setProfile({ ...profile, profileImage: url });
        toast({ title: 'Photo Uploaded', description: 'Your profile photo has been updated.' });
      }
      setUploadingProfileImage(false);
    }
  };

  const handlePortfolioUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setUploadingPortfolio(true);
      const urls = await uploadImages(files);
      const newItems = urls.map(url => ({ url, title: '', description: '' }));
      setProfile({ ...profile, portfolio: [...(profile.portfolio || []), ...newItems] });
      toast({ title: 'Images Uploaded', description: `${urls.length} works added to your portfolio.` });
      setUploadingPortfolio(false);
    }
  };

  const removePortfolioItem = (index) => {
    const updated = profile.portfolio.filter((_, i) => i !== index);
    setProfile({ ...profile, portfolio: updated });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20 animate-in fade-in duration-700">
      {/* Premium Hero Section */}
      <div className="relative p-12 rounded-[3rem] bg-gradient-to-br from-primary via-primary/90 to-blue-900 text-white overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-white/5 rounded-full blur-2xl" />

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="relative group">
            <div className="w-32 h-32 md:w-44 md:h-44 rounded-[2.5rem] bg-white animate-in zoom-in-50 duration-500 overflow-hidden border-4 border-white/20 shadow-2xl relative">
              {profile.profileImage ? (
                <img src={profile.profileImage} alt="Profile" className={`w-full h-full object-cover ${uploadingProfileImage ? 'opacity-50' : ''}`} />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-primary text-5xl font-black">
                  {profile.name ? profile.name.charAt(0).toUpperCase() : 'P'}
                </div>
              )}
              {uploadingProfileImage && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                   <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
                </div>
              )}
            </div>
            <label className={`absolute -bottom-4 -right-4 p-4 bg-white text-primary rounded-2xl shadow-xl hover:scale-110 transition-transform cursor-pointer group-hover:bg-primary group-hover:text-white ${uploadingProfileImage ? 'pointer-events-none opacity-50' : ''}`}>
              <UploadIcon className="w-6 h-6" />
              <input type="file" className="hidden" accept="image/*" onChange={handleProfileImageChange} disabled={uploadingProfileImage} />
            </label>
          </div>

          <div className="text-center md:text-left space-y-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-none px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase backdrop-blur-md">
                My Reputation
              </Badge>
              {storeProfile?.isVerified && (
                <Badge className="bg-success text-white border-none px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase flex items-center gap-1.5">
                  <ShieldCheckIcon className="w-3.5 h-3.5" /> Verified Partner
                </Badge>
              )}
            </div>
            <h1 className="text-5xl md:text-7xl font-black font-heading tracking-tighter leading-none">
              Edit <span className="text-white/80">Profile</span>
            </h1>
            <p className="text-white/60 text-lg max-w-xl font-medium">
              Refine your professional presence on the ServiceHub platform to maximize visibility and client trust.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Navigation & Controls */}
        <div className="lg:col-span-4 space-y-8">


          <Card className="border-none shadow-xl bg-slate-900 text-white rounded-[2.5rem] overflow-hidden group">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-xl font-black font-heading flex items-center gap-3">
                <div className="p-2.5 bg-white/10 rounded-xl text-white">
                  <GlobeIcon className="w-5 h-5" />
                </div>
                Visibility Status
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" />
                  <span className="text-sm font-black uppercase tracking-widest text-white/80">Active Listing</span>
                </div>
                <Badge className="bg-white/10 text-white border-none">Visible</Badge>
              </div>
              <p className="text-sm text-white/50 font-medium leading-relaxed">
                Your profile is currently indexed and visible to all clients within a 15km radius.
              </p>
              <Button variant="secondary" className="w-full h-12 rounded-2xl font-black text-xs uppercase tracking-[0.2em] bg-white text-slate-900 border-none hover:bg-white/90">
                Preview Public View
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Form Fields */}
        <div className="lg:col-span-8 space-y-10">
          <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden">
            <CardHeader className="p-10 border-b border-border/50">
              <CardTitle className="text-2xl font-black font-heading">Personal Information</CardTitle>
              <CardDescription className="text-base font-medium">Basic details and contact information</CardDescription>
            </CardHeader>
            <CardContent className="p-10 space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="group space-y-3">
                  <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1 group-focus-within:text-primary transition-colors">Full Name</Label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="name"
                      className="h-14 pl-12 bg-muted/20 border-transparent rounded-2xl focus:bg-white focus:border-primary/20 transition-all font-bold"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    />
                  </div>
                </div>
                <div className="group space-y-3">
                  <Label htmlFor="phone" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1 group-focus-within:text-primary transition-colors">Phone Number</Label>
                  <div className="relative">
                    <PhoneIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="phone"
                      className="h-14 pl-12 bg-muted/20 border-transparent rounded-2xl focus:bg-white focus:border-primary/20 transition-all font-bold"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="group space-y-3">
                <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1 group-focus-within:text-primary transition-colors">Email Address</Label>
                <div className="relative">
                  <MailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    className="h-14 pl-12 bg-muted/20 border-transparent rounded-2xl focus:bg-white focus:border-primary/20 transition-all font-bold"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="group space-y-3">
                <Label htmlFor="address" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1 group-focus-within:text-primary transition-colors">Service Location / Base Address</Label>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <MapPinIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="address"
                      className="h-14 pl-12 bg-muted/20 border-transparent rounded-2xl focus:bg-white focus:border-primary/20 transition-all font-bold"
                      value={profile.address}
                      onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                      placeholder="e.g. Malviya Nagar, New Delhi"
                    />
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={handleSetLocation}
                    disabled={detectingLocation}
                    className="h-14 rounded-2xl border-dashed border-2 border-primary/20 hover:border-primary text-primary font-black text-[10px] uppercase tracking-widest gap-2 bg-primary/5"
                  >
                    {detectingLocation ? <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" /> : <GlobeIcon className="w-4 h-4" />}
                    {profile.location ? "Update GPS Point" : "Set GPS Location"}
                  </Button>
                </div>
                {profile.location && (
                  <p className="text-[10px] font-bold text-success uppercase tracking-widest ml-1 flex items-center gap-1.5">
                    <ShieldCheckIcon className="w-3 h-3" /> Service Coordinates Set: {profile.location.lat.toFixed(4)}, {profile.location.lng.toFixed(4)}
                  </p>
                )}
                <p className="text-xs text-muted-foreground ml-1">
                  Your address helps users find you, but GPS coordinates are required for the "Near Me" filter to work accurately.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden">
            <CardHeader className="p-10 border-b border-border/50">
              <CardTitle className="text-2xl font-black font-heading">Service Details</CardTitle>
              <CardDescription className="text-base font-medium">Your work experience, pricing, and bio</CardDescription>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
              <div className="grid md:grid-cols-2 gap-8">
                 <div className="group space-y-4 md:col-span-2">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Service Categories (Select multiple)</Label>
                  <div className="flex flex-wrap gap-3 p-6 bg-muted/20 rounded-[2rem] min-h-[100px]">
                    {categories.map((cat) => (
                      <Badge
                        key={cat._id}
                        className={`px-4 py-2.5 rounded-2xl cursor-pointer transition-all border-2 flex items-center gap-2 ${profile.categories.includes(cat._id)
                          ? 'bg-tertiary border-tertiary text-white shadow-lg shadow-tertiary/20'
                          : 'bg-white border-transparent text-slate-600 hover:border-tertiary/20 hover:bg-slate-50'
                          }`}
                        onClick={() => {
                          const current = profile.categories;
                          const updated = current.includes(cat._id)
                            ? current.filter(id => id !== cat._id)
                            : [...current, cat._id];
                          setProfile({ ...profile, categories: updated });
                        }}
                      >
                        <span className="text-lg">{cat.icon}</span>
                        <span className="font-black text-[10px] uppercase tracking-wider">{cat.name}</span>
                        {profile.categories.includes(cat._id) && <XIcon className="w-3.5 h-3.5" />}
                      </Badge>
                    ))}
                    {categoriesLoading && <p className="text-xs text-muted-foreground animate-pulse">Initializing categories...</p>}
                  </div>
                </div>

                <div className="group space-y-3">
                  <Label htmlFor="rate" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Daily Wage (rs/day)</Label>
                  <div className="relative">
                    <BanknoteIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="rate"
                      type="number"
                      className="h-14 pl-12 bg-muted/20 border-transparent rounded-2xl focus:bg-white focus:border-primary/20 transition-all font-bold"
                      value={profile.hourlyRate}
                      onChange={(e) => setProfile({ ...profile, hourlyRate: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </div>

              <div className="group space-y-3">
                <Label htmlFor="bio" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Bio / Description</Label>
                <Textarea
                  id="bio"
                  className="min-h-[180px] p-6 bg-muted/20 border-transparent rounded-[2rem] focus:bg-white focus:border-primary/20 transition-all font-bold leading-relaxed"
                  placeholder="Describe your skills, experience, and what makes you a great worker..."
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                />
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Work Experience</Label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-muted/10 p-6 rounded-[2rem] border border-dashed border-border">
                  <div className="md:col-span-5 space-y-2">
                    <Input
                      className="bg-white border-transparent h-12 rounded-xl text-xs font-bold"
                      value={newExperience.title}
                      onChange={(e) => setNewExperience({ ...newExperience, title: e.target.value })}
                      placeholder="Job Title"
                    />
                  </div>
                  <div className="md:col-span-4 space-y-2">
                    <Input
                      className="bg-white border-transparent h-12 rounded-xl text-xs font-bold"
                      value={newExperience.company}
                      onChange={(e) => setNewExperience({ ...newExperience, company: e.target.value })}
                      placeholder="Organization"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <Button onClick={addExperience} className="w-full h-12 rounded-xl bg-slate-900 text-white font-black text-xs uppercase tracking-widest shadow-lg">
                      Add Experience
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  {profile.experience?.map((exp, index) => (
                    <div key={index} className="flex items-center justify-between p-5 bg-white border border-border/50 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-5">
                        <div className="p-3 bg-secondary/30 text-primary rounded-xl">
                          <BriefcaseIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-black text-slate-900">{exp.title}</p>
                          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{exp.company}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="hover:bg-destructive/10 hover:text-destructive text-muted-foreground rounded-xl" onClick={() => removeExperience(index)}>
                        <XIcon className="w-5 h-5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden">
            <CardHeader className="p-10 border-b border-border/50">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-black font-heading">Work Portfolio</CardTitle>
                  <CardDescription className="text-base font-medium">Showcase your best projects and previous work</CardDescription>
                </div>
                <label className={`p-4 bg-slate-900 text-white rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer flex items-center gap-2 ${uploadingPortfolio ? 'pointer-events-none opacity-50' : ''}`}>
                  {uploadingPortfolio ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <PlusIcon className="w-5 h-5" />}
                  <span className="text-xs font-bold uppercase tracking-widest pl-1">{uploadingPortfolio ? 'Uploading...' : 'Add Work'}</span>
                  <input type="file" className="hidden" multiple accept="image/*" onChange={handlePortfolioUpload} disabled={uploadingPortfolio} />
                </label>
              </div>
            </CardHeader>
            <CardContent className="p-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {profile.portfolio?.length > 0 ? (
                  profile.portfolio.map((item, index) => (
                    <div key={index} className="group relative rounded-3xl overflow-hidden aspect-square bg-slate-100 border border-slate-200">
                      <img src={item.url} alt={`Work ${index}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                        <Button 
                          variant="destructive" 
                          size="icon" 
                          className="absolute top-4 right-4 rounded-xl scale-75 group-hover:scale-100 transition-transform"
                          onClick={() => removePortfolioItem(index)}
                        >
                          <XIcon className="w-4 h-4" />
                        </Button>
                        <Input 
                          placeholder="Project Title" 
                          className="h-10 bg-white/20 border-white/30 text-white placeholder:text-white/60 mb-2 rounded-xl text-xs font-bold backdrop-blur-md"
                          value={item.title}
                          onChange={(e) => {
                            const updated = [...profile.portfolio];
                            updated[index].title = e.target.value;
                            setProfile({ ...profile, portfolio: updated });
                          }}
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-100 rounded-[3rem]">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <ImageIcon className="w-10 h-10 text-slate-300" />
                    </div>
                    <p className="text-slate-500 font-bold text-lg">Portfolio is empty</p>
                    <p className="text-slate-400 text-sm font-medium">Upload photos of your work to gain client trust.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4 p-8 bg-white/50 backdrop-blur-md rounded-[2.5rem] border border-white/20 shadow-xl">
            <Button variant="outline" className="h-14 px-10 rounded-2xl font-black text-xs uppercase tracking-[0.2em] border-border/50 hover:bg-white">Discard</Button>
            <Button
              size="lg"
              onClick={handleSaveProfile}
              className="h-14 px-12 bg-primary text-white hover:bg-primary/90 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/20"
            >
              Synchronize Profile
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
