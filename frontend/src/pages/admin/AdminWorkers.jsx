import { useEffect, useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, ShieldCheck, Briefcase, RefreshCw, XCircle, UserCheck, UserMinus, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const API_BASE_URL = "http://localhost:5000/api/admin/workers";

export default function AdminWorkers() {
  const [workers, setWorkers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchWorkers = useCallback(async () => {
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`${API_BASE_URL}?search=${search}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setWorkers(data.workers || []);
      } else {
        toast({ title: "Error", description: "Failed to fetch workers", variant: "destructive" });
      }
    } catch (error) {
      console.error("Fetch error:", error);
      toast({ title: "Connection Error", description: "Server unreachable", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [search, toast]);

  useEffect(() => {
    fetchWorkers();
  }, [fetchWorkers]);

  const handleAction = async (id, action) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`${API_BASE_URL}/${id}/${action}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Success", description: `Worker ${action === 'approve' ? 'authorized' : 'restricted'} successfully.` });
        fetchWorkers();
      }
    } catch (error) {
      toast({ title: "Error", description: "Operation failed", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-4xl font-heading font-black tracking-tight underline decoration-primary/30 decoration-8 underline-offset-8">Asset Management</h1>
          </div>
          <p className="text-muted-foreground text-lg font-medium italic">Full-cycle verification and deployment oversight of all technical assets.</p>
        </div>
        <Button onClick={() => fetchWorkers()} variant="outline" className="h-14 rounded-2xl px-6 border-muted-foreground/20" disabled={loading}>
          <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Sync Registry
        </Button>
      </div>

      <Card className="border-none shadow-xl bg-card rounded-[2.5rem] overflow-hidden">
        <CardContent className="p-8">
          <div className="relative group max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              placeholder="Query specialized technicals by name, skill, or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-14 bg-muted/50 border-none rounded-2xl focus-visible:ring-primary shadow-inner"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-card">
        <CardHeader className="bg-muted/30 p-10 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-3xl font-black tracking-tighter">Technical Directory</CardTitle>
              <CardDescription className="text-base font-medium">Monitoring {workers.length} verified technical profiles</CardDescription>
            </div>
            <div className="flex -space-x-4">
              {workers.slice(0, 5).map((w, i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-card bg-muted flex items-center justify-center overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${w.name}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-0">
              <thead>
                <tr className="bg-muted/10">
                  <th className="px-8 py-6 font-black text-[10px] text-muted-foreground uppercase tracking-widest">Technician</th>
                  <th className="px-8 py-6 font-black text-[10px] text-muted-foreground uppercase tracking-widest">Specialization</th>
                  <th className="px-8 py-6 font-black text-[10px] text-muted-foreground uppercase tracking-widest text-center">Status</th>
                  <th className="px-8 py-6 font-black text-[10px] text-muted-foreground uppercase tracking-widest text-center">Trust Index</th>
                  <th className="px-8 py-6 font-black text-[10px] text-muted-foreground uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loading ? (
                  Array(5).fill(0).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td colSpan={5} className="px-8 py-10 bg-muted/5"></td>
                    </tr>
                  ))
                ) : workers.length > 0 ? (
                  workers.map((worker) => (
                    <tr key={worker._id} className="hover:bg-muted/20 transition-all group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl font-black overflow-hidden ring-2 ring-primary/5">
                            <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${worker.name}`} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <span className="font-black text-foreground block text-base leading-none mb-1">{worker.name}</span>
                            <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{worker.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex flex-wrap gap-1">
                          {worker.skills?.slice(0, 3).map(skill => (
                            <Badge key={skill} variant="outline" className="text-[8px] font-black uppercase border-muted-foreground/10 bg-muted/20">{skill}</Badge>
                          ))}
                          {worker.skills?.length > 3 && <span className="text-[8px] font-black opacity-30 text-center pl-1">+{worker.skills.length - 3}</span>}
                        </div>
                      </td>
                      <td className="px-8 py-6 text-center">
                        {worker.isVerified ? (
                          <Badge className="bg-success/20 text-success border-success/30 px-3 py-1 font-black text-[10px] uppercase tracking-widest">Authorized</Badge>
                        ) : (
                          <Badge className="bg-warning/20 text-warning border-warning/30 px-3 py-1 font-black text-[10px] uppercase tracking-widest">Pending Sync</Badge>
                        )}
                      </td>
                      <td className="px-8 py-6 text-center">
                        <div className="flex flex-col items-center">
                          <div className="flex items-center gap-1 text-amber-500 mb-1">
                            <span className="font-black text-xl tracking-tighter">{worker.averageRating || 0}</span>
                            <span className="text-xs">★</span>
                          </div>
                          <span className="text-[8px] font-black uppercase text-muted-foreground tracking-widest">{worker.reviewCount || 0} Missions</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {!worker.isVerified ? (
                            <Button
                              onClick={() => handleAction(worker._id, 'approve')}
                              size="sm"
                              className="bg-success text-white hover:bg-success/90 h-10 rounded-xl px-4 font-black text-[10px] uppercase tracking-widest shadow-lg shadow-success/10"
                            >
                              <UserCheck className="w-4 h-4 mr-2" />
                              Authorize
                            </Button>
                          ) : (
                            <Button
                              onClick={() => handleAction(worker._id, 'reject')}
                              variant="outline"
                              size="sm"
                              className="text-destructive h-10 rounded-xl px-4 border-destructive/20 hover:bg-destructive/5 font-black text-[10px] uppercase tracking-widest"
                            >
                              <UserMinus className="w-4 h-4 mr-2" />
                              Restricted
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-8 py-24 text-center">
                      <div className="flex flex-col items-center gap-4 text-muted-foreground">
                        <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center">
                          <Briefcase className="w-10 h-10 opacity-20" />
                        </div>
                        <p className="text-xl font-black tracking-tight text-foreground/50">Zero registry entries detected for this query.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-center gap-10 py-6 bg-slate-900/5 rounded-[2rem] border border-dashed border-slate-900/10">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-success" />
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground">Encryption Active</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary" />
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground">Database Synchronized</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-amber-500" />
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground">Audit Trail Enabled</span>
        </div>
      </div>
    </div>
  );
}
