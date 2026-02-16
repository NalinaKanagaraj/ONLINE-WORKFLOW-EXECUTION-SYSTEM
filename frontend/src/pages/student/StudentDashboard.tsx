import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { CourseCard } from '@/components/dashboard/CourseCard';
import { ChartCard, ProgressAreaChart, CompletionDonutChart } from '@/components/dashboard/Charts';
import { useAuth } from '@/contexts/AuthContext';
import { useCourses } from '@/contexts/CourseContext';
import { BookOpen, Trophy, Clock, Target, Bell, Sparkles, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const weeklyProgressData = [
  { name: 'Mon', value: 2 },
  { name: 'Tue', value: 3 },
  { name: 'Wed', value: 1 },
  { name: 'Thu', value: 4 },
  { name: 'Fri', value: 2 },
  { name: 'Sat', value: 5 },
  { name: 'Sun', value: 3 },
];

const notifications = [
  { id: 1, message: 'New course "Python Basics" has been assigned to you', time: '2 hours ago', type: 'course' },
  { id: 2, message: 'Reminder: "React Fundamentals" due in 5 days', time: '5 hours ago', type: 'reminder' },
  { id: 3, message: 'Your completion request for "Node.js Backend" was approved!', time: '1 day ago', type: 'success' },
];

export default function StudentDashboard() {
  const { user } = useAuth();
  const { courses } = useCourses();
  const navigate = useNavigate();

  const completedCount = courses.filter(c => c.progress === 100).length;
  const inProgressCount = courses.filter(c => c.progress > 0 && c.progress < 100).length;
  const notStartedCount = courses.filter(c => c.progress === 0).length;

  const courseStatusData = [
    { name: 'Completed', value: completedCount },
    { name: 'In Progress', value: inProgressCount },
    { name: 'Not Started', value: notStartedCount },
  ];

  const totalModules = courses.reduce((acc, c) => acc + c.totalModules, 0);
  const completedModules = courses.reduce((acc, c) => acc + c.completedModules, 0);
  const overallProgress = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  // Get in-progress courses
  const inProgressCourses = courses.filter(c => c.progress > 0 && c.progress < 100);

  const handleContinueCourse = (courseId: number) => {
    navigate(`/student/courses/${courseId}`);
  };

  const handleViewInProgress = () => {
    navigate('/student/courses');
  };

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
              Welcome back, <span className="text-gradient-animate">{user?.name}</span>!
            </h1>
            <p className="text-muted-foreground">Keep up the great work! You're making excellent progress.</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="animate-slide-up" style={{ animationDelay: '0s' }}>
          <StatCard
            title="Enrolled Courses"
            value={courses.length}
            icon={<BookOpen className="w-6 h-6 text-primary-foreground" />}
            gradient="from-primary to-secondary"
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <StatCard
            title="Completed"
            value={completedCount}
            icon={<Trophy className="w-6 h-6 text-primary-foreground" />}
            gradient="from-success to-accent"
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <StatCard
            title="Hours This Week"
            value="12.5"
            icon={<Clock className="w-6 h-6 text-primary-foreground" />}
            trend={{ value: 15, isPositive: true }}
            gradient="from-secondary to-accent"
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <StatCard
            title="Overall Progress"
            value={`${overallProgress}%`}
            icon={<Target className="w-6 h-6 text-primary-foreground" />}
            trend={{ value: 8, isPositive: true }}
            gradient="from-accent to-primary"
          />
        </div>
      </div>

      {/* Charts & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <ChartCard title="Weekly Learning" subtitle="Modules completed this week" className="lg:col-span-2 animate-slide-up">
          <ProgressAreaChart data={weeklyProgressData} height={200} />
        </ChartCard>

        <div className="glass-card p-6 animate-slide-in-right">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-primary animate-pulse" />
            <h3 className="font-semibold text-foreground">Notifications</h3>
          </div>
          <div className="space-y-3">
            {notifications.map((notif, index) => (
              <div 
                key={notif.id} 
                className="p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-300 cursor-pointer card-hover"
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <p className="text-sm text-foreground mb-1">{notif.message}</p>
                <p className="text-xs text-muted-foreground">{notif.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* In Progress Courses Section */}
      {inProgressCourses.length > 0 && (
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              <h2 className="text-xl font-semibold text-foreground">Continue Learning</h2>
            </div>
            <Button variant="outline" onClick={handleViewInProgress} className="hover:bg-primary/10">
              View All In Progress
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inProgressCourses.slice(0, 3).map((course, index) => (
              <div key={course.id} className="animate-slide-up" style={{ animationDelay: `${0.1 * index}s` }}>
                <CourseCard
                  title={course.title}
                  description={course.description}
                  progress={course.progress}
                  totalModules={course.totalModules}
                  completedModules={course.completedModules}
                  dueDate={course.dueDate}
                  instructor={course.instructor}
                  onContinue={() => handleContinueCourse(course.id)}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* My Courses */}
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">My Courses</h2>
            <p className="text-sm text-muted-foreground">All your enrolled courses</p>
          </div>
          <div className="flex gap-4">
            {courseStatusData.map((status, index) => (
              <div key={status.name} className="flex items-center gap-2 text-sm">
                <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-success' : index === 1 ? 'bg-primary' : 'bg-muted'}`} />
                <span className="text-muted-foreground">{status.name}: {status.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.slice(0, 4).map((course, index) => (
            <div key={course.id} className="animate-slide-up" style={{ animationDelay: `${0.05 * index}s` }}>
              <CourseCard
                title={course.title}
                description={course.description}
                progress={course.progress}
                totalModules={course.totalModules}
                completedModules={course.completedModules}
                dueDate={course.dueDate}
                instructor={course.instructor}
                onContinue={() => handleContinueCourse(course.id)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Course Status Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Course Status" subtitle="Your enrollment breakdown" className="animate-slide-up">
          <div className="flex items-center justify-center">
            <CompletionDonutChart data={courseStatusData} height={250} />
          </div>
        </ChartCard>
        
        {/* Quick Stats */}
        <div className="glass-card p-6 animate-slide-in-right">
          <h3 className="font-semibold text-foreground mb-4">Learning Summary</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-primary/10 card-hover">
              <div>
                <p className="text-sm text-muted-foreground">Total Modules</p>
                <p className="text-2xl font-bold text-foreground">{totalModules}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-success/10 card-hover">
              <div>
                <p className="text-sm text-muted-foreground">Modules Completed</p>
                <p className="text-2xl font-bold text-foreground">{completedModules}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-success" />
              </div>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-accent/10 card-hover">
              <div>
                <p className="text-sm text-muted-foreground">Average Score</p>
                <p className="text-2xl font-bold text-foreground">85%</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <Target className="w-6 h-6 text-accent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
