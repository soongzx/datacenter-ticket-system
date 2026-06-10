'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { TicketFilters } from '@/components/tickets/TicketFilters';
import { TicketTable } from '@/components/tickets/TicketTable';
import { Ticket, TicketStatus, Priority } from '@/lib/types/ticket';

interface ApiResponse {
  data: Ticket[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export default function TicketsPage() {
  const router = useRouter();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<{
    status?: TicketStatus;
    priority?: Priority;
  }>({});
  const [page, setPage] = useState(1);
  const limit = 10;
  const initialized = useRef(false);

  const loadTickets = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
      });

      if (filters.status) {
        params.set('status', filters.status);
      }
      if (filters.priority) {
        params.set('priority', filters.priority);
      }

      const response = await fetch(`/api/tickets?${params}`);
      const result: ApiResponse = await response.json();

      if (response.ok) {
        setTickets(result.data);
      }
    } catch (error) {
      console.error('加载工单失败:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      loadTickets();
    }
  }, []);

  useEffect(() => {
    if (initialized.current) {
      loadTickets();
    }
  }, [filters, page]);

  const handleFilterChange = (newFilters: { status?: TicketStatus; priority?: Priority }) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleViewDetail = (id: string) => {
    router.push(`/tickets/${id}`);
  };

  const handleCreate = () => {
    router.push('/tickets/create');
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">工单管理</h1>
        <Button onClick={handleCreate}>
          创建工单
        </Button>
      </div>

      <div className="mb-6">
        <TicketFilters filters={filters} onChange={handleFilterChange} />
      </div>

      <TicketTable
        tickets={tickets}
        loading={loading}
        onViewDetail={handleViewDetail}
      />

      <div className="flex justify-center gap-4 mt-6">
        <Button
          variant="outline"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          上一页
        </Button>
        <span className="flex items-center">
          第 {page} 页
        </span>
        <Button
          variant="outline"
          disabled={tickets.length < limit}
          onClick={() => setPage(page + 1)}
        >
          下一页
        </Button>
      </div>
    </div>
  );
}
