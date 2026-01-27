import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SearchIcon, StarIcon, MapPinIcon } from 'lucide-react';
import { useBookingStore } from '@/stores/bookingStore';

const mockWorkers = [
  {
    id: 'w1',
    name: 'Mike Johnson',
    category: 'plumber',
    rating: 4.8,
    reviews: 127,
    hourlyRate: 75,
    location: 'Downtown',
    skills: ['Pipe Repair', 'Installation', 'Emergency Service'],
    available: true,
  },
  {
    id: 'w2',
    name: 'Sarah Williams',
    category: 'electrician',
    rating: 4.9,
    reviews: 203,
    hourlyRate: 85,
    location: 'Midtown',
    skills: ['Wiring', 'Lighting', 'Panel Upgrades'],
    available: true,
  },
  {
    id: 'w3',
    name: 'David Chen',
    category: 'carpenter',
    rating: 4.7,
    reviews: 89,
    hourlyRate: 70,
    location: 'Uptown',
    skills: ['Furniture', 'Cabinets', 'Custom Work'],
    available: false,
  },
];

export default function UserSearch() {
  const location = useLocation();
  const navigate = useNavigate();
  const setCurrentBooking = useBookingStore((state) => state.setCurrentBooking);

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredWorkers, setFilteredWorkers] = useState(mockWorkers);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (location.state?.category) {
      const filtered = mockWorkers.filter(
        (w) => w.category === location.state.category
      );
      setFilteredWorkers(filtered);
    }
  }, [location.state]);

  const handleSearch = () => {
    const filtered = mockWorkers.filter(
      (worker) =>
        worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        worker.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        worker.skills.some((skill) =>
          skill.toLowerCase().includes(searchQuery.toLowerCase())
        )
    );
    setFilteredWorkers(filtered);
  };

  const handleBookWorker = (worker) => {
    setCurrentBooking({
      workerId: worker.id,
      workerName: worker.name,
      category: worker.category,
      price: worker.hourlyRate,
    });
    navigate('/user/booking');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Find Workers
        </h1>
        <p className="text-muted-foreground">
          Search for skilled professionals in your area
        </p>
      </div>

      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <SearchIcon
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground"
            strokeWidth={1.5}
          />
          <Input
            placeholder="Search by name, category, or skill..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="pl-10 bg-background text-foreground border-border"
          />
        </div>
        <Button
          onClick={handleSearch}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Search
        </Button>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {filteredWorkers.length} worker{filteredWorkers.length !== 1 ? 's' : ''} found
        </p>

        <div className="grid gap-6">
          {filteredWorkers.map((worker) => (
            <Card key={worker.id} className="bg-background text-foreground">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-foreground flex items-center gap-2">
                      {worker.name}
                      {worker.available && (
                        <Badge className="bg-success text-success-foreground">
                          Available
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground capitalize">
                      {worker.category}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-heading font-bold text-foreground">
                      ${worker.hourlyRate}
                    </p>
                    <p className="text-sm text-muted-foreground">per hour</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-foreground">
                  <div className="flex items-center gap-1">
                    <StarIcon
                      className="w-4 h-4 fill-warning text-warning"
                      strokeWidth={1.5}
                    />
                    <span className="font-medium">{worker.rating}</span>
                    <span className="text-muted-foreground">
                      ({worker.reviews} reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPinIcon className="w-4 h-4" strokeWidth={1.5} />
                    <span>{worker.location}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {worker.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="bg-transparent text-foreground border-border"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>

                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={!worker.available}
                  onClick={() => handleBookWorker(worker)}
                >
                  {worker.available ? 'Book Now' : 'Not Available'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}


// import { useState, useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { SearchIcon, StarIcon, MapPinIcon } from 'lucide-react';
// import { useBookingStore } from '@/stores/bookingStore';
// import { useNavigate } from 'react-router-dom';

// interface Worker {
//   id: string;
//   name: string;
//   category: string;
//   rating: number;
//   reviews: number;
//   hourlyRate: number;
//   location: string;
//   skills: string[];
//   available: boolean;
// }

// const mockWorkers: Worker[] = [
//   {
//     id: 'w1',
//     name: 'Mike Johnson',
//     category: 'plumber',
//     rating: 4.8,
//     reviews: 127,
//     hourlyRate: 75,
//     location: 'Downtown',
//     skills: ['Pipe Repair', 'Installation', 'Emergency Service'],
//     available: true,
//   },
//   {
//     id: 'w2',
//     name: 'Sarah Williams',
//     category: 'electrician',
//     rating: 4.9,
//     reviews: 203,
//     hourlyRate: 85,
//     location: 'Midtown',
//     skills: ['Wiring', 'Lighting', 'Panel Upgrades'],
//     available: true,
//   },
//   {
//     id: 'w3',
//     name: 'David Chen',
//     category: 'carpenter',
//     rating: 4.7,
//     reviews: 89,
//     hourlyRate: 70,
//     location: 'Uptown',
//     skills: ['Furniture', 'Cabinets', 'Custom Work'],
//     available: false,
//   },
// ];

// export default function UserSearch() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const setCurrentBooking = useBookingStore((state) => state.setCurrentBooking);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [filteredWorkers, setFilteredWorkers] = useState(mockWorkers);

//   useEffect(() => {
//     window.scrollTo(0, 0);
    
//     // Filter by category if passed from home page
//     if (location.state?.category) {
//       const filtered = mockWorkers.filter(
//         (w) => w.category === location.state.category
//       );
//       setFilteredWorkers(filtered);
//     }
//   }, [location.state]);

//   const handleSearch = () => {
//     const filtered = mockWorkers.filter(
//       (worker) =>
//         worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         worker.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         worker.skills.some((skill) =>
//           skill.toLowerCase().includes(searchQuery.toLowerCase())
//         )
//     );
//     setFilteredWorkers(filtered);
//   };

//   const handleBookWorker = (worker: Worker) => {
//     setCurrentBooking({
//       workerId: worker.id,
//       workerName: worker.name,
//       category: worker.category,
//       price: worker.hourlyRate,
//     });
//     navigate('/user/booking');
//   };

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
//           Find Workers
//         </h1>
//         <p className="text-muted-foreground">
//           SearchIcon for skilled professionals in your area
//         </p>
//       </div>

//       {/* SearchIcon Bar */}
//       <div className="flex gap-2">
//         <div className="relative flex-1">
//           <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
//           <Input
//             placeholder="SearchIcon by name, category, or skill..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
//             className="pl-10 bg-background text-foreground border-border"
//           />
//         </div>
//         <Button
//           onClick={handleSearch}
//           className="bg-primary text-primary-foreground hover:bg-primary/90"
//         >
//           SearchIcon
//         </Button>
//       </div>

//       {/* Results */}
//       <div className="space-y-4">
//         <p className="text-sm text-muted-foreground">
//           {filteredWorkers.length} worker{filteredWorkers.length !== 1 ? 's' : ''} found
//         </p>

//         <div className="grid gap-6">
//           {filteredWorkers.map((worker) => (
//             <Card key={worker.id} className="bg-background text-foreground">
//               <CardHeader>
//                 <div className="flex items-start justify-between">
//                   <div className="flex-1">
//                     <CardTitle className="text-foreground flex items-center gap-2">
//                       {worker.name}
//                       {worker.available && (
//                         <Badge className="bg-success text-success-foreground">
//                           Available
//                         </Badge>
//                       )}
//                     </CardTitle>
//                     <CardDescription className="text-muted-foreground capitalize">
//                       {worker.category}
//                     </CardDescription>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-2xl font-heading font-bold text-foreground">
//                       ${worker.hourlyRate}
//                     </p>
//                     <p className="text-sm text-muted-foreground">per hour</p>
//                   </div>
//                 </div>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="flex items-center gap-4 text-sm text-foreground">
//                   <div className="flex items-center gap-1">
//                     <StarIcon className="w-4 h-4 fill-warning text-warning" strokeWidth={1.5} />
//                     <span className="font-medium">{worker.rating}</span>
//                     <span className="text-muted-foreground">
//                       ({worker.reviews} reviews)
//                     </span>
//                   </div>
//                   <div className="flex items-center gap-1 text-muted-foreground">
//                     <MapPinIcon className="w-4 h-4" strokeWidth={1.5} />
//                     <span>{worker.location}</span>
//                   </div>
//                 </div>

//                 <div className="flex flex-wrap gap-2">
//                   {worker.skills.map((skill) => (
//                     <Badge
//                       key={skill}
//                       variant="outline"
//                       className="bg-transparent text-foreground border-border"
//                     >
//                       {skill}
//                     </Badge>
//                   ))}
//                 </div>

//                 <Button
//                   className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
//                   disabled={!worker.available}
//                   onClick={() => handleBookWorker(worker)}
//                 >
//                   {worker.available ? 'Book Now' : 'Not Available'}
//                 </Button>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

