import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { WrenchIcon, ZapIcon, DropletIcon, PaintbrushIcon, HammerIcon, ScissorsIcon } from 'lucide-react';
import { useEffect } from 'react';
import UserLayout from '@/layouts/UserLayout';

const categories = [
  { id: 'plumber', name: 'Plumber', icon: DropletIcon, description: 'Pipe repairs, installations' },
  { id: 'electrician', name: 'Electrician', icon: ZapIcon, description: 'Wiring, fixtures, repairs' },
  { id: 'carpenter', name: 'Carpenter', icon: HammerIcon, description: 'Furniture, woodwork' },
  { id: 'painter', name: 'Painter', icon: PaintbrushIcon, description: 'Interior & exterior painting' },
  { id: 'mechanic', name: 'Mechanic', icon: WrenchIcon, description: 'Vehicle repairs & maintenance' },
  { id: 'barber', name: 'Barber', icon: ScissorsIcon, description: 'Haircuts & grooming' },
];

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
   <>

    <div className="space-y-8">
         
      {/* Hero Section */}
      <section className="relative rounded-lg overflow-hidden">
        <img
          src="https://c.animaapp.com/mi6zk8mc12uORt/img/ai_1.png"
          alt="abstract dashboard background"
          className="w-full h-64 object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-1 opacity-90 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
              Find the Perfect Service
            </h1>
            <p className="text-lg text-primary-foreground/90 mb-6">
              Connect with skilled professionals in your area
            </p>
            <Button
              className="bg-tertiary text-tertiary-foreground hover:bg-tertiary/90"
              onClick={() => navigate('/user/search')}
            >
              Browse Services
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section>
        <h2 className="text-2xl font-heading font-bold text-foreground mb-6">
          Popular Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Card
              key={category.id}
              className="bg-background text-foreground cursor-pointer transition-transform hover:scale-105 hover:border-primary border-2"
              onClick={() => navigate('/user/search', { state: { category: category.id } })}
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-4">
                  <category.icon className="w-6 h-6 text-secondary-foreground" strokeWidth={1.5} />
                </div>
                <CardTitle className="text-foreground">{category.name}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {category.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  className="w-full bg-transparent text-primary border-primary hover:bg-primary hover:text-primary-foreground"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('/user/search', { state: { category: category.id } });
                  }}
                >
                  View Workers
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid md:grid-cols-2 gap-6">
        <Card className="bg-background text-foreground">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Bookings</CardTitle>
            <CardDescription className="text-muted-foreground">
              View your booking history
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
              onClick={() => navigate('/user/history')}
            >
              View History
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-background text-foreground">
          <CardHeader>
            <CardTitle className="text-foreground">Payment Methods</CardTitle>
            <CardDescription className="text-muted-foreground">
              Manage your payment options
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
              onClick={() => navigate('/user/payments')}
            >
              Manage Payments
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
   
    </>
  );
}
