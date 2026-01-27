import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UsersIcon, BriefcaseIcon, DollarSignIcon, TrendingUpIcon } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const bookingsData = [
  { month: 'Jan', bookings: 45 },
  { month: 'Feb', bookings: 52 },
  { month: 'Mar', bookings: 61 },
  { month: 'Apr', bookings: 58 },
  { month: 'May', bookings: 70 },
  { month: 'Jun', bookings: 75 },
];

const revenueData = [
  { month: 'Jan', revenue: 3400 },
  { month: 'Feb', revenue: 3900 },
  { month: 'Mar', revenue: 4600 },
  { month: 'Apr', revenue: 4350 },
  { month: 'May', revenue: 5250 },
  { month: 'Jun', revenue: 5625 },
];

export default function AdminStats() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Dashboard Overview
        </h1>
        <p className="text-muted-foreground">
          Platform statistics and insights
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-background text-foreground">
          <CardHeader className="pb-3">
            <CardDescription className="text-muted-foreground">Total UsersIcon</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <UsersIcon className="w-5 h-5 text-primary" strokeWidth={1.5} />
              <p className="text-3xl font-heading font-bold text-foreground">
                1,234
              </p>
            </div>
            <p className="text-sm text-success mt-2">+12% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-background text-foreground">
          <CardHeader className="pb-3">
            <CardDescription className="text-muted-foreground">Active Workers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <BriefcaseIcon className="w-5 h-5 text-tertiary" strokeWidth={1.5} />
              <p className="text-3xl font-heading font-bold text-foreground">
                456
              </p>
            </div>
            <p className="text-sm text-success mt-2">+8% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-background text-foreground">
          <CardHeader className="pb-3">
            <CardDescription className="text-muted-foreground">Total Bookings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUpIcon className="w-5 h-5 text-success" strokeWidth={1.5} />
              <p className="text-3xl font-heading font-bold text-foreground">
                2,891
              </p>
            </div>
            <p className="text-sm text-success mt-2">+15% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-background text-foreground">
          <CardHeader className="pb-3">
            <CardDescription className="text-muted-foreground">Revenue</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <DollarSignIcon className="w-5 h-5 text-success" strokeWidth={1.5} />
              <p className="text-3xl font-heading font-bold text-foreground">
                $45.2K
              </p>
            </div>
            <p className="text-sm text-success mt-2">+20% from last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-background text-foreground">
          <CardHeader>
            <CardTitle className="text-foreground">Monthly Bookings</CardTitle>
            <CardDescription className="text-muted-foreground">
              Booking trends over the last 6 months
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bookingsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 14%, 89%)" />
                <XAxis dataKey="month" stroke="hsl(200, 10%, 47%)" />
                <YAxis stroke="hsl(200, 10%, 47%)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(0, 0%, 100%)',
                    border: '1px solid hsl(210, 14%, 89%)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="bookings" fill="hsl(188, 72%, 30%)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-background text-foreground">
          <CardHeader>
            <CardTitle className="text-foreground">Revenue Growth</CardTitle>
            <CardDescription className="text-muted-foreground">
              Revenue trends over the last 6 months
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 14%, 89%)" />
                <XAxis dataKey="month" stroke="hsl(200, 10%, 47%)" />
                <YAxis stroke="hsl(200, 10%, 47%)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(0, 0%, 100%)',
                    border: '1px solid hsl(210, 14%, 89%)',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(22, 78%, 54%)"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(22, 78%, 54%)', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
