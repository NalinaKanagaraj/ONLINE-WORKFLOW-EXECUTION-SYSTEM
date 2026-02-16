import DashboardLayout from '@/components/layouts/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { CourseCard } from '@/components/dashboard/CourseCard';
import { RequestCard } from '@/components/dashboard/RequestCard';
import { ChartCard, ProgressAreaChart, PerformanceBarChart, CompletionDonutChart } from '@/components/dashboard/Charts';
import { useAuth } from '@/contexts/AuthContext';
import { useCourses } from '@/contexts/CourseContext';
import { Users, GraduationCap, BookOpen, ClipboardCheck, TrendingUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const weeklyData = [
  { name: 'Mon', value: 65 },
  { name: 'Tue', value: 78 },
  { name: 'Wed', value: 82 },
  { name: 'Thu', value: 71 },
  { name: 'Fri', value: 89 },
  { name: 'Sat', value: 94 },
  { name: 'Sun', value: 88 },
];

const courseCompletionData = [
  { name: 'Completed', value: 68 },
  { name: 'In Progress', value: 22 },
  { name: 'Not Started', value: 10 },
];

const performanceData = [
  { name: 'Week 1', value: 72 },
  { name: 'Week 2', value: 78 },
  { name: 'Week 3', value: 85 },
  { name: 'Week 4', value: 82 },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const { requests, approveRequest, rejectRequest, courses } = useCourses();
  const { toast } = useToast();

  // Get institution name from user's name or use default
  const institutionName = user?.name?.includes(' ') 
    ? user.name.split(' ')[0] + "'s Institution"
    : (user?.name || 'Admin') + "'s Institution";

  const handleApprove = (id: number, title: string) => {
    approveRequest(id);
    toast({
      title: "Request Approved ✓",
      description: `"${title}" has been approved successfully.`,
    });
  };

  const handleReject = (id: number, title: string) => {
    rejectRequest(id);
    toast({
      title: "Request Rejected",
      description: `"${title}" has been rejected.`,
      variant: "destructive",
    });
  };

  const pendingRequests = requests.filter(r => r.status === 'pending');

  return (
    <DashboardLayout>
      {/* Welcome Section */}
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center glow-primary animate-pulse-glow">
            <GraduationCap className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Welcome, <span className="text-gradient-animate">{user?.name}</span>
            </h1>
            <p className="text-lg text-primary font-medium">{institutionName}</p>
          </div>
        </div>
        <p className="text-muted-foreground mt-2">Here's what's happening in your institution today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="animate-slide-up" style={{ animationDelay: '0s' }}>
          <StatCard
            title="Total Teachers"
            value={24}
            icon={<Users className="w-6 h-6 text-primary-foreground" />}
            trend={{ value: 12, isPositive: true }}
            gradient="from-primary to-secondary"
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <StatCard
            title="Total Students"
            value={1248}
            icon={<GraduationCap className="w-6 h-6 text-primary-foreground" />}
            trend={{ value: 8, isPositive: true }}
            gradient="from-secondary to-accent"
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <StatCard
            title="Active Courses"
            value={courses.length}
            icon={<BookOpen className="w-6 h-6 text-primary-foreground" />}
            trend={{ value: 5, isPositive: true }}
            gradient="from-accent to-primary"
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <StatCard
            title="Pending Requests"
            value={pendingRequests.length}
            icon={<ClipboardCheck className="w-6 h-6 text-primary-foreground" />}
            trend={{ value: 3, isPositive: false }}
            gradient="from-warning to-destructive"
          />
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <ChartCard title="Weekly Activity" subtitle="Student engagement over the week" className="lg:col-span-2 animate-slide-up">
          <ProgressAreaChart data={weeklyData} height={250} />
        </ChartCard>
        <ChartCard title="Course Completion" subtitle="Overall progress distribution" className="animate-slide-in-right">
          <CompletionDonutChart data={courseCompletionData} height={250} />
          <div className="flex flex-wrap gap-4 mt-4 justify-center">
            {courseCompletionData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-primary' : index === 1 ? 'bg-secondary' : 'bg-accent'}`} />
                <span className="text-muted-foreground">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Performance & Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Performance Trends" subtitle="Average scores by week" className="animate-slide-up">
          <PerformanceBarChart data={performanceData} height={250} />
        </ChartCard>

        <div className="glass-card p-6 animate-slide-in-right">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-foreground">Recent Requests</h3>
              <p className="text-sm text-muted-foreground">Pending approvals and activities</p>
            </div>
            <span className="px-3 py-1 bg-warning/20 text-warning text-sm rounded-full animate-pulse">
              {pendingRequests.length} pending
            </span>
          </div>
          <div className="space-y-3">
            {requests.slice(0, 4).map((request, index) => (
              <div key={request.id} className="animate-slide-up" style={{ animationDelay: `${0.1 * index}s` }}>
                <RequestCard
                  title={request.title}
                  description={request.description}
                  status={request.status}
                  date={request.date}
                  user={request.user}
                  onApprove={() => handleApprove(request.id, request.title)}
                  onReject={() => handleReject(request.id, request.title)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
