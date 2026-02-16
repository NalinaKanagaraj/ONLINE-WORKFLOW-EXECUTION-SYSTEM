import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Plus, BookOpen, Users, TrendingUp, Edit, Eye, Trash2, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useCourses, Course } from '@/contexts/CourseContext';
import { CourseDetailsModal } from './CourseDetailsModal';

const teachers = [
  { id: 1, name: 'Dr. Sarah Miller' },
  { id: 2, name: 'Prof. John Davis' },
  { id: 3, name: 'Dr. Emily Chen' },
  { id: 4, name: 'Prof. Mike Wilson' },
  { id: 5, name: 'Dr. Lisa Brown' },
];

export default function AdminCourses() {
  const { courses, addCourse, updateCourse } = useCourses();
  const [search, setSearch] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: '', description: '', teacher: '' });
  const [editingCourse, setEditingCourse] = useState<{ id: number; title: string; description: string; instructor: string } | null>(null);
  const { toast } = useToast();

  const filteredCourses = courses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    (c.instructor && c.instructor.toLowerCase().includes(search.toLowerCase()))
  );

  const handleCreateCourse = () => {
    const newCourseData: Omit<Course, 'id'> = {
      title: newCourse.title,
      description: newCourse.description,
      progress: 0,
      totalModules: 8,
      completedModules: 0,
      instructor: newCourse.teacher,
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
    };
    addCourse(newCourseData);
    toast({
      title: "Course created ✓",
      description: `"${newCourse.title}" has been assigned to ${newCourse.teacher}.`,
    });
    setIsDialogOpen(false);
    setNewCourse({ title: '', description: '', teacher: '' });
  };

  const handleViewDetails = (course: Course) => {
    setSelectedCourse(course);
    setDetailsModalOpen(true);
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse({
      id: course.id,
      title: course.title,
      description: course.description,
      instructor: course.instructor || ''
    });
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (!editingCourse) return;
    updateCourse(editingCourse.id, {
      title: editingCourse.title,
      description: editingCourse.description,
      instructor: editingCourse.instructor
    });
    toast({
      title: "Course updated ✓",
      description: `"${editingCourse.title}" has been updated.`,
    });
    setIsEditDialogOpen(false);
    setEditingCourse(null);
  };

  const totalEnrollments = courses.length * 35; // Mock calculation
  const avgCompletion = Math.round(courses.reduce((acc, c) => acc + c.progress, 0) / courses.length);

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Manage Courses</h1>
          <p className="text-muted-foreground">Create and manage all courses in your institution</p>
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
              <DialogDescription>Add a new course and assign it to a teacher</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Course Title</Label>
                <Input
                  placeholder="e.g., Introduction to Data Science"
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
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Assign Teacher</Label>
                <Select onValueChange={(value) => setNewCourse({ ...newCourse, teacher: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a teacher" />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map((teacher) => (
                      <SelectItem key={teacher.id} value={teacher.name}>
                        {teacher.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Instructor</Label>
                <Select 
                  value={editingCourse.instructor} 
                  onValueChange={(value) => setEditingCourse({ ...editingCourse, instructor: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a teacher" />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map((teacher) => (
                      <SelectItem key={teacher.id} value={teacher.name}>
                        {teacher.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleSaveEdit} className="w-full gradient-primary">
                Save Changes
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Course Details Modal */}
      <CourseDetailsModal
        course={selectedCourse}
        open={detailsModalOpen}
        onOpenChange={setDetailsModalOpen}
        onEdit={handleEditCourse}
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{courses.length}</p>
              <p className="text-sm text-muted-foreground">Total Courses</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{totalEnrollments}</p>
              <p className="text-sm text-muted-foreground">Total Enrollments</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{avgCompletion}%</p>
              <p className="text-sm text-muted-foreground">Avg. Completion</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search */}
      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search courses or teachers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 bg-muted/30 max-w-md"
        />
      </div>

      {/* Courses Grid */}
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
                  <CardDescription>by {course.instructor}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{course.description}</p>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">{course.totalModules} modules</span>
                <span className="font-medium">{course.progress}% avg. completion</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden mb-4">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 gap-1"
                  onClick={() => handleViewDetails(course)}
                >
                  <Eye className="w-3 h-3" />
                  View Details
                </Button>
                <Button 
                  size="sm" 
                  className="flex-1 gradient-primary gap-1"
                  onClick={() => handleEditCourse(course)}
                >
                  <Edit className="w-3 h-3" />
                  Manage
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
