import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ticketQuerySchema, createTicketSchema } from '@/lib/validations/ticket';

export async function GET(request: NextRequest) {
  try {
    // 解析查询参数
    const searchParams = request.nextUrl.searchParams;
    const query = ticketQuerySchema.parse({
      status: searchParams.get('status'),
      priority: searchParams.get('priority'),
      page: searchParams.get('page'),
      limit: searchParams.get('limit'),
    });

    // 构建 where 条件
    const where: Record<string, unknown> = {};
    if (query.status) {
      where.status = query.status;
    }
    if (query.priority) {
      where.priority = query.priority;
    }

    // 计算分页
    const skip = (query.page - 1) * query.limit;

    // 查询总数
    const total = await prisma.ticket.count({ where });

    // 查询数据
    const tickets = await prisma.ticket.findMany({
      where,
      skip,
      take: query.limit,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      data: tickets,
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit),
    });
  } catch (error) {
    if (error instanceof Error && 'name' in error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: '参数验证失败', details: (error as Error).message },
        { status: 400 }
      );
    }

    console.error('获取工单列表失败:', error);
    return NextResponse.json(
      { error: '获取工单列表失败' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // 解析请求体
    const body = await request.json();
    const validated = createTicketSchema.parse(body);

    // 创建工单
    const ticket = await prisma.ticket.create({
      data: {
        title: validated.title,
        description: validated.description,
        priority: validated.priority,
        status: 'PENDING', // 默认状态
      },
    });

    return NextResponse.json(ticket, { status: 201 });
  } catch (error) {
    if (error instanceof Error && 'name' in error && error.name === 'ZodError') {
      const zodError = error as import('zod').ZodError;
      return NextResponse.json(
        { 
          error: '验证失败',
          details: (zodError as any).issues?.map((e: any) => ({
            field: e.path?.join('.') || '',
            message: e.message,
          })) || [],
        },
        { status: 400 }
      );
    }

    console.error('创建工单失败:', error);
    return NextResponse.json(
      { error: '创建工单失败' },
      { status: 500 }
    );
  }
}
