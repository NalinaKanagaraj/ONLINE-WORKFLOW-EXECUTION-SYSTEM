import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { GraduationCap, Users, ShieldCheck, Eye, EyeOff, Mail, Lock, User, ArrowRight, Sparkles, Check } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const roles: { value: UserRole; label: string; icon: React.ReactNode; color: string; description: string }[] = [
    { value: 'admin', label: 'Admin', icon: <ShieldCheck className="w-5 h-5" />, color: 'from-primary to-secondary', description: 'Manage institution' },
    { value: 'teacher', label: 'Teacher', icon: <Users className="w-5 h-5" />, color: 'from-secondary to-accent', description: 'Create courses' },
    { value: 'student', label: 'Student', icon: <GraduationCap className="w-5 h-5" />, color: 'from-accent to-primary', description: 'Learn & grow' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    if (!agreeTerms) {
      toast({
        title: "Error",
        description: "Please agree to the terms and conditions",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      const success = await register(name, email, password, role);
      if (success) {
        toast({
          title: "Account created successfully! 🎉",
          description: "Please sign in with your credentials to continue",
        });
        // Redirect to login instead of dashboard - so user can verify their account
        navigate('/login');
      }
    } catch (error: any) {
      toast({
        title: "Registration Failed",
        description: error?.message || "An account with this email already exists",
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
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-2xl" style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'
          }}>
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent" style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Create Account</h1>
          <p className="text-gray-600 mt-2 text-lg font-medium">Join the learning platform</p>
        </div>

        {/* Register Card */}
        <div className="backdrop-blur-xl bg-white/70 rounded-3xl p-8 shadow-2xl border border-white/50">
          {/* Role Selection */}
          <div className="mb-6">
            <Label className="text-sm font-semibold text-gray-600 mb-3 block">I am a...</Label>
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
                    className={`p-3 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center gap-1.5 ${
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

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-600 font-medium">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10 bg-white/60 border-gray-200 focus:border-purple-400 h-12 rounded-xl"
                  required
                />
              </div>
            </div>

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
                  minLength={8}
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

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-gray-600 font-medium">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
                <Input
                  id="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="pl-10 bg-white/60 border-gray-200 focus:border-purple-400 h-12 rounded-xl"
                  required
                />
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => setAgreeTerms(!agreeTerms)}
                className="w-5 h-5 rounded border flex items-center justify-center transition-all flex-shrink-0 mt-0.5"
                style={{
                  background: agreeTerms ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                  borderColor: agreeTerms ? 'transparent' : '#d1d5db'
                }}
              >
                {agreeTerms && <Check className="w-3 h-3 text-white" />}
              </button>
              <span className="text-sm text-gray-600">
                I agree to the{' '}
                <Link to="/terms" className="text-purple-600 hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link to="/privacy" className="text-purple-600 hover:underline">Privacy Policy</Link>
              </span>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 text-white font-semibold text-base gap-2 mt-2 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'
              }}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
          </form>

          {/* Login Link */}
          <p className="text-center mt-6 text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-purple-600 hover:text-purple-800 font-semibold transition-colors">
              Sign in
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
