import DashboardLayout from '@/components/layouts/DashboardLayout';
import { ChartCard, ProgressAreaChart, PerformanceBarChart, CompletionDonutChart } from '@/components/dashboard/Charts';
import { Card } from '@/components/ui/card';
import { Users, GraduationCap, BookOpen, TrendingUp, Trophy } from 'lucide-react';

const enrollmentData = [
  { name: 'Jan', value: 120 },
  { name: 'Feb', value: 145 },
  { name: 'Mar', value: 178 },
  { name: 'Apr', value: 210 },
  { name: 'May', value: 245 },
  { name: 'Jun', value: 289 },
];

const coursePopularity = [
  { name: 'JavaScript', value: 245 },
  { name: 'React', value: 198 },
  { name: 'Python', value: 176 },
  { name: 'Node.js', value: 154 },
  { name: 'Database', value: 132 },
];

const userDistribution = [
  { name: 'Students', value: 1248 },
  { name: 'Teachers', value: 24 },
  { name: 'Admins', value: 3 },
];

const completionRates = [
  { name: 'Completed', value: 68 },
  { name: 'In Progress', value: 22 },
  { name: 'Not Started', value: 10 },
];

export default function AdminAnalytics() {
  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Institution Analytics</h1>
        <p className="text-muted-foreground">Overview of your institution's performance and growth</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">1,248</p>
              <p className="text-sm text-muted-foreground">Students</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">24</p>
              <p className="text-sm text-muted-foreground">Teachers</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">56</p>
              <p className="text-sm text-muted-foreground">Courses</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">78%</p>
              <p className="text-sm text-muted-foreground">Completion</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-warning/20 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">342</p>
              <p className="text-sm text-muted-foreground">Certificates</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ChartCard title="Student Enrollment" subtitle="Monthly enrollment growth">
          <ProgressAreaChart data={enrollmentData} height={300} />
        </ChartCard>
        <ChartCard title="Course Popularity" subtitle="Students enrolled per course">
          <PerformanceBarChart data={coursePopularity} height={300} />
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard title="User Distribution" subtitle="Platform users breakdown">
          <CompletionDonutChart data={userDistribution} height={200} />
          <div className="flex flex-wrap gap-4 mt-4 justify-center">
            {userDistribution.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-primary' : index === 1 ? 'bg-secondary' : 'bg-accent'}`} />
                <span className="text-muted-foreground">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Completion Rates" subtitle="Overall course completion">
          <CompletionDonutChart data={completionRates} height={200} />
          <div className="flex flex-wrap gap-4 mt-4 justify-center">
            {completionRates.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-success' : index === 1 ? 'bg-primary' : 'bg-muted'}`} />
                <span className="text-muted-foreground">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>

        <Card className="glass-card p-6">
          <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: 'New student enrolled', user: 'Alice Johnson', time: '2 mins ago' },
              { action: 'Course completed', user: 'Bob Smith', time: '15 mins ago' },
              { action: 'New teacher joined', user: 'Dr. Chen', time: '1 hour ago' },
              { action: 'Quiz submitted', user: 'Carol Davis', time: '2 hours ago' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <div className="flex-1">
                  <p className="text-sm text-foreground">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.user} • {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
