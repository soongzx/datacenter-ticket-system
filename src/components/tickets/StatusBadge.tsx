import { Badge } from '@/components/ui/badge';
import { TicketStatus } from '@/lib/types/ticket';

interface StatusBadgeProps {
  status: TicketStatus;
}

const STATUS_CONFIG: Record<TicketStatus, { label: string; variant: 'default' | 'secondary' | 'outline' | 'destructive' }> = {
  PENDING: { label: '待处理', variant: 'secondary' },
  IN_PROGRESS: { label: '处理中', variant: 'default' },
  COMPLETED: { label: '已完成', variant: 'outline' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  
  return (
    <Badge variant={config.variant}>
      {config.label}
    </Badge>
  );
}
