import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Search, Plus, BookOpen, Edit, Eye, Users } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { useCourses, Course } from '@/contexts/CourseContext';

export default function TeacherCourses() {
  const { user } = useAuth();
  const { courses, addCourse, updateCourse } = useCourses();
  const [search, setSearch] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: '', description: '' });
  const [editingCourse, setEditingCourse] = useState<{ id: number; title: string; description: string } | null>(null);
  const [viewingCourse, setViewingCourse] = useState<Course | null>(null);
  const { toast } = useToast();

  // Filter courses for this teacher (simulate by taking first 4)
  const teacherCourses = courses.slice(0, 4);

  const filteredCourses = teacherCourses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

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
      title: "Course created ✓",
      description: `"${newCourse.title}" has been created successfully.`,
    });
    setIsDialogOpen(false);
    setNewCourse({ title: '', description: '' });
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse({
      id: course.id,
      title: course.title,
      description: course.description
    });
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (!editingCourse) return;
    updateCourse(editingCourse.id, {
      title: editingCourse.title,
      description: editingCourse.description
    });
    toast({
      title: "Course updated ✓",
      description: `"${editingCourse.title}" has been updated.`,
    });
    setIsEditDialogOpen(false);
    setEditingCourse(null);
  };

  const handleViewCourse = (course: Course) => {
    setViewingCourse(course);
    setIsViewDialogOpen(true);
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">My Courses</h1>
          <p className="text-muted-foreground">Create and manage your teaching content</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary gap-2 glow-primary">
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

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="glass-card border-border">
          <DialogHeader>
            <DialogTitle>Edit Course</DialogTitle>
            <DialogDescription>Update course information</DialogDescription>
          </DialogHeader>
          {editingCourse && (
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Course Title</Label>
                <Input
                  value={editingCourse.title}
                  onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={editingCourse.description}
                  onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                  rows={4}
                />
              </div>
              <Button onClick={handleSaveEdit} className="w-full gradient-primary">
                Save Changes
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="glass-card border-border max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              {viewingCourse?.title}
            </DialogTitle>
            <DialogDescription>{viewingCourse?.description}</DialogDescription>
          </DialogHeader>
          {viewingCourse && (
            <div className="space-y-6 mt-4">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-primary/10 text-center">
                  <p className="text-2xl font-bold text-foreground">{viewingCourse.totalModules}</p>
                  <p className="text-sm text-muted-foreground">Modules</p>
                </div>
                <div className="p-4 rounded-xl bg-success/10 text-center">
                  <p className="text-2xl font-bold text-foreground">45</p>
                  <p className="text-sm text-muted-foreground">Students</p>
                </div>
                <div className="p-4 rounded-xl bg-accent/10 text-center">
                  <p className="text-2xl font-bold text-foreground">{viewingCourse.progress}%</p>
                  <p className="text-sm text-muted-foreground">Avg. Progress</p>
                </div>
              </div>

              {/* Modules */}
              <div>
                <h4 className="font-medium text-foreground mb-3">Course Modules</h4>
                <div className="space-y-2">
                  {viewingCourse.modules.map((module, index) => (
                    <div 
                      key={module.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-medium">
                          {index + 1}
                        </span>
                        <span className="text-sm text-foreground">{module.title}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{module.duration}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                className="w-full gradient-primary"
                onClick={() => {
                  handleEditCourse(viewingCourse);
                  setIsViewDialogOpen(false);
                }}
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Course
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Search */}
      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 bg-muted/30 max-w-md"
        />
      </div>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="glass-card hover:scale-[1.02] transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{course.title}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      45 students enrolled
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{course.description}</p>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Content Progress</span>
                  <span className="font-medium">{course.progress}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden mb-4">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {course.completedModules} of {course.totalModules} modules published
                </p>
                <div className="flex gap-2 mt-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 gap-1"
                    onClick={() => handleViewCourse(course)}
                  >
                    <Eye className="w-3 h-3" />
                    View
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 gap-1"
                    onClick={() => handleEditCourse(course)}
                  >
                    <Edit className="w-3 h-3" />
                    Edit
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1 gradient-primary"
                    onClick={() => handleEditCourse(course)}
                  >
                    Manage
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 glass-card">
          <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">No courses found</h3>
          <p className="text-muted-foreground">Create your first course to get started</p>
        </div>
      )}
    </DashboardLayout>
  );
}
