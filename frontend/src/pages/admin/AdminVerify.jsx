import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import {
  CheckCircleIcon,
  XCircleIcon,
  FileTextIcon,
  ShieldCheck,
  UserIcon,
  MailIcon,
  BriefcaseIcon,
  SearchIcon,
  Filter,
  RefreshCw,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const API_BASE = "http://localhost:5000/api/admin/workers";

export default function AdminVerify() {
  const { toast } = useToast();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('pending');

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/pending`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      // Even if API returns empty or non-success, we handle it
      if (Array.isArray(data)) {
        setRequests(data);
      } else if (data.success && Array.isArray(data.data)) {
        setRequests(data.data);
      } else {
        setRequests([]);
      }
    } catch (error) {
      console.error('Error fetching verification requests:', error);
      toast({ title: "Fetch Error", description: "Failed to load verification queue", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchRequests();
  }, [fetchRequests]);

  const handleApprove = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/${id}/approve`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (response.ok) {
        toast({
          title: 'Worker Authorized',
          description: 'The worker has been verified and can now operate on the platform',
        });
        fetchRequests();
      }
    } catch (error) {
      toast({ title: "Auth Error", description: "Approval failed", variant: "destructive" });
    }
  };

  const handleReject = async (id, reason = "Incomplete documentation") => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/${id}/reject`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ reason })
      });

      if (response.ok) {
        toast({
          title: 'Request Denied',
          description: 'The verification request has been declined',
          variant: 'destructive',
        });
        fetchRequests();
      }
    } catch (error) {
      toast({ title: "System Error", description: "Rejection failed", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-8 p-1 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-heading font-black text-foreground tracking-tight underline decoration-primary/30 decoration-8 underline-offset-8">
            Verification Center
          </h1>
          <p className="text-muted-foreground mt-4 text-lg font-medium italic">
            Ensuring platform integrity through meticulous professional auditing.
          </p>
        </div>
        <Button onClick={fetchRequests} variant="outline" className="h-12 px-6 rounded-xl border-primary/20 hover:bg-primary/10">
          <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh Audit Queue
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6 flex items-center gap-6">
            <div className="p-4 bg-warning/10 text-warning rounded-2xl"><Clock className="w-8 h-8" /></div>
            <div>
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Awaiting Review</p>
              <h3 className="text-3xl font-black font-heading tracking-tighter">{requests.length} Requests</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm opacity-50">
          <CardContent className="p-6 flex items-center gap-6">
            <div className="p-4 bg-success/10 text-success rounded-2xl"><ShieldCheck className="w-8 h-8" /></div>
            <div>
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Verified Today</p>
              <h3 className="text-3xl font-black font-heading tracking-tighter">0 Units</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
          <CardHeader className="p-0" />
          <CardContent className="p-6 flex items-center p-6 bg-primary/5 rounded-2xl border border-primary/10">
            <AlertTriangle className="w-6 h-6 text-primary mr-3 animate-pulse" />
            <p className="text-xs font-bold text-primary italic leading-tight">Identity verification requires valid legal documentation and certification checks.</p>
          </CardContent>
        </Card>
      </div>

      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none -z-10 rounded-3xl" />

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <RefreshCw className="w-12 h-12 text-primary animate-spin" />
            <p className="text-lg font-bold text-muted-foreground animate-pulse">Scanning Platform for Pending Identites...</p>
          </div>
        ) : requests.length === 0 ? (
          <Card className="border-none shadow-2xl bg-card overflow-hidden">
            <CardContent className="py-24 text-center">
              <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-10 h-10 text-muted-foreground/30" />
              </div>
              <h3 className="text-2xl font-black font-heading text-foreground">Operational Queue Clear</h3>
              <p className="text-muted-foreground mt-2 font-medium">All worker verification requests have been addressed.</p>
              <Button onClick={fetchRequests} variant="link" className="mt-4 font-bold text-primary">Check for new applications</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {requests.map((request) => (
              <Card key={request._id} className="border-none shadow-xl bg-card hover:shadow-2xl transition-all duration-300 group overflow-hidden border-l-4 border-l-warning">
                <CardHeader className="bg-muted/30 p-8 border-b border-border/50">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-5">
                      <Avatar className="h-16 w-16 ring-4 ring-warning/20 shadow-lg group-hover:scale-110 transition-transform">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${request.workerId?.name || request.id}`} />
                        <AvatarFallback className="bg-warning/10 text-warning font-black text-xl">
                          {request.workerId?.name?.charAt(0) || "W"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-2xl font-black font-heading tracking-tight text-foreground group-hover:text-primary transition-colors">
                          {request.workerId?.name || "Unknown Professional"}
                        </CardTitle>
                        <div className="flex items-center gap-3 mt-1 font-bold">
                          <Badge className="bg-warning/20 text-warning border-none px-3 py-1 text-[10px] uppercase tracking-tighter">Identity Review</Badge>
                          <span className="text-xs text-muted-foreground flex items-center gap-1 italic"><MailIcon className="w-3 h-3" /> {request.workerId?.email || "N/A"}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest bg-muted px-2 py-1 rounded">ID: {request._id?.slice(-6)}</p>
                  </div>
                </CardHeader>

                <CardContent className="p-8 space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-4 bg-muted/20 rounded-2xl border border-transparent group-hover:border-primary/20 transition-all">
                        <div className="p-2 bg-primary/10 text-primary rounded-xl"><BriefcaseIcon className="w-5 h-5" /></div>
                        <div>
                          <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Industry Classification</p>
                          <p className="font-bold text-foreground">{request.category || "General Services"}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-muted/20 rounded-2xl border border-transparent group-hover:border-primary/20 transition-all">
                        <div className="p-2 bg-tertiary/10 text-tertiary rounded-xl"><Clock className="w-5 h-5" /></div>
                        <div>
                          <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Submission Timestamp</p>
                          <p className="font-bold text-foreground">{new Date(request.createdAt).toLocaleDateString()} @ {new Date(request.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10 relative group-hover:bg-primary/10 transition-colors">
                      <h4 className="text-xs font-black uppercase text-primary mb-4 flex items-center gap-2">
                        <FileTextIcon className="w-4 h-4" /> Supporting Artifacts
                      </h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-white/50 border border-border/50 text-xs font-bold">
                          <span>Govt. ID Verification</span>
                          <Badge variant="outline" className="text-[9px] h-4 uppercase">View</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-white/50 border border-border/50 text-xs font-bold">
                          <span>Skill Certifications</span>
                          <Badge variant="outline" className="text-[9px] h-4 uppercase">View</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-white/50 border border-border/50 text-xs font-bold">
                          <span>Profile Biographic Data</span>
                          <Badge variant="outline" className="text-[9px] h-4 uppercase">Review</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                    <Button
                      onClick={() => handleReject(request._id)}
                      variant="ghost"
                      className="flex-1 h-12 bg-destructive/5 text-destructive hover:bg-destructive/10 border-none font-black uppercase tracking-widest transition-all rounded-xl"
                    >
                      <XCircleIcon className="w-5 h-5 mr-3" />
                      Decline Access
                    </Button>

                    <Button
                      onClick={() => handleApprove(request._id)}
                      className="flex-1 h-12 bg-success hover:bg-success/90 text-white font-black uppercase tracking-widest shadow-xl shadow-success/20 transition-all rounded-xl"
                    >
                      <CheckCircleIcon className="w-5 h-5 mr-3" />
                      Authorize Professional
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
