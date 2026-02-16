import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { BookOpen, Clock, Play, Trophy, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CourseCardProps {
  title: string;
  description: string;
  progress: number;
  totalModules: number;
  completedModules: number;
  dueDate?: string;
  instructor?: string;
  onContinue?: () => void;
  className?: string;
}

export function CourseCard({
  title,
  description,
  progress,
  totalModules,
  completedModules,
  dueDate,
  instructor,
  onContinue,
  className,
}: CourseCardProps) {
  const isCompleted = progress === 100;
  const isNotStarted = progress === 0;
  const isInProgress = progress > 0 && progress < 100;

  return (
    <div className={cn(
      'glass-card p-6 group hover:scale-[1.02] transition-all duration-300 card-hover-glow',
      isCompleted && 'ring-1 ring-success/30',
      isInProgress && 'ring-1 ring-primary/30',
      className
    )}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300',
            isCompleted ? 'bg-success/20 group-hover:bg-success/30' : 'bg-primary/20 group-hover:bg-primary/30'
          )}>
            {isCompleted ? (
              <Trophy className="w-6 h-6 text-success" />
            ) : (
              <BookOpen className={cn('w-6 h-6', isInProgress ? 'text-primary' : 'text-muted-foreground')} />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {title}
            </h3>
            {instructor && <p className="text-sm text-muted-foreground">by {instructor}</p>}
          </div>
        </div>
        {dueDate && (
          <div className={cn(
            'flex items-center gap-1 text-xs px-2 py-1 rounded-lg',
            isCompleted ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
          )}>
            {isCompleted ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
            <span>{isCompleted ? 'Completed' : dueDate}</span>
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground">Progress</span>
          <span className={cn(
            'font-medium',
            isCompleted ? 'text-success' : isInProgress ? 'text-primary' : 'text-muted-foreground'
          )}>
            {progress}%
          </span>
        </div>
        <Progress value={progress} className={cn('h-2', isCompleted && '[&>div]:bg-success')} />
        <p className="text-xs text-muted-foreground mt-2">
          {completedModules} of {totalModules} modules completed
        </p>
      </div>

      {/* Action */}
      <Button
        onClick={onContinue}
        className={cn(
          'w-full gap-2 btn-glow',
          isCompleted ? 'bg-success hover:bg-success/90' : 'gradient-primary hover:opacity-90'
        )}
      >
        <Play className="w-4 h-4" />
        {isCompleted ? 'Review Course' : isNotStarted ? 'Start Learning' : 'Continue Learning'}
      </Button>
    </div>
  );
}
