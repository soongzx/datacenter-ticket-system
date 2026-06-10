import { Badge } from '@/components/ui/badge';
import { Priority } from '@/lib/types/ticket';

interface PriorityBadgeProps {
  priority: Priority;
}

const PRIORITY_CONFIG: Record<Priority, { label: string; variant: 'default' | 'secondary' | 'outline' | 'destructive' }> = {
  LOW: { label: '低', variant: 'outline' },
  MEDIUM: { label: '中', variant: 'default' },
  HIGH: { label: '高', variant: 'destructive' },
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = PRIORITY_CONFIG[priority];
  
  return (
    <Badge variant={config.variant}>
      {config.label}
    </Badge>
  );
}
