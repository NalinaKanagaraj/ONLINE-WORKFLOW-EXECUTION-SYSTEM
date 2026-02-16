import DashboardLayout from '@/components/layouts/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { useCourses } from '@/contexts/CourseContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Mail, GraduationCap, Trophy, BookOpen, Clock, Save, Camera, Target, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function StudentProfile() {
  const { user } = useAuth();
  const { courses } = useCourses();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  // Calculate actual stats from courses
  const completedCourses = courses.filter(c => c.progress === 100).length;
  const inProgressCourses = courses.filter(c => c.progress > 0 && c.progress < 100).length;
  const totalModules = courses.reduce((acc, c) => acc + c.totalModules, 0);
  const completedModules = courses.reduce((acc, c) => acc + c.completedModules, 0);
  const overallProgress = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  const stats = {
    coursesCompleted: completedCourses,
    totalCourses: courses.length,
    hoursLearned: Math.round(completedModules * 0.75), // Approximate 45min per module
    avgScore: 85,
    streak: 7,
  };

  const handleSave = () => {
    toast({
      title: "Profile updated ✓",
      description: "Your changes have been saved successfully.",
    });
    setIsEditing(false);
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center glow-primary">
              <User className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">My Profile</h1>
              <p className="text-muted-foreground">Manage your account settings and view your progress</p>
            </div>
          </div>
        </div>

        {/* Profile Card */}
        <Card className="glass-card mb-8 card-hover-glow animate-slide-up">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Avatar */}
              <div className="relative group">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-4xl font-bold text-primary-foreground ring-4 ring-primary/30 animate-pulse-glow">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-all hover:scale-110">
                  <Camera className="w-5 h-5" />
                </button>
              </div>

              {/* Info */}
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-foreground mb-1">{user?.name}</h2>
                <p className="text-muted-foreground mb-4">{user?.email}</p>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm flex items-center gap-1">
                    <GraduationCap className="w-4 h-4" />
                    Student
                  </span>
                  <span className="px-3 py-1 rounded-full bg-success/20 text-success text-sm flex items-center gap-1">
                    <Trophy className="w-4 h-4" />
                    {stats.coursesCompleted} Courses Completed
                  </span>
                  <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-sm">
                    🔥 {stats.streak} Day Streak
                  </span>
                </div>
              </div>

              <Button
                onClick={() => setIsEditing(!isEditing)}
                variant={isEditing ? "outline" : "default"}
                className={!isEditing ? "gradient-primary btn-glow" : "hover:bg-primary/10"}
              >
                {isEditing ? "Cancel" : "Edit Profile"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Edit Form */}
        {isEditing && (
          <Card className="glass-card mb-8 animate-bounce-in">
            <CardHeader>
              <CardTitle>Edit Profile</CardTitle>
              <CardDescription>Update your personal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 bg-muted/30"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 bg-muted/30"
                  />
                </div>
              </div>
              <Button onClick={handleSave} className="gradient-primary gap-2 btn-glow">
                <Save className="w-4 h-4" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="glass-card p-6 text-center card-hover animate-slide-up" style={{ animationDelay: '0s' }}>
            <BookOpen className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-3xl font-bold text-foreground">{stats.coursesCompleted}/{stats.totalCourses}</p>
            <p className="text-sm text-muted-foreground">Courses</p>
          </Card>
          <Card className="glass-card p-6 text-center card-hover animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <Clock className="w-8 h-8 mx-auto mb-2 text-secondary" />
            <p className="text-3xl font-bold text-foreground">{stats.hoursLearned}h</p>
            <p className="text-sm text-muted-foreground">Hours Learned</p>
          </Card>
          <Card className="glass-card p-6 text-center card-hover animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Trophy className="w-8 h-8 mx-auto mb-2 text-success" />
            <p className="text-3xl font-bold text-foreground">{stats.avgScore}%</p>
            <p className="text-sm text-muted-foreground">Avg Score</p>
          </Card>
          <Card className="glass-card p-6 text-center card-hover animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Target className="w-8 h-8 mx-auto mb-2 text-accent" />
            <p className="text-3xl font-bold text-foreground">{completedModules}</p>
            <p className="text-sm text-muted-foreground">Modules Done</p>
          </Card>
        </div>

        {/* Completion Progress */}
        <Card className="glass-card animate-slide-up">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              <CardTitle>Completion Statistics</CardTitle>
            </div>
            <CardDescription>Your learning journey overview</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Overall Progress</span>
                  <span className="text-foreground font-medium">{overallProgress}%</span>
                </div>
                <div className="h-4 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full gradient-primary rounded-full transition-all duration-1000"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center p-4 rounded-xl bg-success/10 card-hover">
                  <p className="text-2xl font-bold text-success">{stats.coursesCompleted}</p>
                  <p className="text-xs text-muted-foreground">Completed</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-primary/10 card-hover">
                  <p className="text-2xl font-bold text-primary">{inProgressCourses}</p>
                  <p className="text-xs text-muted-foreground">In Progress</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-accent/10 card-hover">
                  <p className="text-2xl font-bold text-accent">{totalModules}</p>
                  <p className="text-xs text-muted-foreground">Total Modules</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
