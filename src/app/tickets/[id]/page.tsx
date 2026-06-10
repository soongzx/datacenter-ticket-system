'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { StatusBadge } from '@/components/tickets/StatusBadge';
import { PriorityBadge } from '@/components/tickets/PriorityBadge';
import { Ticket, TicketStatus } from '@/lib/types/ticket';
import { toast } from 'sonner';

const ALLOWED_TRANSITIONS: Record<TicketStatus, TicketStatus | null> = {
  PENDING: 'IN_PROGRESS',
  IN_PROGRESS: 'COMPLETED',
  COMPLETED: null,
};

export default function TicketDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const loadTicket = async () => {
      try {
        const response = await fetch(`/api/tickets/${id}`);
        if (response.ok) {
          const data: Ticket = await response.json();
          setTicket(data);
        } else if (response.status === 404) {
          toast.error('工单不存在');
          router.push('/tickets');
        }
      } catch (error) {
        console.error('加载工单失败:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTicket();
  }, [id, router]);

  const handleStatusChange = async () => {
    if (!ticket) return;
    
    const nextStatus = ALLOWED_TRANSITIONS[ticket.status];
    if (!nextStatus) {
      toast.info('该状态不允许变更');
      return;
    }

    setUpdating(true);
    try {
      const response = await fetch(`/api/tickets/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (response.ok) {
        const updated: Ticket = await response.json();
        setTicket(updated);
        toast.success('状态已更新');
      } else {
        const error = await response.json();
        toast.error(error.message || '更新失败');
      }
    } catch (error) {
      console.error('更新状态失败:', error);
      toast.error('更新失败');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('确定要删除此工单吗？')) return;

    try {
      const response = await fetch(`/api/tickets/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        toast.success('工单已删除');
        router.push('/tickets');
      } else {
        toast.error('删除失败');
      }
    } catch (error) {
      console.error('删除失败:', error);
      toast.error('删除失败');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <p className="text-center text-muted-foreground">加载中...</p>
      </div>
    );
  }

  if (!ticket) {
    return null;
  }

  const nextStatus = ALLOWED_TRANSITIONS[ticket.status];
  const statusLabels: Record<TicketStatus, string> = {
    PENDING: '待处理',
    IN_PROGRESS: '处理中',
    COMPLETED: '已完成',
  };

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <Button variant="outline" onClick={() => router.push('/tickets')}>
          ← 返回列表
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{ticket.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-4">
            <div>
              <p className="text-sm text-muted-foreground">状态</p>
              <StatusBadge status={ticket.status} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">优先级</p>
              <PriorityBadge priority={ticket.priority} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">ID</p>
              <p className="font-mono text-sm">{ticket.id.slice(0, 8)}</p>
            </div>
          </div>

          <Separator />

          <div>
            <p className="text-sm text-muted-foreground mb-2">描述</p>
            <p className="whitespace-pre-wrap">{ticket.description}</p>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">创建时间</p>
              <p>{new Date(ticket.createdAt).toLocaleString('zh-CN')}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">更新时间</p>
              <p>{new Date(ticket.updatedAt).toLocaleString('zh-CN')}</p>
            </div>
          </div>

          <Separator />

          <div className="flex gap-4">
            {nextStatus && (
              <Button
                onClick={handleStatusChange}
                disabled={updating}
              >
                {updating ? '更新中...' : `变更为 ${statusLabels[nextStatus]}`}
              </Button>
            )}
            <Button
              variant="destructive"
              onClick={handleDelete}
            >
              删除工单
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
