import { z } from 'zod';

// 创建工单验证 Schema
export const createTicketSchema = z.object({
  title: z
    .string()
    .min(1, '标题为必填项')
    .max(100, '标题长度不能超过 100 字符'),
  description: z
    .string()
    .min(1, '描述为必填项')
    .max(1000, '描述长度不能超过 1000 字符'),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']),
});

// 更新工单验证 Schema
export const updateTicketSchema = z.object({
  title: z
    .string()
    .min(1, '标题为必填项')
    .max(100, '标题长度不能超过 100 字符')
    .optional(),
  description: z
    .string()
    .min(1, '描述为必填项')
    .max(1000, '描述长度不能超过 1000 字符')
    .optional(),
  priority: z
    .enum(['LOW', 'MEDIUM', 'HIGH'])
    .optional(),
});

// 更新状态验证 Schema
export const updateStatusSchema = z.object({
  status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED']),
});

// 查询参数验证 Schema
export const ticketQuerySchema = z.object({
  status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED']).optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
});

// 类型导出
export type CreateTicketInput = z.infer<typeof createTicketSchema>;
export type UpdateTicketInput = z.infer<typeof updateTicketSchema>;
export type UpdateStatusInput = z.infer<typeof updateStatusSchema>;
export type TicketQueryInput = z.infer<typeof ticketQuerySchema>;
