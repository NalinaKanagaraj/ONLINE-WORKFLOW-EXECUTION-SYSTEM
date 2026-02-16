import { cn } from '@/lib/utils';
import { Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

type RequestStatus = 'pending' | 'approved' | 'rejected';

interface RequestCardProps {
  title: string;
  description: string;
  status: RequestStatus;
  date: string;
  user?: { name: string; role: string };
  className?: string;
  onApprove?: () => void;
  onReject?: () => void;
}

export function RequestCard({
  title,
  description,
  status,
  date,
  user,
  className,
  onApprove,
  onReject,
}: RequestCardProps) {
  const statusConfig = {
    pending: {
      icon: Clock,
      color: 'text-warning',
      bg: 'bg-warning/20',
      label: 'Pending',
    },
    approved: {
      icon: CheckCircle2,
      color: 'text-success',
      bg: 'bg-success/20',
      label: 'Approved',
    },
    rejected: {
      icon: XCircle,
      color: 'text-destructive',
      bg: 'bg-destructive/20',
      label: 'Rejected',
    },
  };

  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <div className={cn('glass-card p-4 hover:scale-[1.01] transition-all duration-300', className)}>
      <div className="flex items-start gap-4">
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', config.bg)}>
          <StatusIcon className={cn('w-5 h-5', config.color)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-medium text-foreground truncate">{title}</h4>
            <span className={cn('text-xs px-2 py-1 rounded-full', config.bg, config.color)}>
              {config.label}
            </span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {user && (
                <>
                  <span className="font-medium">{user.name}</span>
                  <span>•</span>
                  <span className="capitalize">{user.role}</span>
                  <span>•</span>
                </>
              )}
              <span>{date}</span>
            </div>
            {status === 'pending' && onApprove && onReject && (
              <div className="flex gap-2">
                <button
                  onClick={onReject}
                  className="text-xs px-3 py-1 rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors"
                >
                  Reject
                </button>
                <button
                  onClick={onApprove}
                  className="text-xs px-3 py-1 rounded-lg bg-success/20 text-success hover:bg-success/30 transition-colors"
                >
                  Approve
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
