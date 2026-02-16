import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartCard, ProgressAreaChart } from '@/components/dashboard/Charts';
import { BookOpen, Trophy, Target, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCourses } from '@/contexts/CourseContext';
import { useToast } from '@/hooks/use-toast';
import { ModuleCard } from '@/components/dashboard/ModuleCard';

const progressData = [
  { name: 'Mon', value: 2 },
  { name: 'Tue', value: 3 },
  { name: 'Wed', value: 1 },
  { name: 'Thu', value: 4 },
  { name: 'Fri', value: 2 },
  { name: 'Sat', value: 5 },
  { name: 'Sun', value: 3 },
];

export default function StudentProgress() {
  const navigate = useNavigate();
  const { courses, updateCourseProgress } = useCourses();
  const { toast } = useToast();

  // Get courses with progress
  const activeCourses = courses.filter(c => c.progress > 0 && c.progress < 100);
  const completedCourses = courses.filter(c => c.progress === 100);
  const totalModules = courses.reduce((acc, c) => acc + c.totalModules, 0);
  const completedModules = courses.reduce((acc, c) => acc + c.completedModules, 0);
  const overallProgress = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  const handleContinue = (courseId: number) => {
    navigate(`/student/courses/${courseId}`);
  };

  const handleCompleteModule = (courseId: number, moduleId: number) => {
    updateCourseProgress(courseId, moduleId);
    toast({
      title: "Module Completed! 🎉",
      description: "Great job! Keep up the momentum!",
    });
  };

  const handleStartModule = (courseId: number, title: string) => {
    toast({
      title: `Opening: ${title}`,
      description: "Loading module content...",
    });
    navigate(`/student/courses/${courseId}`);
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold text-foreground mb-2">My Progress</h1>
        <p className="text-muted-foreground">Track your learning journey and module completion</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="glass-card p-4 card-hover animate-slide-up">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{courses.length}</p>
              <p className="text-sm text-muted-foreground">Total Courses</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-4 card-hover animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{completedCourses.length}</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-4 card-hover animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <Target className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{completedModules}/{totalModules}</p>
              <p className="text-sm text-muted-foreground">Modules Done</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-4 card-hover animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{overallProgress}%</p>
              <p className="text-sm text-muted-foreground">Overall Progress</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Weekly Progress Chart */}
      <ChartCard title="Weekly Learning Activity" subtitle="Modules completed per day" className="mb-8 animate-slide-up">
        <ProgressAreaChart data={progressData} height={200} />
      </ChartCard>

      {/* Course Progress */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-foreground">Course Breakdown</h2>
        
        {courses.filter(c => c.progress > 0).map((course, courseIndex) => (
          <Card key={course.id} className="glass-card card-hover animate-slide-up" style={{ animationDelay: `${0.1 * courseIndex}s` }}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    {course.title}
                    {course.progress === 100 && (
                      <Trophy className="w-5 h-5 text-success" />
                    )}
                  </CardTitle>
                  <CardDescription>
                    {course.modules.filter(m => m.status === 'completed').length} of {course.modules.length} modules completed
                  </CardDescription>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-foreground">{course.progress}%</p>
                  <p className="text-sm text-muted-foreground">Complete</p>
                </div>
              </div>
              <Progress value={course.progress} className="h-2 mt-4" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {course.modules.map((module, index) => (
                  <ModuleCard
                    key={module.id}
                    moduleId={module.id}
                    courseId={course.id}
                    title={module.title}
                    duration={module.duration}
                    status={module.status}
                    index={index}
                    hasQuiz={true}
                    onComplete={() => handleCompleteModule(course.id, module.id)}
                    onStart={() => handleStartModule(course.id, module.title)}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}

        {courses.filter(c => c.progress > 0).length === 0 && (
          <div className="text-center py-16 glass-card animate-bounce-in">
            <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No courses in progress</h3>
            <p className="text-muted-foreground mb-4">Start a course to track your progress here</p>
            <Button 
              onClick={() => navigate('/student/courses')}
              className="gradient-primary btn-glow"
            >
              Browse Courses
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
