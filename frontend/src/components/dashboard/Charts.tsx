import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { cn } from '@/lib/utils';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
}

export function ChartCard({ title, subtitle, className, children }: ChartCardProps) {
  return (
    <div className={cn('glass-card p-6', className)}>
      <div className="mb-4">
        <h3 className="font-semibold text-foreground">{title}</h3>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

const CHART_COLORS = ['hsl(250, 90%, 65%)', 'hsl(280, 70%, 55%)', 'hsl(200, 95%, 55%)', 'hsl(150, 80%, 45%)', 'hsl(40, 95%, 55%)'];

interface ProgressChartProps {
  data: { name: string; value: number }[];
  height?: number;
}

export function ProgressAreaChart({ data, height = 200 }: ProgressChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="progressGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(250, 90%, 65%)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(250, 90%, 65%)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 15%, 20%)" />
        <XAxis dataKey="name" stroke="hsl(240, 10%, 60%)" fontSize={12} />
        <YAxis stroke="hsl(240, 10%, 60%)" fontSize={12} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(240, 20%, 10%)',
            border: '1px solid hsl(240, 15%, 20%)',
            borderRadius: '8px',
            color: 'hsl(240, 10%, 95%)',
          }}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke="hsl(250, 90%, 65%)"
          strokeWidth={2}
          fill="url(#progressGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function PerformanceBarChart({ data, height = 200 }: ProgressChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 15%, 20%)" />
        <XAxis dataKey="name" stroke="hsl(240, 10%, 60%)" fontSize={12} />
        <YAxis stroke="hsl(240, 10%, 60%)" fontSize={12} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(240, 20%, 10%)',
            border: '1px solid hsl(240, 15%, 20%)',
            borderRadius: '8px',
            color: 'hsl(240, 10%, 95%)',
          }}
        />
        <Bar dataKey="value" fill="hsl(280, 70%, 55%)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

interface DonutChartProps {
  data: { name: string; value: number }[];
  height?: number;
}

export function CompletionDonutChart({ data, height = 200 }: DonutChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(240, 20%, 10%)',
            border: '1px solid hsl(240, 15%, 20%)',
            borderRadius: '8px',
            color: 'hsl(240, 10%, 95%)',
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
