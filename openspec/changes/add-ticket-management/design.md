# 工单管理模块技术设计

## 1. 数据库设计

### 1.1 Prisma Schema

**文件**: `prisma/schema.prisma`

```prisma
// 工单模型
model Ticket {
  id          String   @id @default(cuid())
  title       String   // 标题，最多 100 字符
  description String   // 描述，最多 1000 字符
  status      TicketStatus @default(PENDING)  // 状态
  priority    Priority @default(MEDIUM)       // 优先级
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@map("tickets")
}

// 工单状态枚举
enum TicketStatus {
  PENDING     // 待处理
  IN_PROGRESS // 处理中
  COMPLETED   // 已完成
}

// 优先级枚举
enum Priority {
  LOW      // 低
  MEDIUM   // 中
  HIGH     // 高
}
```

### 1.2 数据库迁移

执行命令：
```bash
npx prisma migrate dev --name add-ticket-model
npx prisma generate
```

### 1.3 索引设计（可选优化）

后续如需优化查询性能，可添加：
```prisma
@@index([status])
@@index([priority])
@@index([createdAt])
```

---

## 2. API 设计

### 2.1 API 路由结构

```
/app/api/tickets/
├── route.ts           # GET (列表), POST (创建)
└── [id]/
    ├── route.ts       # GET (详情), PUT (更新), DELETE (删除)
    └── status/
        └── route.ts   # PATCH (更新状态)
```

---

### 2.2 API 接口定义

#### 2.2.1 获取工单列表

**接口**: `GET /api/tickets`

**查询参数**:
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| status | string | 否 | 状态筛选：PENDING\|IN_PROGRESS\|COMPLETED |
| priority | string | 否 | 优先级筛选：LOW\|MEDIUM\|HIGH |
| page | number | 否 | 页码，默认 1 |
| limit | number | 否 | 每页数量，默认 10 |

**请求示例**:
```http
GET /api/tickets?status=PENDING&priority=HIGH&page=1&limit=10
```

**响应示例** (成功 - 200):
```json
{
  "data": [
    {
      "id": "cm5qz8x9y000008l5abcdefgh",
      "title": "登录页面样式问题",
      "description": "用户反馈登录按钮在移动端显示异常",
      "status": "PENDING",
      "priority": "HIGH",
      "createdAt": "2026-06-10T06:30:00.000Z",
      "updatedAt": "2026-06-10T06:30:00.000Z"
    }
  ],
  "total": 15,
  "page": 1,
  "limit": 10,
  "totalPages": 2
}
```

**错误响应** (500):
```json
{
  "error": "获取工单列表失败",
  "message": "详细错误信息"
}
```

---

#### 2.2.2 创建工单

**接口**: `POST /api/tickets`

**请求体**:
```json
{
  "title": "登录页面样式问题",
  "description": "用户反馈登录按钮在移动端显示异常",
  "priority": "HIGH"
}
```

**验证规则**:
- `title`: 必填，字符串，1-100 字符
- `description`: 必填，字符串，1-1000 字符
- `priority`: 必填，枚举：LOW\|MEDIUM\|HIGH

**响应示例** (成功 - 201):
```json
{
  "id": "cm5qz8x9y000008l5abcdefgh",
  "title": "登录页面样式问题",
  "description": "用户反馈登录按钮在移动端显示异常",
  "status": "PENDING",
  "priority": "HIGH",
  "createdAt": "2026-06-10T06:30:00.000Z",
  "updatedAt": "2026-06-10T06:30:00.000Z"
}
```

**错误响应** (400 - 验证失败):
```json
{
  "error": "验证失败",
  "details": [
    {
      "field": "title",
      "message": "标题为必填项"
    }
  ]
}
```

---

#### 2.2.3 获取工单详情

**接口**: `GET /api/tickets/:id`

**路径参数**:
| 参数 | 类型 | 说明 |
|------|------|------|
| id | string | 工单 ID |

**响应示例** (成功 - 200):
```json
{
  "id": "cm5qz8x9y000008l5abcdefgh",
  "title": "登录页面样式问题",
  "description": "用户反馈登录按钮在移动端显示异常",
  "status": "PENDING",
  "priority": "HIGH",
  "createdAt": "2026-06-10T06:30:00.000Z",
  "updatedAt": "2026-06-10T06:30:00.000Z"
}
```

**错误响应** (404 - 未找到):
```json
{
  "error": "工单不存在"
}
```

---

#### 2.2.4 更新工单状态

**接口**: `PATCH /api/tickets/:id/status`

**路径参数**:
| 参数 | 类型 | 说明 |
|------|------|------|
| id | string | 工单 ID |

**请求体**:
```json
{
  "status": "IN_PROGRESS"
}
```

**状态流转规则**:
```
允许:
  PENDING     → IN_PROGRESS
  IN_PROGRESS → COMPLETED

禁止:
  COMPLETED   → IN_PROGRESS (逆向)
  COMPLETED   → PENDING (逆向)
  IN_PROGRESS → PENDING (逆向)
```

