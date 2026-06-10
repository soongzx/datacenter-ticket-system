import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { updateTicketSchema } from '@/lib/validations/ticket';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const ticket = await prisma.ticket.findUnique({
      where: { id },
    });

    if (!ticket) {
      return NextResponse.json(
        { error: '工单不存在' },
        { status: 404 }
      );
    }

    return NextResponse.json(ticket);
  } catch (error) {
    console.error('获取工单详情失败:', error);
    return NextResponse.json(
      { error: '获取工单详情失败' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    // 验证请求体
    const validated = updateTicketSchema.parse(body);

    // 检查工单是否存在
    const existingTicket = await prisma.ticket.findUnique({
      where: { id },
    });

    if (!existingTicket) {
      return NextResponse.json(
        { error: '工单不存在' },
        { status: 404 }
      );
    }

    // 更新工单
    const updated = await prisma.ticket.update({
      where: { id },
      data: validated,
    });

    return NextResponse.json(updated);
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

    console.error('更新工单失败:', error);
    return NextResponse.json(
      { error: '更新工单失败' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // 检查工单是否存在
    const existingTicket = await prisma.ticket.findUnique({
      where: { id },
    });

    if (!existingTicket) {
      return NextResponse.json(
        { error: '工单不存在' },
        { status: 404 }
      );
    }

    // 删除工单
    await prisma.ticket.delete({
      where: { id },
    });

    return NextResponse.json({ message: '工单已删除' });
  } catch (error) {
    console.error('删除工单失败:', error);
    return NextResponse.json(
      { error: '删除工单失败' },
      { status: 500 }
    );
  }
}
