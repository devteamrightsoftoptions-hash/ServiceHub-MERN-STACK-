import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Settings,
  TrendingUp,
  FolderTree,
  Box,
  Layers,
  ChevronRight,
  Info
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const API_BASE = "http://localhost:5000/api/categories";

const AdminCategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [stats, setStats] = useState({ totalCategories: 0, activeCategories: 0, inactiveCategories: 0 });
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: '🔧'
  });

  const token = localStorage.getItem('token');

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    try {
      const response = await fetch(API_BASE, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setCategories(data.data);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  }, [token]);

  // Fetch stats
  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/stats`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  }, [token]);

  useEffect(() => {
    fetchCategories();
    fetchStats();
    setLoading(false);
  }, [fetchCategories, fetchStats]);

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(API_BASE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success) {
        toast({ title: 'Success', description: 'Taxonomy entry created successfully' });
        setShowCreateForm(false);
        setFormData({ name: '', description: '', icon: '🔧' });
        fetchCategories();
        fetchStats();
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to create category', variant: 'destructive' });
    }
  };

  const handleUpdateCategory = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE}/${editingCategory._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success) {
        toast({ title: 'Success', description: 'Category definition updated' });
        setEditingCategory(null);
        setFormData({ name: '', description: '', icon: '🔧' });
        fetchCategories();
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to update category', variant: 'destructive' });
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!confirm('Permanently remove this category mapping?')) return;
    try {
      const response = await fetch(`${API_BASE}/${categoryId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        toast({ title: 'Success', description: 'Category removed' });
        fetchCategories();
        fetchStats();
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Removal failed', variant: 'destructive' });
    }
  };

  const handleToggleStatus = async (category) => {
    try {
      const response = await fetch(`${API_BASE}/${category._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ isActive: !category.isActive })
      });
      const data = await response.json();
      if (data.success) {
        fetchCategories();
        fetchStats();
      }
    } catch (error) {
      console.error('Toggle error:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-1 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-heading font-black text-foreground tracking-tight">Taxonomy Engine</h1>
          <p className="text-muted-foreground mt-1 text-lg">Define and organize the structural categories of your service marketplace.</p>
        </div>
        <Button
          onClick={() => setShowCreateForm(true)}
          size="lg"
          className="h-12 px-6 rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
        >
          <Plus className="h-5 w-5 mr-2" />
          Initialize Category
        </Button>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Definitions', value: stats.totalCategories, icon: FolderTree, color: 'text-primary', bg: 'bg-primary/10' },
          { label: 'Live Mappings', value: stats.activeCategories, icon: Layers, color: 'text-success', bg: 'bg-success/10' },
          { label: 'Inactive Nodes', value: stats.inactiveCategories, icon: Box, color: 'text-destructive', bg: 'bg-destructive/10' }
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-xl bg-card/50 backdrop-blur-sm overflow-hidden group">
            <CardContent className="p-8 relative">
              <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} w-fit mb-4 group-hover:scale-110 transition-transform duration-500`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-heading font-black tracking-tighter">{stat.value}</h3>
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest leading-none mt-2">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-none shadow-2xl bg-card overflow-hidden">
        <CardHeader className="bg-muted/30 border-b border-border/50 p-6">
          <div className="flex items-center gap-2">
            <Box className="w-5 h-5 text-primary" />
            <CardTitle className="text-2xl font-black font-heading">Structural Directory</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border/50">
            {categories.map((category) => (
              <div key={category._id} className="bg-card p-8 group hover:bg-muted/10 transition-all relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-start justify-between mb-6">
                  <div className="text-4xl bg-muted/50 w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-10 w-10 border border-transparent hover:border-primary/20 hover:bg-primary/5 hover:text-primary transition-all rounded-xl" onClick={() => {
                      setEditingCategory(category);
                      setFormData({ name: category.name, description: category.description, icon: category.icon });
                    }}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-10 w-10 border border-transparent hover:border-destructive/20 hover:bg-destructive/5 hover:text-destructive transition-all rounded-xl" onClick={() => handleDeleteCategory(category._id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-heading font-black text-foreground group-hover:text-primary transition-colors">{category.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1 font-medium">{category.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <Badge className={`px-3 py-1 font-bold border-none transition-all ${category.isActive ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
                      {category.isActive ? 'Operational' : 'Disabled'}
                    </Badge>
                    <Button variant="ghost" size="sm" className="h-8 gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary" onClick={() => handleToggleStatus(category)}>
                      {category.isActive ? 'Deactivate' : 'Enable Node'}
                      <ChevronRight className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {categories.length === 0 && (
              <div className="col-span-full py-32 flex flex-col items-center justify-center bg-card text-center gap-4">
                <div className="p-6 bg-muted rounded-full">
                  <FolderTree className="w-12 h-12 text-muted-foreground/30" />
                </div>
                <div>
                  <h3 className="text-2xl font-black font-heading">No classifications found</h3>
                  <p className="text-muted-foreground font-medium italic">Initialize your first category to start organizing services.</p>
                </div>
                <Button onClick={() => setShowCreateForm(true)} className="mt-4 px-8 rounded-xl bg-primary shadow-xl shadow-primary/20">
                  <Plus className="mr-2 h-4 w-4" /> Load Template
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Modern Dialog Implementation */}
      {(showCreateForm || editingCategory) && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in zoom-in-95 duration-300">
          <Card className="w-full max-w-lg border-none shadow-2xl overflow-hidden bg-card">
            <CardHeader className="bg-primary text-white p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent pointer-events-none" />
              <div className="relative z-10 flex items-center gap-4">
                <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                  <FolderTree className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-black font-heading tracking-tight">{editingCategory ? 'Modify Definition' : 'New Classification'}</CardTitle>
                  <CardDescription className="text-white/60 font-medium">Define structural parameters for the platform taxonomy.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={editingCategory ? handleUpdateCategory : handleCreateCategory} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">Entry Identifier</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Tactical Maintenance"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-12 bg-muted/30 border-none rounded-xl focus-visible:ring-primary focus-visible:ring-offset-0 text-lg font-bold"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">Functional Description</Label>
                  <textarea
                    id="description"
                    placeholder="Provide a comprehensive operational scope..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full p-4 bg-muted/30 border-none rounded-xl min-h-[120px] focus:ring-2 focus:ring-primary outline-none transition-all font-medium text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="icon" className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">Visual Token (Emoji)</Label>
                  <Input
                    id="icon"
                    placeholder="🔧"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    className="h-12 bg-muted/30 border-none rounded-xl focus-visible:ring-primary focus-visible:ring-offset-0 text-2xl w-24 text-center"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-12 px-6 font-bold text-muted-foreground hover:bg-muted rounded-xl"
                    onClick={() => {
                      setShowCreateForm(false);
                      setEditingCategory(null);
                      setFormData({ name: '', description: '', icon: '🔧' });
                    }}
                  >
                    Discard Changes
                  </Button>
                  <Button type="submit" className="h-12 px-10 font-black rounded-xl bg-primary shadow-lg shadow-primary/20">
                    {editingCategory ? 'Update Ledger' : 'Authorize Entry'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AdminCategoriesPage;
