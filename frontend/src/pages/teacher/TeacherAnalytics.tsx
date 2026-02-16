import DashboardLayout from '@/components/layouts/DashboardLayout';
import { ChartCard, ProgressAreaChart, PerformanceBarChart, CompletionDonutChart } from '@/components/dashboard/Charts';
import { Card } from '@/components/ui/card';
import { TrendingUp, Users, BookOpen, Trophy } from 'lucide-react';

const engagementData = [
  { name: 'Mon', value: 145 },
  { name: 'Tue', value: 178 },
  { name: 'Wed', value: 162 },
  { name: 'Thu', value: 189 },
  { name: 'Fri', value: 201 },
  { name: 'Sat', value: 156 },
  { name: 'Sun', value: 134 },
];

const coursePerformance = [
  { name: 'JavaScript', value: 85 },
  { name: 'React', value: 78 },
  { name: 'Node.js', value: 82 },
  { name: 'Database', value: 75 },
];

const completionRates = [
  { name: 'Completed', value: 65 },
  { name: 'In Progress', value: 25 },
  { name: 'Not Started', value: 10 },
];

export default function TeacherAnalytics() {
  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Analytics</h1>
        <p className="text-muted-foreground">Track student engagement and course performance</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">156</p>
              <p className="text-sm text-muted-foreground">Active Students</p>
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
              <p className="text-sm text-muted-foreground">Avg. Completion</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">24</p>
              <p className="text-sm text-muted-foreground">Published Modules</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">82%</p>
              <p className="text-sm text-muted-foreground">Avg. Score</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ChartCard title="Student Engagement" subtitle="Active students per day this week">
          <ProgressAreaChart data={engagementData} height={300} />
        </ChartCard>
        <ChartCard title="Course Performance" subtitle="Average scores by course">
          <PerformanceBarChart data={coursePerformance} height={300} />
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Completion Rates" subtitle="Student progress distribution">
          <CompletionDonutChart data={completionRates} height={250} />
          <div className="flex flex-wrap gap-4 mt-4 justify-center">
            {completionRates.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-primary' : index === 1 ? 'bg-secondary' : 'bg-accent'}`} />
                <span className="text-muted-foreground">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>

        <Card className="glass-card p-6">
          <h3 className="font-semibold text-foreground mb-4">Top Performing Students</h3>
          <div className="space-y-4">
            {[
              { name: 'Carol Davis', score: 95, courses: 6 },
              { name: 'Bob Smith', score: 92, courses: 4 },
              { name: 'Alice Johnson', score: 88, courses: 5 },
              { name: 'Frank Miller', score: 85, courses: 4 },
            ].map((student, index) => (
              <div key={student.name} className="flex items-center gap-4 p-3 rounded-xl bg-muted/30">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm font-bold text-primary-foreground">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{student.name}</p>
                  <p className="text-sm text-muted-foreground">{student.courses} courses</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-success">{student.score}%</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
