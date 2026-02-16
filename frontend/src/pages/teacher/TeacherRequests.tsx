import DashboardLayout from '@/components/layouts/DashboardLayout';
import { RequestCard } from '@/components/dashboard/RequestCard';
import { useCourses } from '@/contexts/CourseContext';
import { useToast } from '@/hooks/use-toast';
import { ClipboardList } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function TeacherRequests() {
  const { requests, approveRequest, rejectRequest } = useCourses();
  const { toast } = useToast();
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  const filteredRequests = requests.filter(r => {
    if (filter === 'all') return true;
    return r.status === filter;
  });

  const handleApprove = (id: number, title: string) => {
    approveRequest(id);
    toast({
      title: "Request Approved ✓",
      description: `"${title}" has been approved successfully.`,
    });
  };

  const handleReject = (id: number, title: string) => {
    rejectRequest(id);
    toast({
      title: "Request Rejected",
      description: `"${title}" has been rejected.`,
      variant: "destructive",
    });
  };

  const pendingCount = requests.filter(r => r.status === 'pending').length;

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Student Requests</h1>
          <p className="text-muted-foreground">Review and process student completion requests</p>
        </div>
        <span className="px-4 py-2 bg-warning/20 text-warning text-sm rounded-full font-medium">
          {pendingCount} pending requests
        </span>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {(['all', 'pending', 'approved', 'rejected'] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? 'default' : 'outline'}
            onClick={() => setFilter(f)}
            className={filter === f ? 'gradient-primary' : ''}
            size="sm"
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f === 'pending' && pendingCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 bg-warning/30 rounded-full text-xs">
                {pendingCount}
              </span>
            )}
          </Button>
        ))}
      </div>

      {/* Requests List */}
      {filteredRequests.length > 0 ? (
        <div className="space-y-4">
          {filteredRequests.map((request) => (
            <RequestCard
              key={request.id}
              title={request.title}
              description={request.description}
              status={request.status}
              date={request.date}
              user={request.user}
              onApprove={() => handleApprove(request.id, request.title)}
              onReject={() => handleReject(request.id, request.title)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 glass-card">
          <ClipboardList className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">No requests found</h3>
          <p className="text-muted-foreground">No requests match your filter criteria</p>
        </div>
      )}
    </DashboardLayout>
  );
}
