import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, Search, MoreVertical, User, Mail, Shield, Ban, CheckCircle, Filter } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';

const API_BASE = "http://localhost:5000/api/admin/users";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const { toast } = useToast();

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}?role=${activeFilter}&search=${searchQuery}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (data.success) {
        setUsers(data.data || []);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  }, [activeFilter, searchQuery]);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchUsers();
  }, [fetchUsers]);

  const handleToggleSuspend = async (userId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/${userId}/suspend`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (data.success) {
        toast({ title: "Success", description: data.message });
        fetchUsers();
      }
    } catch (error) {
      toast({ title: "Error", description: "Operation failed", variant: "destructive" });
    }
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'worker':
        return <Badge className="bg-tertiary/10 text-tertiary border-tertiary/20 px-3 py-1 font-bold">Worker</Badge>;
      case 'customer':
        return <Badge className="bg-primary/10 text-primary border-primary/20 px-3 py-1 font-bold">Customer</Badge>;
      case 'admin':
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20 px-3 py-1 font-bold">Admin</Badge>;
      default:
        return <Badge variant="outline" className="px-3 py-1">{role}</Badge>;
    }
  };

  return (
    <div className="space-y-8 p-1">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-heading font-black text-foreground tracking-tight">Identity Hub</h1>
          <p className="text-muted-foreground mt-1 text-lg">Detailed overview and control of all registered platform identities.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="lg" className="h-12 px-6 border-muted-foreground/20 rounded-xl" onClick={fetchUsers}>
            Refresh Directory
          </Button>
        </div>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Identities', value: users.length, icon: Users, color: 'primary', filter: 'all' },
          { label: 'Active Workers', value: users.filter(u => u.role === 'worker').length, icon: Shield, color: 'tertiary', filter: 'worker' },
          { label: 'Customer Base', value: users.filter(u => u.role === 'customer').length, icon: User, color: 'primary', filter: 'customer' }
        ].map((stat, i) => (
          <Card
            key={i}
            onClick={() => setActiveFilter(stat.filter)}
            className={`cursor-pointer group relative overflow-hidden transition-all duration-500 hover:scale-105 border-none shadow-xl ${activeFilter === stat.filter ? `ring-2 ring-${stat.color}` : "bg-card/50"
              }`}
          >
            <CardContent className="p-8">
              <div className="flex items-center gap-6">
                <div className={`p-4 rounded-2xl bg-${stat.color}/10 text-${stat.color} group-hover:bg-${stat.color} group-hover:text-white transition-all duration-300`}>
                  <stat.icon className="w-8 h-8" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-4xl font-heading font-black tracking-tighter">{stat.value}</h3>
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-none shadow-2xl bg-card overflow-hidden">
        <CardHeader className="bg-muted/30 border-b border-border/50 p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-primary" />
              <CardTitle className="text-2xl font-black font-heading">Identity Directory</CardTitle>
            </div>
            <div className="relative w-full md:w-96 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                placeholder="Query by name or email hash..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyUp={(e) => e.key === "Enter" && fetchUsers()}
                className="pl-10 h-11 bg-background/50 border-muted-foreground/20 rounded-xl focus-visible:ring-primary shadow-sm"
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-muted/50 border-b border-border/50">
                  <th className="px-8 py-5 text-sm font-bold text-foreground/70 uppercase tracking-widest">User Profile</th>
                  <th className="px-8 py-5 text-sm font-bold text-foreground/70 uppercase tracking-widest">Auth Status</th>
                  <th className="px-8 py-5 text-sm font-bold text-foreground/70 uppercase tracking-widest">Privileges</th>
                  <th className="px-8 py-5 text-sm font-bold text-foreground/70 uppercase tracking-widest">Enrolled Date</th>
                  <th className="px-8 py-5 text-sm font-bold text-foreground/70 uppercase tracking-widest text-right">Integrity Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {loading ? (
                  Array(5).fill(0).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td colSpan={5} className="px-8 py-10 bg-muted/5"></td>
                    </tr>
                  ))
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center text-muted-foreground italic font-medium">No identities found for the current query.</td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.id} className="hover:bg-muted/10 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-10 w-10 border-2 border-primary/20 shadow-sm transition-transform group-hover:scale-110">
                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`} />
                            <AvatarFallback className="bg-primary/10 text-primary font-bold">
                              {user.username?.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-black text-foreground group-hover:text-primary transition-colors">{user.username}</p>
                            <p className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                              <Mail className="w-3 h-3" /> {user.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <Badge
                          className={`flex w-fit items-center gap-1.5 px-3 py-1 font-bold border-none transition-all ${user.status === 'suspended'
                            ? 'bg-destructive/10 text-destructive'
                            : 'bg-success/10 text-success'
                            }`}
                        >
                          {user.status === 'suspended' ? <Ban className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                          {user.status === 'suspended' ? 'Suspended' : 'Operational'}
                        </Badge>
                      </td>
                      <td className="px-8 py-5">
                        {getRoleBadge(user.role)}
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-sm font-bold text-muted-foreground">
                          {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Historical'}
                        </p>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-primary/10 hover:text-primary transition-all">
                              <MoreVertical className="w-5 h-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-56 p-2 rounded-2xl shadow-2xl border-border animate-in zoom-in-95">
                            <DropdownMenuLabel className="px-3 py-2 text-xs font-bold text-muted-foreground uppercase translate-y-0.5 tracking-widest">Management Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleToggleSuspend(user.id)} className={`rounded-xl px-3 py-2 text-sm font-semibold gap-3 focus:bg-destructive/10 focus:text-destructive cursor-pointer ${user.status === 'suspended' ? 'text-success hover:text-success' : 'text-destructive'}`}>
                              <Ban className="w-4 h-4" />
                              {user.status === 'suspended' ? 'Lift Suspension' : 'Suspend Identity'}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator className="my-1" />
                            <DropdownMenuItem className="rounded-xl px-3 py-2 text-sm font-semibold gap-3 focus:bg-primary/10 focus:text-primary cursor-pointer disabled:opacity-50" disabled>
                              <Mail className="w-4 h-4" />
                              Send System Message
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
