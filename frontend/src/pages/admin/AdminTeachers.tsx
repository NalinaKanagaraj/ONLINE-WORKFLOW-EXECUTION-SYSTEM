import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Search, Plus, Users, BookOpen, Trash2, Edit, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

interface Teacher {
  id: number;
  name: string;
  email: string;
  courses: number;
  students: number;
  status: 'active' | 'inactive';
}

const initialTeachers: Teacher[] = [
  { id: 1, name: 'Dr. Sarah Miller', email: 'sarah@example.com', courses: 4, students: 156, status: 'active' },
  { id: 2, name: 'Prof. John Davis', email: 'john@example.com', courses: 3, students: 128, status: 'active' },
  { id: 3, name: 'Dr. Emily Chen', email: 'emily@example.com', courses: 5, students: 203, status: 'active' },
  { id: 4, name: 'Prof. Mike Wilson', email: 'mike@example.com', courses: 2, students: 87, status: 'inactive' },
  { id: 5, name: 'Dr. Lisa Brown', email: 'lisa@example.com', courses: 3, students: 142, status: 'active' },
];

export default function AdminTeachers() {
  const [search, setSearch] = useState('');
  const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [newTeacher, setNewTeacher] = useState({ name: '', email: '' });
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);
  const { toast } = useToast();

  const filteredTeachers = teachers.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddTeacher = () => {
    const teacher: Teacher = {
      id: teachers.length + 1,
      name: newTeacher.name,
      email: newTeacher.email,
      courses: 0,
      students: 0,
      status: 'active',
    };
    setTeachers([...teachers, teacher]);
    toast({
      title: "Teacher added ✓",
      description: `${newTeacher.name} has been added successfully.`,
    });
    setIsDialogOpen(false);
    setNewTeacher({ name: '', email: '' });
  };

  const handleEditTeacher = () => {
    if (!editingTeacher) return;
    setTeachers(prev => prev.map(t => 
      t.id === editingTeacher.id ? editingTeacher : t
    ));
    toast({
      title: "Teacher updated ✓",
      description: `${editingTeacher.name}'s details have been updated.`,
    });
    setIsEditDialogOpen(false);
    setEditingTeacher(null);
  };

  const handleDeleteTeacher = (id: number) => {
    const teacher = teachers.find(t => t.id === id);
    setTeachers(prev => prev.filter(t => t.id !== id));
    toast({
      title: "Teacher removed",
      description: `${teacher?.name} has been removed from the system.`,
      variant: "destructive",
    });
    setDeleteConfirmId(null);
  };

  const openEditDialog = (teacher: Teacher) => {
    setEditingTeacher({ ...teacher });
    setIsEditDialogOpen(true);
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Manage Teachers</h1>
          <p className="text-muted-foreground">View and manage all teachers in your institution</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary gap-2 glow-primary">
              <Plus className="w-4 h-4" />
              Add Teacher
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-border">
            <DialogHeader>
              <DialogTitle>Add New Teacher</DialogTitle>
              <DialogDescription>Invite a new teacher to your institution</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  placeholder="e.g., Dr. John Smith"
                  value={newTeacher.name}
                  onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  value={newTeacher.email}
                  onChange={(e) => setNewTeacher({ ...newTeacher, email: e.target.value })}
                />
              </div>
              <Button onClick={handleAddTeacher} className="w-full gradient-primary">
                Send Invitation
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="glass-card border-border">
          <DialogHeader>
            <DialogTitle>Edit Teacher</DialogTitle>
            <DialogDescription>Update teacher information</DialogDescription>
          </DialogHeader>
          {editingTeacher && (
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  value={editingTeacher.name}
                  onChange={(e) => setEditingTeacher({ ...editingTeacher, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={editingTeacher.email}
                  onChange={(e) => setEditingTeacher({ ...editingTeacher, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <div className="flex gap-2">
                  <Button 
                    variant={editingTeacher.status === 'active' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setEditingTeacher({ ...editingTeacher, status: 'active' })}
                    className={editingTeacher.status === 'active' ? 'bg-success hover:bg-success/90' : ''}
                  >
                    Active
                  </Button>
                  <Button 
                    variant={editingTeacher.status === 'inactive' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setEditingTeacher({ ...editingTeacher, status: 'inactive' })}
                    className={editingTeacher.status === 'inactive' ? 'bg-destructive hover:bg-destructive/90' : ''}
                  >
                    Inactive
                  </Button>
                </div>
              </div>
              <Button onClick={handleEditTeacher} className="w-full gradient-primary">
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
              Are you sure you want to remove this teacher? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button variant="outline" className="flex-1" onClick={() => setDeleteConfirmId(null)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              className="flex-1"
              onClick={() => deleteConfirmId && handleDeleteTeacher(deleteConfirmId)}
            >
              Delete Teacher
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{teachers.length}</p>
              <p className="text-sm text-muted-foreground">Total Teachers</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{teachers.reduce((acc, t) => acc + t.courses, 0)}</p>
              <p className="text-sm text-muted-foreground">Total Courses</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{teachers.reduce((acc, t) => acc + t.students, 0)}</p>
              <p className="text-sm text-muted-foreground">Total Students</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search */}
      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search teachers..."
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
              <TableHead>Teacher</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Courses</TableHead>
              <TableHead>Students</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[120px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTeachers.map((teacher) => (
              <TableRow key={teacher.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm font-bold text-primary-foreground">
                      {teacher.name.charAt(0)}
                    </div>
                    <span className="font-medium">{teacher.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{teacher.email}</TableCell>
                <TableCell>{teacher.courses} courses</TableCell>
                <TableCell>{teacher.students} students</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    teacher.status === 'active' ? 'bg-success/20 text-success' : 'bg-destructive/20 text-destructive'
                  }`}>
                    {teacher.status}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => openEditDialog(teacher)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => setDeleteConfirmId(teacher.id)}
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
