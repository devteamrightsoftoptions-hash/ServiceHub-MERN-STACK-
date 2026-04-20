import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useWorkerStore } from '@/stores/workerStore';
import { CalendarIcon, ClockIcon, BanknoteIcon, CheckCircleIcon } from 'lucide-react';

export default function WorkerHistory() {
    const { history, fetchJobs, completedJobsCount, earnings } = useWorkerStore();

    useEffect(() => {
        window.scrollTo(0, 0);
        fetchJobs(); 
    }, [fetchJobs]);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
                    Work History & Earnings
                </h1>
                <p className="text-muted-foreground">
                    Track your completed jobs and income
                </p>
            </div>

       
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-background text-foreground">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Income</CardTitle>
                        <BanknoteIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">rs {earnings}</div>
                        <p className="text-xs text-muted-foreground">
                            Lifetime earnings
                        </p>
                    </CardContent>
                </Card>
                <Card className="bg-background text-foreground">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Completed Jobs</CardTitle>
                        <CheckCircleIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{completedJobsCount}</div>
                        <p className="text-xs text-muted-foreground">
                            Total jobs finished
                        </p>
                    </CardContent>
                </Card>
            </div>

            
            <h2 className="text-xl font-heading font-bold text-foreground mt-8">
                Completed Jobs
            </h2>

            {history.length === 0 ? (
                <Card className="bg-background text-foreground">
                    <CardContent className="py-12 text-center">
                        <p className="text-muted-foreground">No completed jobs yet</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {history.map((job) => (
                        <Card key={job.id} className="bg-background text-foreground">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <CardTitle className="text-foreground">{job.customerName}</CardTitle>
                                        <CardDescription className="text-muted-foreground capitalize">
                                            {job.category}
                                        </CardDescription>
                                    </div>
                                    <Badge className="bg-primary text-primary-foreground">
                                        Completed
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-foreground">
                                    <div className="flex items-center gap-2">
                                        <CalendarIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                                        <span>{job.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <ClockIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                                        <span>{job.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <BanknoteIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                                        <span>rs {job.price}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
