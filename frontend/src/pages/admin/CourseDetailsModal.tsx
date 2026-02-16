import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Users, Clock, CheckCircle2, TrendingUp, Edit, Trash2 } from 'lucide-react';
import { Course } from '@/contexts/CourseContext';

interface CourseDetailsModalProps {
  course: Course | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit?: (course: Course) => void;
  onDelete?: (courseId: number) => void;
}

export function CourseDetailsModal({ course, open, onOpenChange, onEdit, onDelete }: CourseDetailsModalProps) {
  if (!course) return null;

  const completedModules = course.modules.filter(m => m.status === 'completed').length;
  const inProgressModules = course.modules.filter(m => m.status === 'in-progress').length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card border-border max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-2xl">{course.title}</DialogTitle>
              <DialogDescription>by {course.instructor}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Course Description */}
          <div>
            <h4 className="font-medium text-foreground mb-2">Description</h4>
            <p className="text-muted-foreground">{course.description}</p>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Overall Progress</span>
              <span className="font-semibold text-primary">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-3" />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-primary/10">
              <div className="flex items-center gap-2 mb-1">
                <BookOpen className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Total Modules</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{course.totalModules}</p>
            </div>
            <div className="p-4 rounded-xl bg-success/10">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span className="text-sm text-muted-foreground">Completed</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{completedModules}</p>
            </div>
            <div className="p-4 rounded-xl bg-accent/10">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-accent" />
                <span className="text-sm text-muted-foreground">In Progress</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{inProgressModules}</p>
            </div>
            <div className="p-4 rounded-xl bg-warning/10">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-warning" />
                <span className="text-sm text-muted-foreground">Due Date</span>
              </div>
              <p className="text-lg font-bold text-foreground">{course.dueDate || 'No deadline'}</p>
            </div>
          </div>

          {/* Modules List */}
          <div>
            <h4 className="font-medium text-foreground mb-3">Modules ({course.modules.length})</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {course.modules.map((module, index) => (
                <div 
                  key={module.id}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    module.status === 'completed' ? 'bg-success/10' :
                    module.status === 'in-progress' ? 'bg-primary/10' :
                    'bg-muted/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-medium">
                      {index + 1}
                    </span>
                    <span className="text-sm text-foreground">{module.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{module.duration}</span>
                    {module.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-success" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button 
              variant="outline" 
              className="flex-1 gap-2"
              onClick={() => {
                if (onEdit) onEdit(course);
                onOpenChange(false);
              }}
            >
              <Edit className="w-4 h-4" />
              Edit Course
            </Button>
            <Button 
              variant="destructive" 
              className="gap-2"
              onClick={() => {
                if (onDelete) onDelete(course.id);
                onOpenChange(false);
              }}
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
