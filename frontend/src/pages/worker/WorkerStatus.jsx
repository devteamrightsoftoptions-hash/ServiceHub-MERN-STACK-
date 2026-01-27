import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useWorkerStore } from '@/stores/workerStore';
import { useToast } from '@/hooks/use-toast';
import { DollarSignIcon, BriefcaseIcon, StarIcon, TrendingUpIcon } from 'lucide-react';

export default function WorkerStatus() {
  const { toast } = useToast();
  const { isAvailable, earnings, jobRequests, toggleAvailability } = useWorkerStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleToggleAvailability = () => {
    toggleAvailability();
    toast({
      title: isAvailable ? 'Status: Unavailable' : 'Status: Available',
      description: isAvailable
        ? 'You will not receive new job requests'
        : 'You are now available for new jobs',
    });
  };

  const completedJobs = jobRequests.filter((job) => job.status === 'accepted').length;
  const pendingJobs = jobRequests.filter((job) => job.status === 'pending').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Overview of your activity and earnings
        </p>
      </div>

      {/* Availability Toggle */}
      <Card className="bg-background text-foreground">
        <CardContent className="py-6">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="availability" className="text-lg font-medium text-foreground">
                Availability Status
              </Label>
              <p className="text-sm text-muted-foreground mt-1">
                {isAvailable
                  ? 'You are currently accepting new jobs'
                  : 'You are not accepting new jobs'}
              </p>
            </div>
            <Switch
              id="availability"
              checked={isAvailable}
              onCheckedChange={handleToggleAvailability}
            />
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-background text-foreground">
          <CardHeader className="pb-3">
            <CardDescription className="text-muted-foreground">Total Earnings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <DollarSignIcon className="w-5 h-5 text-success" strokeWidth={1.5} />
              <p className="text-3xl font-heading font-bold text-foreground">
                ${earnings}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-background text-foreground">
          <CardHeader className="pb-3">
            <CardDescription className="text-muted-foreground">Completed Jobs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <BriefcaseIcon className="w-5 h-5 text-primary" strokeWidth={1.5} />
              <p className="text-3xl font-heading font-bold text-foreground">
                {completedJobs}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-background text-foreground">
          <CardHeader className="pb-3">
            <CardDescription className="text-muted-foreground">Pending Requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUpIcon className="w-5 h-5 text-warning" strokeWidth={1.5} />
              <p className="text-3xl font-heading font-bold text-foreground">
                {pendingJobs}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-background text-foreground">
          <CardHeader className="pb-3">
            <CardDescription className="text-muted-foreground">Average Rating</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <StarIcon className="w-5 h-5 text-warning fill-warning" strokeWidth={1.5} />
              <p className="text-3xl font-heading font-bold text-foreground">
                4.8
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-background text-foreground">
        <CardHeader>
          <CardTitle className="text-foreground">Recent Activity</CardTitle>
          <CardDescription className="text-muted-foreground">
            Your latest job updates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {jobRequests.slice(0, 3).map((job) => (
              <div
                key={job.id}
                className="flex items-center justify-between py-3 border-b border-border last:border-0"
              >
                <div>
                  <p className="font-medium text-foreground">{job.customerName}</p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {job.category} - {job.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">${job.price}</p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {job.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
