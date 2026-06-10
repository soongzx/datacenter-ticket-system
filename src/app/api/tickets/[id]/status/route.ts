import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { updateStatusSchema } from '@/lib/validations/ticket';

// 定义允许的状态流转
const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  PENDING: ['IN_PROGRESS'],
  IN_PROGRESS: ['COMPLETED'],
  COMPLETED: [], // 已完成状态不允许再变更
};

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    // 验证请求体
    const validated = updateStatusSchema.parse(body);

    // 获取当前工单
    const ticket = await prisma.ticket.findUnique({
      where: { id },
    });

    if (!ticket) {
      return NextResponse.json(
        { error: '工单不存在' },
        { status: 404 }
      );
    }

    // 验证状态流转是否合法
    const allowedNextStates = ALLOWED_TRANSITIONS[ticket.status];
    if (!allowedNextStates.includes(validated.status)) {
      return NextResponse.json(
        { 
          error: '非法的状态流转',
          message: `不允许将 ${ticket.status} 状态变更为 ${validated.status}`,
        },
        { status: 400 }
      );
    }

    // 更新状态
    const updated = await prisma.ticket.update({
      where: { id },
      data: { status: validated.status },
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

    console.error('更新工单状态失败:', error);
    return NextResponse.json(
      { error: '更新工单状态失败' },
      { status: 500 }
    );
  }
}
