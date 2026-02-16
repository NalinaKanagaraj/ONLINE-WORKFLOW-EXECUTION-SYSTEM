import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { GraduationCap, Users, ShieldCheck, Eye, EyeOff, Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const roles: { value: UserRole; label: string; icon: React.ReactNode; color: string }[] = [
    { value: 'admin', label: 'Institution Admin', icon: <ShieldCheck className="w-5 h-5" />, color: 'from-primary to-secondary' },
    { value: 'teacher', label: 'Teacher', icon: <Users className="w-5 h-5" />, color: 'from-secondary to-accent' },
    { value: 'student', label: 'Student', icon: <GraduationCap className="w-5 h-5" />, color: 'from-accent to-primary' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const success = await login(email, password, role);
      if (success) {
        toast({
          title: "Welcome back!",
          description: `Logged in as ${role}`,
        });
        navigate(`/${role}`);
      }
    } catch (error) {
      toast({
        title: "Invalid email or password",
        description: "Please check your credentials or create an account first",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 25%, #ee9ca7 50%, #ffdde1 75%, #a8edea 100%)'
    }}>
      {/* Animated floating orbs with multicolor */}
      <div className="absolute top-10 left-10 w-80 h-80 rounded-full blur-3xl animate-float opacity-60" style={{ background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' }} />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full blur-3xl animate-float opacity-50" style={{ background: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)', animationDelay: '2s' }} />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full blur-3xl animate-float opacity-40" style={{ background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)', animationDelay: '4s' }} />
      <div className="absolute bottom-1/3 left-1/4 w-56 h-56 rounded-full blur-3xl animate-float opacity-50" style={{ background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', animationDelay: '3s' }} />

      <div className="w-full max-w-md relative animate-scale-in z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-4 shadow-2xl" style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'
          }}>
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-clip-text text-transparent" style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Workflow System</h1>
          <p className="text-gray-600 mt-2 text-lg font-medium">Online Learning & Workflow Management</p>
        </div>

        {/* Login Card */}
        <div className="backdrop-blur-xl bg-white/70 rounded-3xl p-8 shadow-2xl border border-white/50">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Welcome Back ✨</h2>

          {/* Role Selection */}
          <div className="mb-6">
            <Label className="text-sm font-semibold text-gray-600 mb-3 block">Select Your Role</Label>
            <div className="grid grid-cols-3 gap-3">
              {roles.map((r, index) => {
                const gradients = [
                  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                ];
                return (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`p-4 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center gap-2 ${
                      role === r.value
                        ? 'text-white border-transparent shadow-lg scale-105'
                        : 'bg-white/50 border-gray-200 hover:border-purple-300 text-gray-600 hover:text-gray-800'
                    }`}
                    style={role === r.value ? { background: gradients[index] } : {}}
                  >
                    {r.icon}
                    <span className="text-xs font-semibold">{r.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-600 font-medium">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-white/60 border-gray-200 focus:border-purple-400 h-12 rounded-xl"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-600 font-medium">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 bg-white/60 border-gray-200 focus:border-purple-400 h-12 rounded-xl"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-500 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link to="/reset-password" className="text-sm text-purple-600 hover:text-purple-800 font-medium transition-colors">
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 text-white font-semibold text-base gap-2 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'
              }}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
          </form>

          {/* Register Link */}
          <p className="text-center mt-6 text-gray-600">
            Don't have an account?{' '}
            <Link to="/register" className="text-purple-600 hover:text-purple-800 font-semibold transition-colors">
              Create account
            </Link>
          </p>
        </div>

        {/* Decorative bottom text */}
        <p className="text-center mt-6 text-gray-500 text-sm">
          🎓 Learn • 📚 Grow • 🚀 Succeed
        </p>
      </div>
    </div>
  );
}
