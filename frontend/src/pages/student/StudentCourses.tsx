import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { CourseCard } from '@/components/dashboard/CourseCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, BookOpen, Filter, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useCourses } from '@/contexts/CourseContext';

export default function StudentCourses() {
  const navigate = useNavigate();
  const { courses } = useCourses();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'completed' | 'in-progress' | 'not-started'>('all');

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase()) ||
                         course.description.toLowerCase().includes(search.toLowerCase());
    
    if (filter === 'completed') return matchesSearch && course.progress === 100;
    if (filter === 'in-progress') return matchesSearch && course.progress > 0 && course.progress < 100;
    if (filter === 'not-started') return matchesSearch && course.progress === 0;
    return matchesSearch;
  });

  const handleContinueCourse = (courseId: number) => {
    navigate(`/student/courses/${courseId}`);
  };

  const filterOptions = [
    { key: 'all', label: 'All Courses', count: courses.length },
    { key: 'in-progress', label: 'In Progress', count: courses.filter(c => c.progress > 0 && c.progress < 100).length },
    { key: 'completed', label: 'Completed', count: courses.filter(c => c.progress === 100).length },
    { key: 'not-started', label: 'Not Started', count: courses.filter(c => c.progress === 0).length },
  ] as const;

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center glow-primary">
            <BookOpen className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Courses</h1>
            <p className="text-muted-foreground">Browse and continue your enrolled courses</p>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8 animate-slide-up">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search courses by title or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-muted/30 h-12"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-muted-foreground" />
          <div className="flex gap-2 flex-wrap">
            {filterOptions.map((f) => (
              <Button
                key={f.key}
                variant={filter === f.key ? 'default' : 'outline'}
                onClick={() => setFilter(f.key)}
                className={`${filter === f.key ? 'gradient-primary' : 'hover:bg-primary/10'} gap-2`}
                size="sm"
              >
                {f.label}
                <span className={`px-1.5 py-0.5 rounded-full text-xs ${
                  filter === f.key ? 'bg-white/20' : 'bg-muted'
                }`}>
                  {f.count}
                </span>
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <div 
              key={course.id} 
              className="animate-slide-up" 
              style={{ animationDelay: `${0.05 * index}s` }}
            >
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
      ) : (
        <div className="text-center py-16 glass-card animate-bounce-in">
          <Sparkles className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">No courses found</h3>
          <p className="text-muted-foreground mb-4">
            {search ? 'Try adjusting your search terms' : 'No courses match the selected filter'}
          </p>
          {(search || filter !== 'all') && (
            <Button 
              variant="outline"
              onClick={() => { setSearch(''); setFilter('all'); }}
              className="hover:bg-primary/10"
            >
              Clear Filters
            </Button>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
