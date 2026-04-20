import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useWorkerStore } from '@/stores/workerStore';
import { useToast } from '@/hooks/use-toast';
import { CalendarIcon, ClockIcon, BanknoteIcon, UserIcon, MailIcon, PhoneIcon, TrendingUpIcon, MessageCircle } from 'lucide-react';
import { useMemo } from 'react';

export default function WorkerRequests() {
  const { toast } = useToast();
  const { jobRequests, acceptJob, rejectJob, fetchJobs, updateJobStatus } = useWorkerStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchJobs();
  }, []);

  const handleAccept = (id) => {
    acceptJob(id);
    toast({
      title: 'Job accepted',
      description: 'The customer has been notified',
    });
  };

  const handleReject = (id) => {
    rejectJob(id);
    toast({
      title: 'Job rejected',
      description: 'The request has been declined',
    });
  };

  const totalRequests = jobRequests.length;
  const acceptedRequests = jobRequests.filter((job) => ['accepted', 'work in progress'].includes(job.status)).length;
  const rejectedRequests = jobRequests.filter((job) => job.status === 'rejected').length;
  const completedJobs = jobRequests.filter((job) => job.status === 'completed').length;
  const pendingRequests = jobRequests.filter((job) => job.status === 'pending');

  const stats = [
    { label: 'Total Requests', value: totalRequests, color: 'text-slate-600', bg: 'bg-slate-50' },
    { label: 'Accepted', value: acceptedRequests, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Rejected', value: rejectedRequests, color: 'text-destructive', bg: 'bg-red-50' },
    { label: 'Completed', value: completedJobs, color: 'text-success', bg: 'bg-green-50' },
  ];

  const clientNetwork = useMemo(() => {
    const clients = {};
    jobRequests.forEach(job => {
      if (!job.customerId) return;
      if (!clients[job.customerId]) {
        clients[job.customerId] = {
          id: job.customerId,
          name: job.customerName,
          email: job.customerEmail,
          phone: job.customerPhone,
          image: job.customerImage,
          totalBookings: 0,
          totalSpent: 0,
          latestJob: job
        };
      }
      clients[job.customerId].totalBookings += 1;
      clients[job.customerId].totalSpent += (job.price || 0);
      if (new Date(job.date) > new Date(clients[job.customerId].latestJob.date)) {
        clients[job.customerId].latestJob = job;
      }
    });
    return Object.values(clients);
  }, [jobRequests]);

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-20 animate-in fade-in duration-700">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black font-heading tracking-tighter text-slate-900 leading-none">
            Service <span className="text-primary italic">Bookings</span>
          </h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mt-4 leading-relaxed">
            Manage your service requests and project details
          </p>
        </div>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-xl bg-white rounded-[2rem] overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
            <CardContent className="p-6">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{stat.label}</p>
              <div className="flex items-end justify-between">
                <p className={`text-3xl font-black font-heading tracking-tight ${stat.color}`}>{stat.value}</p>
                <div className={`p-2 ${stat.bg} ${stat.color} rounded-lg`}>
                   <div className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-10">
        {/* Pending Requests Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 px-2">
            <div className="w-2 h-8 bg-warning rounded-full" />
            <h2 className="text-xl font-black font-heading tracking-tight text-slate-900">New Service Requests</h2>
            {pendingRequests.length > 0 && <Badge className="bg-warning text-warning-foreground font-black px-3">{pendingRequests.length}</Badge>}
          </div>

          {pendingRequests.length === 0 ? (
            <Card className="border-none shadow-sm bg-slate-50 rounded-[2.5rem] py-20 text-center">
              <CardContent>
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                   <ClockIcon className="w-8 h-8 text-slate-200" />
                </div>
                <p className="text-slate-400 font-bold">No new service requests at the moment.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pendingRequests.map((job) => (
                <Card key={job.id} className="border-none shadow-xl bg-white rounded-[2.5rem] overflow-hidden group hover:shadow-2xl transition-all duration-500">
                  <CardHeader className="p-8 pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-xl font-black text-slate-400 border-2 border-white shadow-sm">
                          {job.customerName.charAt(0)}
                        </div>
                        <div>
                          <CardTitle className="text-xl font-black text-slate-900 tracking-tight">{job.customerName}</CardTitle>
                          <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest border-slate-100 text-slate-400 mt-1">
                            {job.category}
                          </Badge>
                        </div>
                      </div>
                      <Badge className="bg-warning/10 text-warning border-none font-black text-[9px] uppercase tracking-widest px-3 py-1">
                        Waiting for Approval
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="p-8 pt-4 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-4 bg-slate-50 rounded-2xl space-y-1">
                          <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Scheduled Date</p>
                          <div className="flex items-center gap-2 font-bold text-slate-900">
                            <CalendarIcon className="w-4 h-4 text-primary" />
                            <span>{job.date}</span>
                          </div>
                       </div>
                       <div className="p-4 bg-slate-50 rounded-2xl space-y-1">
                          <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Time Slot</p>
                          <div className="flex items-center gap-2 font-bold text-slate-900">
                            <ClockIcon className="w-4 h-4 text-primary" />
                            <span>{job.time}</span>
                          </div>
                       </div>
                    </div>

                    <div className="p-4 bg-primary/5 rounded-2xl flex items-center justify-between border border-primary/10">
                      <p className="text-[10px] font-black uppercase tracking-widest text-primary">Budget Valuation</p>
                      <p className="text-xl font-black text-primary">rs {job.price}</p>
                    </div>

                    {job.description && (
                      <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Job Description</p>
                        <p className="text-sm text-slate-600 font-medium leading-relaxed bg-slate-50/50 p-4 rounded-2xl border border-slate-50 italic">"{job.description}"</p>
                      </div>
                    )}

                    <div className="flex gap-4 pt-2">
                      <Button
                        onClick={() => handleReject(job.id)}
                        variant="outline"
                        className="flex-1 h-12 rounded-xl text-destructive border-transparent bg-destructive/5 hover:bg-destructive hover:text-white font-black text-[10px] uppercase tracking-widest transition-all"
                      >
                        Decline
                      </Button>

                      <Button
                        onClick={() => handleAccept(job.id)}
                        className="flex-1 h-12 rounded-xl bg-primary text-white hover:bg-primary/90 font-black text-[10px] uppercase tracking-widest shadow-lg shadow-primary/20 transition-all"
                      >
                        Accept Job
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

      {/* Active Jobs (Accepted & In Progress) */}
      {jobRequests.some((job) => ['accepted', 'work in progress'].includes(job.status)) && (
        <section className="space-y-6">
          <div className="flex items-center gap-3 px-2">
            <div className="w-2 h-8 bg-primary rounded-full" />
            <h2 className="text-xl font-black font-heading tracking-tight text-slate-900">Active Work Pipeline</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobRequests
              .filter((job) => ['accepted', 'work in progress'].includes(job.status))
              .map((job) => (
                <Card key={job.id} className="border-none shadow-xl bg-white rounded-[2.5rem] overflow-hidden">
                  <CardHeader className="p-8 pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-xl font-black text-slate-400 border-2 border-white shadow-sm">
                          {job.customerName.charAt(0)}
                        </div>
                        <div>
                          <CardTitle className="text-xl font-black text-slate-900 tracking-tight">{job.customerName}</CardTitle>
                          <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest border-slate-100 text-slate-400 mt-1">
                            {job.category}
                          </Badge>
                        </div>
                      </div>
                      <Badge className={
                        job.status === 'work in progress'
                          ? "bg-blue-100 text-blue-700 border-none font-black text-[9px] uppercase tracking-widest px-3 py-1"
                          : "bg-green-100 text-green-700 border-none font-black text-[9px] uppercase tracking-widest px-3 py-1"
                      }>
                        {job.status === 'work in progress' ? 'In Progress' : 'Authorized'}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="p-8 pt-4 space-y-6">
                    <div className="grid grid-cols-2 gap-4 text-sm font-bold text-slate-900">
                      <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl">
                        <CalendarIcon className="w-4 h-4 text-primary" />
                        <span>{job.date}</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl">
                        <ClockIcon className="w-4 h-4 text-primary" />
                        <span>{job.time}</span>
                      </div>
                    </div>

                    <div className="p-4 bg-primary text-white rounded-2xl flex items-center justify-between shadow-lg shadow-primary/20">
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Estimated Total</p>
                      <p className="text-xl font-black">rs {job.price}</p>
                    </div>

                    {job.status === 'accepted' && (
                      <div className="space-y-3">
                        {job.paymentInfo?.advanceStatus === 'Paid' ? (
                          <Button
                            className="w-full h-12 rounded-xl bg-slate-900 text-white hover:bg-slate-800 font-black text-[10px] uppercase tracking-widest"
                            onClick={() => updateJobStatus(job.id, 'Work In Progress')}
                          >
                            Start Working
                          </Button>
                        ) : (
                          <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl text-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-amber-600">Escrow Pending</p>
                            <p className="text-[9px] font-bold text-amber-500/80 mt-1 uppercase tracking-tight">Deployment authorized. Waiting for 20% advance token.</p>
                          </div>
                        )}
                      </div>
                    )}

                    {job.status === 'work in progress' && (
                      <Button
                        className="w-full h-12 rounded-xl bg-success text-white hover:bg-success/90 font-black text-[10px] uppercase tracking-widest shadow-lg shadow-success/20"
                        onClick={() => updateJobStatus(job.id, 'Completed')}
                      >
                        Mark as Completed
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
          </div>
        </section>
      )}

      {/* Partner Network & Client History */}
      <section className="space-y-6 pt-10 border-t border-slate-100">
          <div className="flex items-center gap-3 px-2">
            <div className="w-2 h-8 bg-slate-900 rounded-full" />
            <h2 className="text-xl font-black font-heading tracking-tight text-slate-900">Professional Network</h2>
            <Badge variant="outline" className="border-slate-200 text-slate-400 font-black px-3">{clientNetwork.length} Clients</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clientNetwork.map((client) => (
              <Card key={client.id} className="border-none shadow-xl bg-white rounded-[2.5rem] overflow-hidden group hover:scale-[1.02] transition-all duration-500">
                <CardHeader className="p-8 pb-4">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                       <div className="w-16 h-16 rounded-[1.5rem] bg-slate-100 flex items-center justify-center text-2xl font-black text-slate-400 border-2 border-white shadow-sm overflow-hidden">
                          {client.image ? (
                            <img src={client.image} alt={client.name} className="w-full h-full object-cover" />
                          ) : client.name?.charAt(0)}
                       </div>
                       <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success border-2 border-white rounded-full" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-black text-slate-900 tracking-tight">{client.name}</CardTitle>
                      <p className="text-[10px] font-black uppercase tracking-widest text-primary">Trusted Client</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-8 pt-4 space-y-6">
                  {/* Contact Dossier */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs font-bold text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <MailIcon className="w-4 h-4 text-primary" />
                      <span className="truncate">{client.email || "Confidential Email"}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-bold text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <PhoneIcon className="w-4 h-4 text-primary" />
                      <span>{client.phone || "No Contact Point"}</span>
                    </div>
                  </div>

                  {/* Activity Summary */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUpIcon className="w-3.5 h-3.5 text-primary" />
                        <span className="text-[8px] font-black uppercase tracking-widest text-primary">Value</span>
                      </div>
                      <p className="text-lg font-black text-slate-900">rs {client.totalSpent}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-2 mb-1">
                        <UserIcon className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Jobs</span>
                      </div>
                      <p className="text-lg font-black text-slate-900">{client.totalBookings}</p>
                    </div>
                  </div>

                </CardContent>
              </Card>
            ))}

            {clientNetwork.length === 0 && (
              <div className="col-span-full py-20 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-100 opacity-60">
                <p className="font-bold text-slate-400">No client connections established yet.</p>
              </div>
            )}
          </div>
      </section>
      </div>
    </div>
  );
}

