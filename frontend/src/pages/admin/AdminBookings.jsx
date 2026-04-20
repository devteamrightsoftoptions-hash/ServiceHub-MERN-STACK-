import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Calendar, User, Briefcase, RefreshCw, XCircle, Clock, CreditCard, CheckCircle2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const API_BASE_URL = "http://localhost:5000/api/admin/bookings";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { toast } = useToast();
  const limit = 10;

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    const token = localStorage.getItem("token");

    const query = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      search,
      status,
      from: fromDate,
      to: toDate,
    });

    try {
      const res = await fetch(`${API_BASE_URL}?${query}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (data.success) {
        setBookings(data.bookings || []);
        setTotalPages(data.totalPages || 1);
      } else {
        toast({
          title: "Error",
          description: data.message || "Failed to fetch bookings",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Fetch error:", error);
      toast({
        title: "Connection Error",
        description: "Could not connect to the server",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [page, search, status, fromDate, toDate, toast]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleCancelAction = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`${API_BASE_URL}/${id}/cancel`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Success", description: "Booking cancelled successfully" });
        fetchBookings();
      }
    } catch (error) {
      toast({ title: "Error", description: "Operation failed", variant: "destructive" });
    }
  };

  const getStatusBadge = (status) => {
    const s = status.toLowerCase();
    switch (s) {
      case "completed":
        return <Badge className="bg-success/20 text-success hover:bg-success/30 border-success/30 px-3 py-1 capitalize">Completed</Badge>;
      case "accepted":
      case "confirmed":
        return <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-primary/30 px-3 py-1 capitalize">Confirmed</Badge>;
      case "pending":
        return <Badge className="bg-warning/20 text-warning hover:bg-warning/30 border-warning/30 px-3 py-1 capitalize"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
      case "cancelled":
        return <Badge className="bg-destructive/20 text-destructive hover:bg-destructive/30 border-destructive/30 px-3 py-1 capitalize">Cancelled</Badge>;
      case "reviewed":
        return <Badge className="bg-info/20 text-info hover:bg-info/30 border-info/30 px-3 py-1 capitalize">Reviewed</Badge>;
      default:
        return <Badge variant="outline" className="px-3 py-1 capitalize">{status}</Badge>;
    }
  };

  const getPaymentBadge = (paymentInfo) => {
    if (!paymentInfo) return <Badge variant="outline" className="opacity-50">No Info</Badge>;
    
    const { advanceStatus, balanceStatus } = paymentInfo;
    
    if (balanceStatus === "Paid") {
      return (
        <div className="flex flex-col gap-1">
          <Badge className="bg-success text-white border-none text-[10px] uppercase font-black px-2 py-0.5">Fully Paid</Badge>
          <span className="text-[8px] text-muted-foreground uppercase font-bold text-center">100% Cleared</span>
        </div>
      );
    }
    
    if (advanceStatus === "Paid") {
      return (
        <div className="flex flex-col gap-1">
          <Badge className="bg-primary/20 text-primary border-primary/20 text-[10px] uppercase font-black px-2 py-0.5">Partially Paid</Badge>
          <span className="text-[8px] text-muted-foreground uppercase font-bold text-center">50% Advance Received</span>
        </div>
      );
    }
    
    return (
      <div className="flex flex-col gap-1">
        <Badge variant="outline" className="text-[10px] uppercase font-black px-2 py-0.5 opacity-50">Unpaid</Badge>
        <span className="text-[8px] text-destructive uppercase font-bold text-center">Payment Fault</span>
      </div>
    );
  };

  return (
    <div className="space-y-10 p-1 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
           <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                 <CreditCard className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-4xl font-heading font-black text-foreground tracking-tight underline decoration-primary/30 decoration-8 underline-offset-8">Transactional Ledger</h1>
           </div>
           <p className="text-muted-foreground text-lg font-medium italic">High-fidelity monitoring of all platform service engagements and payment streams.</p>
        </div>
        <div className="flex items-center gap-4">
           <Card className="bg-muted/30 border-none shadow-sm px-6 py-4 rounded-2xl text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Total Assets</p>
              <p className="text-2xl font-black">{bookings.length}</p>
           </Card>
           <Button onClick={() => fetchBookings()} variant="outline" className="h-14 rounded-2xl px-6 border-muted-foreground/20" disabled={loading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh Data
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-xl bg-card rounded-[2.5rem] overflow-hidden">
        <CardContent className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-5 space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Search Parameters</label>
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  placeholder="Identify by user, technician, or sector..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-12 h-14 bg-muted/50 border-none rounded-2xl focus-visible:ring-primary shadow-inner"
                />
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Protocol Status</label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="h-14 bg-muted/50 border-none rounded-2xl">
                  <SelectValue placeholder="All States" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="all">Comprehensive View</SelectItem>
                  <SelectItem value="pending">Pending Authorization</SelectItem>
                  <SelectItem value="accepted">Accepted / Active</SelectItem>
                  <SelectItem value="completed">Mission Complete</SelectItem>
                  <SelectItem value="cancelled">Aborted Missions</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Start Bound</label>
                <Input
                  type="date"
                  className="h-14 bg-muted/50 border-none rounded-2xl"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">End Bound</label>
                <Input
                  type="date"
                  className="h-14 bg-muted/50 border-none rounded-2xl"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-card">
        <CardHeader className="bg-muted/30 p-10 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-3xl font-black tracking-tighter">Operational History</CardTitle>
              <CardDescription className="text-base font-medium">Monitoring {bookings.length} concurrent service threads</CardDescription>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-2xl flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-success" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-0">
              <thead>
                <tr className="bg-muted/10">
                  <th className="px-8 py-6 font-black text-[10px] text-muted-foreground uppercase tracking-widest">Protocol Entity</th>
                  <th className="px-8 py-6 font-black text-[10px] text-muted-foreground uppercase tracking-widest">Technical Asset</th>
                  <th className="px-8 py-6 font-black text-[10px] text-muted-foreground uppercase tracking-widest">Sector / Window</th>
                  <th className="px-8 py-6 font-black text-[10px] text-muted-foreground uppercase tracking-widest text-center">Financials</th>
                  <th className="px-8 py-6 font-black text-[10px] text-muted-foreground uppercase tracking-widest text-center">Auth Status</th>
                  <th className="px-8 py-6 font-black text-[10px] text-muted-foreground uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loading ? (
                  Array(5).fill(0).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td colSpan={6} className="px-8 py-10 bg-muted/5"></td>
                    </tr>
                  ))
                ) : bookings.length > 0 ? (
                  bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-muted/20 transition-all group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center ring-2 ring-primary/5">
                             <User className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <span className="font-black text-foreground block text-base leading-none mb-1">{b.customerName}</span>
                            <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Customer</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-tertiary/10 rounded-xl flex items-center justify-center ring-2 ring-tertiary/5">
                             <Briefcase className="w-5 h-5 text-tertiary" />
                          </div>
                          <div>
                            <span className="font-black text-foreground block text-base leading-none mb-1">{b.workerName}</span>
                            <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{b.category}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="space-y-1">
                           <div className="flex items-center gap-2 text-foreground font-bold">
                              <Calendar className="w-3.5 h-3.5 text-primary" />
                              {b.date}
                           </div>
                           <div className="flex items-center gap-2 text-muted-foreground text-[10px] font-black uppercase tracking-widest">
                              <Clock className="w-3.5 h-3.5" />
                              {b.timeSlot || b.time || 'N/A'}
                           </div>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-center">
                         <div className="inline-flex flex-col items-center">
                            <span className="font-black text-xl tracking-tighter">₹{b.amount}</span>
                            {getPaymentBadge(b.paymentInfo)}
                         </div>
                      </td>
                      <td className="px-8 py-6 text-center">
                        {getStatusBadge(b.status)}
                      </td>
                      <td className="px-8 py-6 text-right">
                        {b.status.toLowerCase() !== "cancelled" && b.status.toLowerCase() !== "completed" ? (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-destructive hover:bg-destructive/10 hover:text-destructive gap-2 h-10 rounded-xl px-4 font-black text-[10px] uppercase tracking-widest"
                            onClick={() => handleCancelAction(b.id)}
                          >
                            <XCircle className="w-4 h-4" />
                            Abort
                          </Button>
                        ) : (
                          <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/30 italic mr-4">Passive</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-8 py-24 text-center">
                      <div className="flex flex-col items-center gap-4 text-muted-foreground">
                        <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center">
                          <Search className="w-10 h-10 opacity-20" />
                        </div>
                        <p className="text-xl font-black tracking-tight text-foreground/50">Zero records match the current vector scan.</p>
                        <Button variant="ghost" className="font-black text-[10px] uppercase tracking-widest text-primary" onClick={() => { setSearch(""); setStatus("all"); setFromDate(""); setToDate(""); }}>Reset Local Filters</Button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
        {totalPages > 1 && (
          <div className="px-10 py-8 bg-muted/10 border-t border-border flex justify-between items-center">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Frame <span className="text-foreground">{page}</span> / {totalPages}</p>
            <div className="flex gap-4">
              <Button
                variant="outline"
                size="sm"
                disabled={page === 1 || loading}
                onClick={() => setPage(page - 1)}
                className="h-12 w-32 rounded-xl border-muted-foreground/20 font-black text-[10px] uppercase tracking-widest"
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={page === totalPages || loading}
                onClick={() => setPage(page + 1)}
                className="h-12 w-32 rounded-xl border-muted-foreground/20 font-black text-[10px] uppercase tracking-widest"
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>
      
      <div className="flex justify-center pb-8 opacity-30">
         <p className="text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground">ServiceHub Terminal Revision 4.5.1-A</p>
      </div>
    </div>
  );
}
