import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Search, GraduationCap, TrendingUp, BookOpen, Edit, Trash2, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

interface Student {
  id: number;
  name: string;
  email: string;
  courses: number;
  progress: number;
  status: 'active' | 'inactive';
  joinDate: string;
}

const initialStudents: Student[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', courses: 5, progress: 78, status: 'active', joinDate: 'Nov 15, 2024' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', courses: 4, progress: 85, status: 'active', joinDate: 'Nov 10, 2024' },
  { id: 3, name: 'Carol Davis', email: 'carol@example.com', courses: 6, progress: 92, status: 'active', joinDate: 'Oct 28, 2024' },
  { id: 4, name: 'David Wilson', email: 'david@example.com', courses: 3, progress: 45, status: 'inactive', joinDate: 'Oct 15, 2024' },
  { id: 5, name: 'Eve Brown', email: 'eve@example.com', courses: 5, progress: 68, status: 'active', joinDate: 'Sep 20, 2024' },
  { id: 6, name: 'Frank Miller', email: 'frank@example.com', courses: 4, progress: 72, status: 'active', joinDate: 'Sep 10, 2024' },
  { id: 7, name: 'Grace Lee', email: 'grace@example.com', courses: 3, progress: 88, status: 'active', joinDate: 'Aug 25, 2024' },
  { id: 8, name: 'Henry Taylor', email: 'henry@example.com', courses: 5, progress: 65, status: 'active', joinDate: 'Aug 15, 2024' },
];

export default function AdminStudents() {
  const [search, setSearch] = useState('');
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);
  const { toast } = useToast();

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleEditStudent = () => {
    if (!editingStudent) return;
    setStudents(prev => prev.map(s => 
      s.id === editingStudent.id ? editingStudent : s
    ));
    toast({
      title: "Student updated ✓",
      description: `${editingStudent.name}'s details have been updated.`,
    });
    setIsEditDialogOpen(false);
    setEditingStudent(null);
  };

  const handleDeleteStudent = (id: number) => {
    const student = students.find(s => s.id === id);
    setStudents(prev => prev.filter(s => s.id !== id));
    toast({
      title: "Student removed",
      description: `${student?.name} has been removed from the system.`,
      variant: "destructive",
    });
    setDeleteConfirmId(null);
  };

  const openEditDialog = (student: Student) => {
    setEditingStudent({ ...student });
    setIsEditDialogOpen(true);
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Manage Students</h1>
        <p className="text-muted-foreground">View and manage all students in your institution</p>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="glass-card border-border">
          <DialogHeader>
            <DialogTitle>Edit Student</DialogTitle>
            <DialogDescription>Update student information</DialogDescription>
          </DialogHeader>
          {editingStudent && (
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  value={editingStudent.name}
                  onChange={(e) => setEditingStudent({ ...editingStudent, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={editingStudent.email}
                  onChange={(e) => setEditingStudent({ ...editingStudent, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <div className="flex gap-2">
                  <Button 
                    variant={editingStudent.status === 'active' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setEditingStudent({ ...editingStudent, status: 'active' })}
                    className={editingStudent.status === 'active' ? 'bg-success hover:bg-success/90' : ''}
                  >
                    Active
                  </Button>
                  <Button 
                    variant={editingStudent.status === 'inactive' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setEditingStudent({ ...editingStudent, status: 'inactive' })}
                    className={editingStudent.status === 'inactive' ? 'bg-destructive hover:bg-destructive/90' : ''}
                  >
                    Inactive
                  </Button>
                </div>
              </div>
              <Button onClick={handleEditStudent} className="w-full gradient-primary">
                Save Changes
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirmId !== null} onOpenChange={() => setDeleteConfirmId(null)}>
        <DialogContent className="glass-card border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              Confirm Deletion
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to remove this student? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button variant="outline" className="flex-1" onClick={() => setDeleteConfirmId(null)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              className="flex-1"
              onClick={() => deleteConfirmId && handleDeleteStudent(deleteConfirmId)}
            >
              Delete Student
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{students.length}</p>
              <p className="text-sm text-muted-foreground">Total Students</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{students.filter(s => s.status === 'active').length}</p>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{Math.round(students.reduce((acc, s) => acc + s.courses, 0) / students.length)}</p>
              <p className="text-sm text-muted-foreground">Avg. Courses</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{Math.round(students.reduce((acc, s) => acc + s.progress, 0) / students.length)}%</p>
              <p className="text-sm text-muted-foreground">Avg. Progress</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search */}
      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-muted/30"
          />
        </div>
      </div>

      {/* Table */}
      <Card className="glass-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Courses</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[120px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStudents.map((student) => (
              <TableRow key={student.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-sm font-bold text-primary-foreground">
                      {student.name.charAt(0)}
                    </div>
                    <span className="font-medium">{student.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{student.email}</TableCell>
                <TableCell className="text-muted-foreground">{student.joinDate}</TableCell>
                <TableCell>{student.courses} courses</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${student.progress}%` }}
                      />
                    </div>
                    <span className="text-sm">{student.progress}%</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    student.status === 'active' ? 'bg-success/20 text-success' : 'bg-muted text-muted-foreground'
                  }`}>
                    {student.status}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => openEditDialog(student)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => setDeleteConfirmId(student.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </DashboardLayout>
  );
}