**响应示例** (成功 - 200):
```json
{
  "id": "cm5qz8x9y000008l5abcdefgh",
  "title": "登录页面样式问题",
  "description": "用户反馈登录按钮在移动端显示异常",
  "status": "IN_PROGRESS",
  "priority": "HIGH",
  "createdAt": "2026-06-10T06:30:00.000Z",
  "updatedAt": "2026-06-10T07:15:00.000Z"
}
```

**错误响应** (400 - 非法状态流转):
```json
{
  "error": "非法的状态流转",
  "message": "不允许将已完成工单回退"
}
```

---

#### 2.2.5 更新工单（完整更新）

**接口**: `PUT /api/tickets/:id`

**请求体**:
```json
{
  "title": "更新后的标题",
  "description": "更新后的描述",
  "priority": "MEDIUM"
}
```

**响应示例** (成功 - 200):
```json
{
  "id": "cm5qz8x9y000008l5abcdefgh",
  "title": "更新后的标题",
  "description": "更新后的描述",
  "status": "PENDING",
  "priority": "MEDIUM",
  "createdAt": "2026-06-10T06:30:00.000Z",
  "updatedAt": "2026-06-10T08:00:00.000Z"
}
```

---

#### 2.2.6 删除工单

**接口**: `DELETE /api/tickets/:id`

**响应示例** (成功 - 200):
```json
{
  "message": "工单已删除"
}
```

---

## 3. 前端组件设计

### 3.1 组件结构

```
src/app/
├── page.tsx                      # 首页（重定向到工单列表）
└── tickets/
    ├── page.tsx                  # 工单列表页
    ├── create/
    │   └── page.tsx              # 创建工单页
    └── [id]/
        └── page.tsx              # 工单详情页

src/components/
└── tickets/
    ├── TicketList.tsx            # 工单列表组件
    ├── TicketTable.tsx           # 工单表格组件
    ├── TicketFilters.tsx         # 筛选组件
    ├── CreateTicketForm.tsx      # 创建工单表单
    ├── TicketDetail.tsx          # 工单详情组件
    ├── StatusBadge.tsx           # 状态徽章组件
    └── PriorityBadge.tsx         # 优先级徽章组件
```

---

### 3.2 核心组件说明

#### TicketList (工单列表)

**职责**: 工单列表的主容器，包含筛选和表格

**Props**: 无（独立页面组件）

**功能**:
- 加载工单数据（使用 TanStack Query 或原生 fetch）
- 处理筛选条件状态
- 处理分页状态
- 渲染筛选组件和表格组件

**伪代码**:
```tsx
"use client";

export function TicketList() {
  const [filters, setFilters] = useState({ status: '', priority: '' });
  const [page, setPage] = useState(1);
  
  const { data, isLoading } = useTickets(filters, page);
  
  return (
    <div>
      <TicketFilters filters={filters} onChange={setFilters} />
      <TicketTable data={data} isLoading={isLoading} />
      <Pagination page={page} onChange={setPage} />
    </div>
  );
}
```

---

#### TicketTable (工单表格)

**职责**: 渲染工单数据表格

**Props**:
```tsx
interface TicketTableProps {
  data: Ticket[];
  isLoading: boolean;
}
```

**功能**:
- 使用 Shadcn Table 组件渲染数据
- 显示 loading 状态
- 渲染状态和优先级的 Badge
- 每行提供"查看详情"操作入口

**依赖组件**:
- `@/components/ui/table`
- `@/components/ui/badge`
- `StatusBadge`
- `PriorityBadge`

---

#### CreateTicketForm (创建工单表单)

**职责**: 处理工单创建表单

**Props**:
```tsx
interface CreateTicketFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}
```

**功能**:
- 表单验证（使用 react-hook-form + zod）
- 提交创建工单 API
- 处理成功/错误状态
- 成功后回调

**依赖组件**:
- `@/components/ui/form`
- `@/components/ui/input`
- `@/components/ui/select`
- `@/components/ui/button`
- `@/components/ui/label`

**验证 Schema**:
```typescript
const createTicketSchema = z.object({
  title: z.string().min(1, "标题为必填项").max(100, "标题长度不能超过 100"),
  description: z.string().min(1, "描述为必填项").max(1000, "描述长度不能超过 1000"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"], { required_error: "请选择优先级" })
});
```

---

#### StatusBadge (状态徽章)

**职责**: 根据状态显示不同样式的 Badge

**Props**:
```tsx
interface StatusBadgeProps {
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
}
```

**映射关系**:
```tsx
const statusConfig = {
  PENDING: { label: '待处理', variant: 'secondary' as const },
  IN_PROGRESS: { label: '处理中', variant: 'default' as const },
  COMPLETED: { label: '已完成', variant: 'outline' as const }
};
```

