import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  ClipboardList,
  BarChart3,
  Bell,
  LogOut,
  Menu,
  X,
  GraduationCap,
  ShieldCheck,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationCount] = useState(3);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavItems = () => {
    const baseItems = [
      { icon: LayoutDashboard, label: 'Dashboard', path: `/${user?.role}` },
    ];

    if (user?.role === 'admin') {
      return [
        ...baseItems,
        { icon: Users, label: 'Manage Teachers', path: '/admin/teachers' },
        { icon: GraduationCap, label: 'Manage Students', path: '/admin/students' },
        { icon: BookOpen, label: 'Courses', path: '/admin/courses' },
        { icon: ClipboardList, label: 'Requests', path: '/admin/requests' },
        { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
      ];
    }

    if (user?.role === 'teacher') {
      return [
        ...baseItems,
        { icon: GraduationCap, label: 'My Students', path: '/teacher/students' },
        { icon: BookOpen, label: 'Courses', path: '/teacher/courses' },
        { icon: ClipboardList, label: 'Requests', path: '/teacher/requests' },
        { icon: BarChart3, label: 'Analytics', path: '/teacher/analytics' },
      ];
    }

    return [
      ...baseItems,
      { icon: BookOpen, label: 'My Courses', path: '/student/courses' },
      { icon: ClipboardList, label: 'Progress', path: '/student/progress' },
      { icon: BarChart3, label: 'Grades', path: '/student/grades' },
      { icon: Users, label: 'Profile', path: '/student/profile' },
    ];
  };

  const navItems = getNavItems();

  const getRoleIcon = () => {
    switch (user?.role) {
      case 'admin': return <ShieldCheck className="w-4 h-4" />;
      case 'teacher': return <Users className="w-4 h-4" />;
      default: return <GraduationCap className="w-4 h-4" />;
    }
  };

  const getRoleColor = () => {
    switch (user?.role) {
      case 'admin': return 'from-primary to-secondary';
      case 'teacher': return 'from-secondary to-accent';
      default: return 'from-accent to-primary';
    }
  };

  return (
    <div className="min-h-screen bg-background gradient-mesh">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 h-full w-64 glass-sidebar transition-transform duration-300 lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-sidebar-border">
            <Link to={`/${user?.role}`} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center glow-primary">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-bold text-sidebar-foreground">Workflow</h1>
                <p className="text-xs text-muted-foreground">Learning System</p>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group',
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground glow-primary'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent'
                  )}
                >
                  <item.icon className={cn('w-5 h-5', isActive ? '' : 'group-hover:text-primary')} />
                  <span className="font-medium">{item.label}</span>
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-sidebar-border">
            <div className="glass-card p-4 mb-4">
              <div className="flex items-center gap-3">
                <div className={cn('w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center', getRoleColor())}>
                  <span className="text-primary-foreground font-semibold text-sm">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{user?.name}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    {getRoleIcon()}
                    <span className="capitalize">{user?.role}</span>
                  </div>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 glass border-b border-border">
          <div className="flex items-center justify-between h-16 px-4 lg:px-8">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex-1 lg:flex-none" />

            <div className="flex items-center gap-4">
              {/* Notifications */}
              <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
                <Bell className="w-5 h-5 text-muted-foreground" />
                {notificationCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">
                    {notificationCount}
                  </span>
                )}
              </button>

              {/* User avatar (mobile) */}
              <div className={cn('lg:hidden w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center', getRoleColor())}>
                <span className="text-primary-foreground font-semibold text-sm">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-8 animate-fade-in">
          {children}
        </main>
      </div>

      {/* Mobile close button */}
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed top-4 right-4 z-50 lg:hidden p-2 rounded-lg bg-muted"
        >
          <X className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
