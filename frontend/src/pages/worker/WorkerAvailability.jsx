import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { CalendarIcon, ClockIcon, CheckCircle2, AlertCircle, Save } from 'lucide-react';
import { format, addDays, startOfToday, isSameDay } from 'date-fns';

const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', 
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
];

export default function WorkerAvailability() {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState(startOfToday());
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Generate next 14 days for selection
  const dates = Array.from({ length: 14 }, (_, i) => addDays(startOfToday(), i));

  useEffect(() => {
    fetchAvailability();
  }, [selectedDate]);

  const fetchAvailability = async () => {
    setLoading(true);
    try {
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      // In a real app, we fetch from /api/availability/:workerId
      // For now we simulate or fetch if workerId is known
      const response = await fetch(`http://localhost:5000/api/availability/my-slots?date=${dateStr}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      
      if (data.success && data.data?.slots) {
        setAvailableSlots(data.data.slots.map(s => s.time));
      } else {
        setAvailableSlots([]);
      }
    } catch (error) {
      console.error('Error fetching availability:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSlot = (time) => {
    if (availableSlots.includes(time)) {
      setAvailableSlots(availableSlots.filter(t => t !== time));
    } else {
      setAvailableSlots([...availableSlots, time]);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      const slots = availableSlots.map(time => ({ time, isBooked: false }));
      
      const response = await fetch('http://localhost:5000/api/availability/schedule', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ date: dateStr, slots })
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: 'Schedule Synchronized',
          description: `Availability for ${format(selectedDate, 'PPP')} has been updated.`,
        });
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      toast({
        title: 'Sync Failed',
        description: error.message || 'Could not update schedule.',
        variant: 'destructive',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-heading font-black tracking-tight text-foreground mb-3">
            Service <span className="text-primary italic">Availability</span>
          </h1>
          <p className="text-muted-foreground font-medium">
            Configure your active mission windows for the next 14 days.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white/5 p-2 rounded-2xl border border-border">
          <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-success" />
          </div>
          <div className="pr-4">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Status</p>
            <p className="text-sm font-bold text-foreground">Operational</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Date Selector Sidebar */}
        <Card className="lg:col-span-4 border-none shadow-xl bg-card rounded-[2.5rem] overflow-hidden">
          <CardHeader className="bg-muted/50 p-8 border-b border-border">
            <CardTitle className="text-lg font-black flex items-center gap-3">
              <CalendarIcon className="w-5 h-5 text-primary" />
              Calendar Sync
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              {dates.map((date) => {
                const isSelected = isSameDay(date, selectedDate);
                const isToday = isSameDay(date, startOfToday());
                return (
                  <button
                    key={date.toString()}
                    onClick={() => setSelectedDate(date)}
                    className={`w-full p-4 rounded-2xl flex items-center justify-between transition-all group ${
                      isSelected 
                        ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-[1.02]' 
                        : 'hover:bg-muted text-foreground'
                    }`}
                  >
                    <div className="text-left">
                      <p className={`text-[10px] font-black uppercase tracking-widest ${isSelected ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                        {format(date, 'EEEE')} {isToday && '(Today)'}
                      </p>
                      <p className="text-sm font-bold">{format(date, 'MMMM do')}</p>
                    </div>
                    {isSelected && <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Slot Grid Manager */}
        <Card className="lg:col-span-8 border-none shadow-xl bg-card rounded-[2.5rem] overflow-hidden">
          <CardHeader className="bg-muted/50 p-8 border-b border-border flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-black flex items-center gap-3">
                <ClockIcon className="w-5 h-5 text-primary" />
                Time Segments
              </CardTitle>
              <CardDescription className="font-medium text-muted-foreground">
                Define your active hours for {format(selectedDate, 'PPP')}
              </CardDescription>
            </div>
            <Badge variant="outline" className="rounded-full px-4 py-1 font-bold">
              {availableSlots.length} Slots Selected
            </Badge>
          </CardHeader>
          <CardContent className="p-10">
            {loading ? (
              <div className="h-[400px] flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <p className="text-sm font-black uppercase tracking-widest text-muted-foreground animate-pulse">Scanning DB...</p>
              </div>
            ) : (
              <div className="space-y-10">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {TIME_SLOTS.map((time) => {
                    const isActive = availableSlots.includes(time);
                    return (
                      <button
                        key={time}
                        onClick={() => toggleSlot(time)}
                        className={`group relative h-20 rounded-2xl border-2 transition-all overflow-hidden ${
                          isActive 
                            ? 'border-primary bg-primary/5 shadow-inner' 
                            : 'border-border bg-background hover:border-primary/50'
                        }`}
                      >
                        <div className={`absolute top-0 left-0 w-1 h-full transition-all ${isActive ? 'bg-primary' : 'bg-transparent'}`} />
                        <div className="flex flex-col items-center justify-center h-full">
                          <span className={`text-lg font-black tracking-tighter ${isActive ? 'text-primary' : 'text-foreground/40'}`}>
                            {time}
                          </span>
                          <span className={`text-[8px] font-black uppercase tracking-widest ${isActive ? 'text-primary/60' : 'text-muted-foreground/30'}`}>
                            {isActive ? 'Available' : 'Inactive'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="bg-blue-500/5 p-6 rounded-3xl border border-blue-500/10 flex items-start gap-4">
                  <AlertCircle className="w-6 h-6 text-blue-500 shrink-0" />
                  <p className="text-sm font-medium text-blue-500/80 leading-relaxed">
                    Selected slots will be immediately available for customer deployment once saved. 
                    Already booked slots cannot be deactivated until the mission is complete or cancelled.
                  </p>
                </div>

                <Button
                  onClick={handleSave}
                  disabled={saving}
                  className="w-full h-16 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-3 active:scale-95"
                >
                  {saving ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Save Availability Protocol
                      <Save className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-primary text-primary-foreground',
    outline: 'border border-border text-foreground',
  };
  return (
    <div className={`${variants[variant]} text-[10px] uppercase font-black px-3 py-1 rounded-full ${className}`}>
      {children}
    </div>
  );
}
