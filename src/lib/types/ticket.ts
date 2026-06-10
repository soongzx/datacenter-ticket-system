import { TicketStatus, Priority } from '@prisma/client';

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: Priority;
  createdAt: Date;
  updatedAt: Date;
}

export type { TicketStatus, Priority };

export interface CreateTicketInput {
  title: string;
  description: string;
  priority: Priority;
}

export interface UpdateTicketInput {
  title?: string;
  description?: string;
  priority?: Priority;
}

export interface UpdateStatusInput {
  status: TicketStatus;
}

export interface TicketListParams {
  status?: TicketStatus;
  priority?: Priority;
  page?: number;
  limit?: number;
}

export interface TicketListResponse {
  data: Ticket[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
