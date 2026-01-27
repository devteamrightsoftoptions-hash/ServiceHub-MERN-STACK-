import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const daysOfWeek = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export default function WorkerAvailability() {
  const { toast } = useToast();
  const [schedule, setSchedule] = useState(
    daysOfWeek.map((day) => ({
      day,
      enabled: day !== 'Sunday',
      startTime: '09:00',
      endTime: '17:00',
    }))
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleToggleDay = (index) => {
    const newSchedule = [...schedule];
    newSchedule[index].enabled = !newSchedule[index].enabled;
    setSchedule(newSchedule);
  };

  const handleTimeChange = (index, field, value) => {
    const newSchedule = [...schedule];
    newSchedule[index][field] = value;
    setSchedule(newSchedule);
  };

  const handleSave = () => {
    toast({
      title: 'Availability updated',
      description: 'Your schedule has been saved successfully',
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Availability Schedule
        </h1>
        <p className="text-muted-foreground">
          Set your working hours for each day
        </p>
      </div>

      <Card className="bg-background text-foreground">
        <CardHeader>
          <CardTitle className="text-foreground">Weekly Schedule</CardTitle>
          <CardDescription className="text-muted-foreground">
            Configure your available hours
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {schedule.map((day, index) => (
            <div
              key={day.day}
              className="flex flex-col md:flex-row md:items-center gap-4 pb-4 border-b border-border last:border-0"
            >
              <div className="flex items-center space-x-3 md:w-40">
                <Checkbox
                  id={`day-${index}`}
                  checked={day.enabled}
                  onCheckedChange={() => handleToggleDay(index)}
                />
                <Label
                  htmlFor={`day-${index}`}
                  className="text-foreground font-medium cursor-pointer"
                >
                  {day.day}
                </Label>
              </div>

              {day.enabled && (
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex items-center gap-2">
                    <Label htmlFor={`start-${index}`} className="text-foreground text-sm">
                      From
                    </Label>
                    <input
                      id={`start-${index}`}
                      type="time"
                      value={day.startTime}
                      onChange={(e) =>
                        handleTimeChange(index, 'startTime', e.target.value)
                      }
                      className="px-3 py-2 rounded-lg border border-border bg-background text-foreground"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Label htmlFor={`end-${index}`} className="text-foreground text-sm">
                      To
                    </Label>
                    <input
                      id={`end-${index}`}
                      type="time"
                      value={day.endTime}
                      onChange={(e) =>
                        handleTimeChange(index, 'endTime', e.target.value)
                      }
                      className="px-3 py-2 rounded-lg border border-border bg-background text-foreground"
                    />
                  </div>
                </div>
              )}

              {!day.enabled && (
                <p className="text-sm text-muted-foreground">Unavailable</p>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      <Button
        onClick={handleSave}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        Save Schedule
      </Button>
    </div>
  );
}

// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Checkbox } from '@/components/ui/checkbox';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// const daysOfWeek = [
//   'Monday',
//   'Tuesday',
//   'Wednesday',
//   'Thursday',
//   'Friday',
//   'Saturday',
//   'Sunday',
// ];

// export default function WorkerAvailability() {
//   const { toast } = useToast();
//   const [schedule, setSchedule] = useState(
//     daysOfWeek.map((day) => ({
//       day,
//       enabled: day !== 'Sunday',
//       startTime: '09:00',
//       endTime: '17:00',
//     }))
//   );

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const handleToggleDay = (index) => {
//     const newSchedule = [...schedule];
//     newSchedule[index].enabled = !newSchedule[index].enabled;
//     setSchedule(newSchedule);
//   };

//   const handleTimeChange = (index, field, value) => {
//     const newSchedule = [...schedule];
//     newSchedule[index][field] = value;
//     setSchedule(newSchedule);
//   };

//   const handleSave = () => {
//     toast({
//       title: 'Availability updated',
//       description: 'Your schedule has been saved successfully',
//     });
//   };

//   return (
//     <div className="max-w-3xl mx-auto space-y-6">
//       <div>
//         <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
//           Availability Schedule
//         </h1>
//         <p className="text-muted-foreground">
//           Set your working hours for each day
//         </p>
//       </div>

//       <Card className="bg-background text-foreground">
//         <CardHeader>
//           <CardTitle className="text-foreground">Weekly Schedule</CardTitle>
//           <CardDescription className="text-muted-foreground">
//             Configure your available hours
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="space-y-6">
//           {schedule.map((day, index) => (
//             <div
//               key={day.day}
//               className="flex flex-col md:flex-row md:items-center gap-4 pb-4 border-b border-border last:border-0"
//             >
//               <div className="flex items-center space-x-3 md:w-40">
//                 <Checkbox
//                   id={`day-${index}`}
//                   checked={day.enabled}
//                   onCheckedChange={() => handleToggleDay(index)}
//                 />
//                 <Label
//                   htmlFor={`day-${index}`}
//                   className="text-foreground font-medium cursor-pointer"
//                 >
//                   {day.day}
//                 </
