import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCourses } from '@/contexts/CourseContext';
import { ArrowLeft, Clock, Play, BookOpen, ChevronRight, Trophy, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { ModuleCard } from '@/components/dashboard/ModuleCard';
import { useState } from 'react';
import { QuizModal } from '@/components/quiz/QuizModal';

export default function CourseModuleViewer() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { courses, updateCourseProgress } = useCourses();
  const { toast } = useToast();
  const [quizOpen, setQuizOpen] = useState(false);
  const [selectedModuleTitle, setSelectedModuleTitle] = useState('');

  const course = courses.find(c => c.id === Number(courseId));

  if (!course) {
    return (
      <DashboardLayout>
        <div className="text-center py-16 animate-fade-in">
          <BookOpen className="w-20 h-20 mx-auto text-muted-foreground mb-4 animate-bounce-in" />
          <h2 className="text-2xl font-bold text-foreground mb-4">Course Not Found</h2>
          <Button onClick={() => navigate('/student/courses')} className="gradient-primary">
            Back to Courses
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  const currentModule = course.modules.find(m => m.status === 'in-progress');
  const isCompleted = course.progress === 100;

  const handleCompleteModule = (moduleId: number) => {
    updateCourseProgress(course.id, moduleId);
    toast({
      title: "Module Completed! 🎉",
      description: "Great job! Moving to the next module.",
    });
  };

  const handleStartModule = (moduleId: number, title: string) => {
    const module = course.modules.find(m => m.id === moduleId);
    if (module && module.status !== 'locked') {
      toast({
        title: `Starting: ${title}`,
        description: "Loading module content...",
      });
    }
  };

  const handleTakeCourseQuiz = () => {
    setSelectedModuleTitle(course.title);
    setQuizOpen(true);
  };

  const handleQuizComplete = (score: number, total: number) => {
    const percentage = Math.round((score / total) * 100);
    toast({
      title: percentage >= 80 ? "Excellent! Course Quiz Passed! 🎉" : "Quiz Completed",
      description: `You scored ${percentage}%`,
    });
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/student/courses')}
          className="mb-4 gap-2 hover:bg-primary/10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Courses
        </Button>
        
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary animate-pulse-glow">
              <BookOpen className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{course.title}</h1>
              <p className="text-muted-foreground">by {course.instructor}</p>
              <p className="text-muted-foreground max-w-2xl mt-2">{course.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {course.dueDate && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-warning/20 text-warning animate-pulse-slow">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">Due: {course.dueDate}</span>
              </div>
            )}
            {isCompleted && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-success/20 text-success">
                <Trophy className="w-4 h-4" />
                <span className="text-sm font-medium">Completed!</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Progress Overview */}
      <Card className="glass-card mb-8 card-hover-glow animate-slide-up">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Course Progress</h3>
              <p className="text-sm text-muted-foreground">
                {course.completedModules} of {course.totalModules} modules completed
              </p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-gradient-animate">{course.progress}%</p>
              <p className="text-sm text-muted-foreground">Complete</p>
            </div>
          </div>
          <Progress value={course.progress} className="h-3" />
          
          {isCompleted && (
            <div className="mt-6 p-4 rounded-xl bg-success/10 border border-success/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-success animate-pulse" />
                <div>
                  <p className="font-semibold text-success">Congratulations!</p>
                  <p className="text-sm text-muted-foreground">You've completed this course. Take the final quiz to test your knowledge!</p>
                </div>
              </div>
              <Button onClick={handleTakeCourseQuiz} className="bg-success hover:bg-success/90 gap-2">
                <Trophy className="w-4 h-4" />
                Take Final Quiz
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Current Module Highlight */}
      {currentModule && (
        <Card className="glass-card mb-8 border-primary/50 ring-2 ring-primary/20 card-hover animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Play className="w-5 h-5 animate-pulse" />
              Continue Learning
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">{currentModule.title}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <Clock className="w-4 h-4" />
                  <span>{currentModule.duration}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={() => handleStartModule(currentModule.id, currentModule.title)}
                  variant="outline"
                  className="hover:bg-primary/10"
                >
                  Resume
                </Button>
                <Button 
                  onClick={() => handleCompleteModule(currentModule.id)}
                  className="gradient-primary gap-2 btn-glow"
                >
                  Mark Complete
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* All Modules */}
      <div className="space-y-3 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <h3 className="text-xl font-semibold text-foreground mb-4">All Modules</h3>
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
            onComplete={() => handleCompleteModule(module.id)}
            onStart={() => handleStartModule(module.id, module.title)}
          />
        ))}
      </div>

      {/* Course Quiz Modal */}
      <QuizModal
        open={quizOpen}
        onOpenChange={setQuizOpen}
        moduleTitle={selectedModuleTitle}
        onComplete={handleQuizComplete}
      />
    </DashboardLayout>
  );
}