---

#### PriorityBadge (优先级徽章)

**职责**: 根据优先级显示不同样式的 Badge

**Props**:
```tsx
interface PriorityBadgeProps {
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
}
```

**映射关系**:
```tsx
const priorityConfig = {
  LOW: { label: '低', variant: 'outline' as const },
  MEDIUM: { label: '中', variant: 'default' as const },
  HIGH: { label: '高', variant: 'destructive' as const }
};
```

---

## 4. 状态机设计

### 4.1 状态流转规则

```typescript
// 定义允许的状态流转
const ALLOWED_TRANSITIONS = {
  PENDING: ['IN_PROGRESS'],
  IN_PROGRESS: ['COMPLETED'],
  COMPLETED: []  // 已完成状态不允许再变更
};

// 状态流转验证函数
function validateStatusTransition(
  currentStatus: TicketStatus,
  newStatus: TicketStatus
): boolean {
  return ALLOWED_TRANSITIONS[currentStatus].includes(newStatus);
}
```

### 4.2 校验位置

**校验层**: Service 层（API Route 中）

**实现位置**: `/api/tickets/[id]/status/route.ts`

**校验逻辑**:
```typescript
// 1. 获取当前工单状态
const ticket = await prisma.ticket.findUnique({ where: { id } });

// 2. 验证状态流转是否合法
const isValid = validateStatusTransition(ticket.status, newStatus);

if (!isValid) {
  return NextResponse.json(
    { error: '非法的状态流转' },
    { status: 400 }
  );
}

// 3. 更新状态
const updated = await prisma.ticket.update({
  where: { id },
  data: { status: newStatus }
});
```

---

## 5. 数据验证

### 5.1 Zod Schema

**文件**: `src/lib/validations/ticket.ts`

```typescript
import { z } from 'zod';

// 创建工单验证
export const createTicketSchema = z.object({
  title: z
    .string()
    .min(1, "标题为必填项")
    .max(100, "标题长度不能超过 100 字符"),
  description: z
    .string()
    .min(1, "描述为必填项")
    .max(1000, "描述长度不能超过 1000 字符"),
  priority: z
    .enum(['LOW', 'MEDIUM', 'HIGH'], {
      required_error: "请选择优先级"
    })
});

// 更新工单状态验证
export const updateStatusSchema = z.object({
  status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED'])
});

// 查询参数验证
export const ticketQuerySchema = z.object({
  status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED']).optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10)
});
```

---

## 6. 错误处理

### 6.1 错误类型

| 错误码 | HTTP 状态码 | 说明 |
|--------|-----------|------|
| VALIDATION_ERROR | 400 | 请求参数验证失败 |
| TICKET_NOT_FOUND | 404 | 工单不存在 |
| INVALID_STATUS_TRANSITION | 400 | 非法状态流转 |
| DATABASE_ERROR | 500 | 数据库操作失败 |

### 6.2 统一错误响应格式

```typescript
interface ErrorResponse {
  error: string;           // 错误类型
  message?: string;        // 详细错误信息（可选）
  details?: Array<{        // 验证失败详情（可选）
    field: string;
    message: string;
  }>;
}
```

---

## 7. 文件清单

### 7.1 新增文件列表

**API Routes**:
```
src/app/api/tickets/
├── route.ts
└── [id]/
    ├── route.ts
    └── status/
        └── route.ts
```

**Components**:
```
src/components/tickets/
├── TicketList.tsx
├── TicketTable.tsx
├── TicketFilters.tsx
├── CreateTicketForm.tsx
├── TicketDetail.tsx
├── StatusBadge.tsx
└── PriorityBadge.tsx
```

**Validations**:
```
src/lib/validations/
└── ticket.ts
```

**Types**:
```
src/lib/types/
└── ticket.ts
```

**Pages**:
```
src/app/tickets/
├── page.tsx
├── create/
│   └── page.tsx
└── [id]/
    └── page.tsx
```

---

## 8. 依赖更新

### 8.1 需要安装的依赖

已在环境搭建阶段完成：
- `zod` - 数据验证
- `react-hook-form` - 表单处理
- `@hookform/resolvers` - react-hook-form 的 zod 集成

### 8.2 Prisma 迁移

```bash
# 更新 Prisma Schema
# (已在 proposal 中定义)

# 执行迁移
npx prisma migrate dev --name add-ticket-model

# 生成 Client
npx prisma generate
```

---

## 9. 测试计划（可选扩展）

### 9.1 单元测试

- [ ] API 路由测试（使用 Jest + Supertest）
- [ ] 状态流转验证测试
- [ ] 数据验证 Schema 测试

### 9.2 端到端测试

- [ ] 创建工单流程测试（Playwright）
- [ ] 状态流转流程测试
- [ ] 筛选功能测试

---

**版本**: 1.0

**创建日期**: 2026-06-10

**最后更新**: 2026-06-10
