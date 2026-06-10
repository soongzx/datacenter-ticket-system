'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TicketStatus, Priority } from '@/lib/types/ticket';

interface TicketFiltersProps {
  filters: {
    status?: TicketStatus;
    priority?: Priority;
  };
  onChange: (filters: { status?: TicketStatus; priority?: Priority }) => void;
}

export function TicketFilters({ filters, onChange }: TicketFiltersProps) {
  return (
    <div className="flex gap-4">
      <Select
        value={filters.status || undefined}
        onValueChange={(value: string | null) => 
          onChange({ ...filters, status: value as TicketStatus })
        }
      >
        <SelectTrigger className="w-[150px]">
          <SelectValue placeholder="全部状态" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="PENDING">待处理</SelectItem>
          <SelectItem value="IN_PROGRESS">处理中</SelectItem>
          <SelectItem value="COMPLETED">已完成</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.priority || undefined}
        onValueChange={(value: string | null) => 
          onChange({ ...filters, priority: value as Priority })
        }
      >
        <SelectTrigger className="w-[150px]">
          <SelectValue placeholder="全部优先级" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="LOW">低</SelectItem>
          <SelectItem value="MEDIUM">中</SelectItem>
          <SelectItem value="HIGH">高</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
