import { Button } from '@/components/ui/button';
import { CheckCircle2, Play, Lock, Clock, Trophy, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { QuizModal } from '@/components/quiz/QuizModal';
import { useToast } from '@/hooks/use-toast';

interface ModuleCardProps {
  moduleId: number;
  courseId: number;
  title: string;
  duration: string;
  status: 'completed' | 'in-progress' | 'locked';
  index: number;
  hasQuiz?: boolean;
  quizScore?: number;
  onComplete: () => void;
  onStart: () => void;
}

export function ModuleCard({
  moduleId,
  courseId,
  title,
  duration,
  status,
  index,
  hasQuiz = true,
  quizScore,
  onComplete,
  onStart,
}: ModuleCardProps) {
  const [quizOpen, setQuizOpen] = useState(false);
  const [score, setScore] = useState<number | null>(quizScore ?? null);
  const { toast } = useToast();

  const getStatusIcon = () => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="w-5 h-5 text-success" />;
      case 'in-progress': return <Play className="w-5 h-5 text-primary animate-pulse" />;
      case 'locked': return <Lock className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'completed': return 'border-success/50 bg-success/5 hover:bg-success/10';
      case 'in-progress': return 'border-primary/50 bg-primary/5 ring-2 ring-primary/20 hover:bg-primary/10';
      case 'locked': return 'border-muted bg-muted/10 opacity-60 cursor-not-allowed';
    }
  };

  const handleQuizComplete = (correctAnswers: number, total: number) => {
    const percentage = Math.round((correctAnswers / total) * 100);
    setScore(percentage);
    toast({
      title: percentage >= 80 ? "Quiz Passed! 🎉" : "Quiz Completed",
      description: `You scored ${percentage}%`,
    });
  };

  const handleTakeQuiz = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuizOpen(true);
  };

  return (
    <>
      <div
        className={cn(
          'flex items-center justify-between p-4 rounded-xl border transition-all duration-300',
          getStatusColor(),
          status !== 'locked' && 'cursor-pointer hover:scale-[1.01]'
        )}
        onClick={() => status !== 'locked' && onStart()}
      >
        <div className="flex items-center gap-4">
          <div className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all',
            status === 'completed' ? 'bg-success/20 text-success' :
            status === 'in-progress' ? 'bg-primary/20 text-primary' :
            'bg-muted text-muted-foreground'
          )}>
            {index + 1}
          </div>
          <div>
            <p className="font-medium text-foreground">{title}</p>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <Clock className="w-3 h-3" />
              {duration}
              {score !== null && (
                <span className={cn(
                  'ml-2 flex items-center gap-1',
                  score >= 80 ? 'text-success' : score >= 60 ? 'text-warning' : 'text-destructive'
                )}>
                  <Trophy className="w-3 h-3" />
                  {score}%
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {getStatusIcon()}
          {status === 'in-progress' && (
            <Button 
              size="sm" 
              className="gradient-primary gap-1"
              onClick={(e) => {
                e.stopPropagation();
                onComplete();
              }}
            >
              Complete
            </Button>
          )}
          {status === 'completed' && hasQuiz && (
            <Button 
              size="sm" 
              variant="outline"
              className="gap-1"
              onClick={handleTakeQuiz}
            >
              <BookOpen className="w-3 h-3" />
              {score !== null ? 'Retake Quiz' : 'Take Quiz'}
            </Button>
          )}
          {status === 'completed' && !hasQuiz && (
            <Button 
              size="sm" 
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                onStart();
              }}
            >
              Review
            </Button>
          )}
        </div>
      </div>

      <QuizModal
        open={quizOpen}
        onOpenChange={setQuizOpen}
        moduleTitle={title}
        onComplete={handleQuizComplete}
      />
    </>
  );
}
