import DashboardLayout from '@/components/layouts/DashboardLayout';
import { ChartCard, ProgressAreaChart, PerformanceBarChart, CompletionDonutChart } from '@/components/dashboard/Charts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Target, TrendingUp, Award, Sparkles, CheckCircle2, XCircle } from 'lucide-react';
import { useCourses } from '@/contexts/CourseContext';

const weeklyScores = [
  { name: 'Week 1', value: 75 },
  { name: 'Week 2', value: 82 },
  { name: 'Week 3', value: 78 },
  { name: 'Week 4', value: 88 },
  { name: 'Week 5', value: 85 },
  { name: 'Week 6', value: 92 },
];

const courseGrades = [
  { name: 'JavaScript', value: 88 },
  { name: 'React', value: 85 },
  { name: 'Node.js', value: 92 },
  { name: 'Database', value: 78 },
  { name: 'Python', value: 80 },
];

const gradeDistribution = [
  { name: 'A (90-100)', value: 2 },
  { name: 'B (80-89)', value: 3 },
  { name: 'C (70-79)', value: 1 },
];

const quizHistory = [
  { id: 1, course: 'Advanced JavaScript', quiz: 'ES6 Features', score: 92, date: 'Dec 1, 2024', status: 'passed' },
  { id: 2, course: 'React Fundamentals', quiz: 'Hooks Deep Dive', score: 88, date: 'Nov 28, 2024', status: 'passed' },
  { id: 3, course: 'Node.js Backend', quiz: 'Express Middleware', score: 95, date: 'Nov 25, 2024', status: 'passed' },
  { id: 4, course: 'Database Design', quiz: 'SQL Basics', score: 72, date: 'Nov 20, 2024', status: 'passed' },
  { id: 5, course: 'Python Basics', quiz: 'Data Types', score: 85, date: 'Nov 15, 2024', status: 'passed' },
];

export default function StudentGrades() {
  const { courses } = useCourses();
  const avgScore = Math.round(quizHistory.reduce((acc, q) => acc + q.score, 0) / quizHistory.length);
  const completedCourses = courses.filter(c => c.progress === 100).length;

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center glow-primary">
            <Trophy className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Grades & Performance</h1>
            <p className="text-muted-foreground">Track your quiz scores and academic progress</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="glass-card p-6 card-hover animate-slide-up" style={{ animationDelay: '0s' }}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{avgScore}%</p>
              <p className="text-sm text-muted-foreground">Average Score</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6 card-hover animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
              <Target className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{quizHistory.length}</p>
              <p className="text-sm text-muted-foreground">Quizzes Taken</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6 card-hover animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">95%</p>
              <p className="text-sm text-muted-foreground">Highest Score</p>
            </div>
          </div>
        </Card>
        <Card className="glass-card p-6 card-hover animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
              <Award className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{completedCourses}</p>
              <p className="text-sm text-muted-foreground">Courses Completed</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ChartCard title="Score Trend" subtitle="Your performance over time" className="animate-slide-up">
          <ProgressAreaChart data={weeklyScores} height={250} />
        </ChartCard>
        <ChartCard title="Course Grades" subtitle="Performance by course" className="animate-slide-in-right">
          <PerformanceBarChart data={courseGrades} height={250} />
        </ChartCard>
      </div>

      {/* Grade Distribution & Quiz History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard title="Grade Distribution" subtitle="Your grade breakdown" className="animate-slide-up">
          <CompletionDonutChart data={gradeDistribution} height={200} />
          <div className="flex flex-wrap gap-4 mt-4 justify-center">
            {gradeDistribution.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-success' : index === 1 ? 'bg-primary' : 'bg-warning'}`} />
                <span className="text-muted-foreground">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </ChartCard>

        <Card className="glass-card lg:col-span-2 animate-slide-in-right">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              <CardTitle>Quiz History</CardTitle>
            </div>
            <CardDescription>Your recent quiz submissions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {quizHistory.map((quiz, index) => (
                <div 
                  key={quiz.id} 
                  className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-300 card-hover animate-slide-up"
                  style={{ animationDelay: `${0.05 * index}s` }}
                >
                  <div className="flex items-center gap-3">
                    {quiz.score >= 80 ? (
                      <CheckCircle2 className="w-5 h-5 text-success" />
                    ) : (
                      <XCircle className="w-5 h-5 text-warning" />
                    )}
                    <div>
                      <p className="font-medium text-foreground">{quiz.quiz}</p>
                      <p className="text-sm text-muted-foreground">{quiz.course} • {quiz.date}</p>
                    </div>
                  </div>
                  <div className={`px-4 py-2 rounded-lg font-bold ${
                    quiz.score >= 90 ? 'bg-success/20 text-success' :
                    quiz.score >= 80 ? 'bg-primary/20 text-primary' :
                    'bg-warning/20 text-warning'
                  }`}>
                    {quiz.score}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
