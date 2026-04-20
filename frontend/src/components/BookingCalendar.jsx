import React, { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isToday, startOfToday } from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BookingCalendar({ workerId, onDateSelect, selectedDate }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [availabilitySummary, setAvailabilitySummary] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMonthAvailability();
  }, [currentMonth, workerId]);

  const fetchMonthAvailability = async () => {
    if (!workerId) return;
    setLoading(true);
    try {
      const monthStr = format(currentMonth, 'yyyy-MM');
      const response = await fetch(`http://localhost:5000/api/availability/${workerId}/month?month=${monthStr}`);
      const data = await response.json();
      if (data.success) {
        setAvailabilitySummary(data.data);
      }
    } catch (error) {
      console.error("Error fetching month availability:", error);
    } finally {
      setLoading(false);
    }
  };

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const getDayStatus = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayData = availabilitySummary.find(d => d.date === dateStr);
    if (!dayData) return 'none';
    
    const availableSlots = dayData.slots.filter(s => !s.isBooked);
    if (availableSlots.length > 0) return 'available';
    return 'booked';
  };

  return (
    <div className="bg-background border border-border rounded-[2rem] p-6 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8 px-2">
        <div>
          <h3 className="text-xl font-black tracking-tight flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-primary" />
            {format(currentMonth, 'MMMM yyyy')}
          </h3>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mt-1">Select Engagement Date</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={prevMonth} className="rounded-xl hover:bg-muted">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={nextMonth} className="rounded-xl hover:bg-muted">
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
          <div key={day} className="text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground py-2">{day}</div>
        ))}
        
        {Array.from({ length: startOfMonth(currentMonth).getDay() }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {days.map(day => {
          const status = getDayStatus(day);
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const disabled = day < startOfToday();
          
          return (
            <button
              key={day.toString()}
              disabled={disabled}
              onClick={() => onDateSelect(day)}
              className={`
                relative h-12 rounded-xl flex flex-col items-center justify-center transition-all group
                ${disabled ? 'opacity-20 cursor-not-allowed' : 'hover:bg-muted active:scale-95'}
                ${isSelected ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20 ring-2 ring-primary ring-offset-2' : ''}
              `}
            >
              <span className={`text-sm font-bold ${isToday(day) && !isSelected ? 'text-primary' : ''}`}>
                {format(day, 'd')}
              </span>
              
              {!disabled && status !== 'none' && (
                <div className={`absolute bottom-1.5 w-1 h-1 rounded-full ${status === 'available' ? 'bg-success' : 'bg-destructive'}`} />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-6 py-4 border-t border-dashed border-border">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-success shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
          <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
          <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Engaged</span>
        </div>
      </div>
    </div>
  );
}
