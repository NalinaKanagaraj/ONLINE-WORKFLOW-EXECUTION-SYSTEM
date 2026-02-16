import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { CourseCard } from '@/components/dashboard/CourseCard';
import { RequestCard } from '@/components/dashboard/RequestCard';
import { ChartCard, ProgressAreaChart, PerformanceBarChart } from '@/components/dashboard/Charts';
import { useAuth } from '@/contexts/AuthContext';
import { useCourses } from '@/contexts/CourseContext';
import { GraduationCap, BookOpen, ClipboardCheck, TrendingUp, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const studentProgressData = [
  { name: 'Mon', value: 45 },
  { name: 'Tue', value: 58 },
  { name: 'Wed', value: 72 },
  { name: 'Thu', value: 65 },
  { name: 'Fri', value: 80 },
  { name: 'Sat', value: 85 },
  { name: 'Sun', value: 78 },
];

const courseScores = [
  { name: 'JS Basics', value: 85 },
  { name: 'React', value: 78 },
  { name: 'Node.js', value: 72 },
  { name: 'Database', value: 88 },
];

export default function TeacherDashboard() {
  const { user } = useAuth();
  const { courses, requests, approveRequest, rejectRequest, addCourse } = useCourses();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: '', description: '' });

  // Get courses taught by this teacher (simulate by taking first 3)
  const myCourses = courses.slice(0, 3);
  const pendingRequests = requests.filter(r => r.status === 'pending');

  const handleApprove = (id: number, title: string) => {
    approveRequest(id);
    toast({
      title: "Request Approved ✓",
      description: `"${title}" has been approved.`,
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

  const handleCreateCourse = () => {
    addCourse({
      title: newCourse.title,
      description: newCourse.description,
      progress: 0,
      totalModules: 8,
      completedModules: 0,
      instructor: user?.name || 'Teacher',
      modules: [
        { id: 1, title: 'Introduction', status: 'locked', duration: '30 min' },
        { id: 2, title: 'Core Concepts', status: 'locked', duration: '45 min' },
        { id: 3, title: 'Practical Examples', status: 'locked', duration: '50 min' },
        { id: 4, title: 'Advanced Topics', status: 'locked', duration: '55 min' },
        { id: 5, title: 'Best Practices', status: 'locked', duration: '40 min' },
        { id: 6, title: 'Real-world Projects', status: 'locked', duration: '60 min' },
        { id: 7, title: 'Review & Summary', status: 'locked', duration: '35 min' },
        { id: 8, title: 'Final Assessment', status: 'locked', duration: '45 min' },
      ]
    });
    toast({
      title: "Course Created ✓",
      description: `"${newCourse.title}" has been created successfully.`,
    });
    setIsDialogOpen(false);
    setNewCourse({ title: '', description: '' });
  };

  const handleViewCourse = (courseId: number) => {
    navigate('/teacher/courses');
  };

  return (
    <DashboardLayout>
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4 animate-fade-in">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center glow-primary animate-pulse-glow">
            <GraduationCap className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Welcome back, <span className="text-gradient-animate">{user?.name}</span>!
            </h1>
            <p className="text-muted-foreground">Manage your courses and track student progress.</p>
          </div>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary gap-2 glow-primary btn-glow">
              <Plus className="w-4 h-4" />
              Create Course
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-border">
            <DialogHeader>
              <DialogTitle>Create New Course</DialogTitle>
              <DialogDescription>Add a new course to your teaching portfolio</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Course Title</Label>
                <Input
                  placeholder="e.g., Introduction to Python"
                  value={newCourse.title}
                  onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  placeholder="Describe what students will learn..."
                  value={newCourse.description}
                  onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                  rows={4}
                />
              </div>
              <Button onClick={handleCreateCourse} className="w-full gradient-primary">
                Create Course
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="animate-slide-up" style={{ animationDelay: '0s' }}>
          <StatCard
            title="My Students"
            value={156}
            icon={<GraduationCap className="w-6 h-6 text-primary-foreground" />}
            trend={{ value: 8, isPositive: true }}
            gradient="from-secondary to-accent"
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <StatCard
            title="Active Courses"
            value={myCourses.length}
            icon={<BookOpen className="w-6 h-6 text-primary-foreground" />}
            trend={{ value: 2, isPositive: true }}
            gradient="from-accent to-primary"
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <StatCard
            title="Pending Reviews"
            value={pendingRequests.length}
            icon={<ClipboardCheck className="w-6 h-6 text-primary-foreground" />}
            gradient="from-warning to-destructive"
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <StatCard
            title="Avg. Completion"
            value="78%"
            icon={<TrendingUp className="w-6 h-6 text-primary-foreground" />}
            trend={{ value: 5, isPositive: true }}
            gradient="from-primary to-secondary"
          />
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ChartCard title="Student Progress" subtitle="Weekly learning activity" className="animate-slide-up">
          <ProgressAreaChart data={studentProgressData} height={250} />
        </ChartCard>
        <ChartCard title="Course Performance" subtitle="Average scores by course" className="animate-slide-in-right">
          <PerformanceBarChart data={courseScores} height={250} />
        </ChartCard>
      </div>

      {/* Courses & Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Courses */}
        <div className="glass-card p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-foreground">My Courses</h3>
              <p className="text-sm text-muted-foreground">Courses you're teaching</p>
            </div>
          </div>
          <div className="space-y-4">
            {myCourses.map((course, index) => (
              <div key={course.id} className="animate-slide-up" style={{ animationDelay: `${0.1 * index}s` }}>
                <CourseCard
                  title={course.title}
                  description={course.description}
                  progress={course.progress}
                  totalModules={course.totalModules}
                  completedModules={course.completedModules}
                  dueDate={course.dueDate}
                  onContinue={() => handleViewCourse(course.id)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Completion Requests */}
        <div className="glass-card p-6 animate-slide-in-right">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-foreground">Completion Requests</h3>
              <p className="text-sm text-muted-foreground">Student submissions awaiting review</p>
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
