# 工单管理模块任务清单

> 变更名称：add-ticket-management  
> 创建日期：2026-06-10  
> 状态：待执行

---

## 任务列表

### 阶段 1: 数据库与 API

- [ ] 1.1 更新 Prisma Schema（添加 Priority 枚举）
  - 文件：`prisma/schema.prisma`
  - 说明：在现有 Ticket 模型基础上添加 priority 字段和 Priority 枚举
  - 验收：Schema 语法正确，无 TypeScript 报错

- [ ] 1.2 执行数据库迁移
  - 命令：`npx prisma migrate dev --name add-ticket-model`
  - 命令：`npx prisma generate`
  - 验收：生成迁移文件，Prisma Client 更新成功

- [ ] 1.3 创建数据类型定义
  - 文件：`src/lib/types/ticket.ts`
  - 说明：定义 Ticket、TicketStatus、Priority 等 TypeScript 类型
  - 验收：类型导出正确，无编译错误

- [ ] 1.4 创建数据验证 Schema
  - 文件：`src/lib/validations/ticket.ts`
  - 说明：使用 Zod 定义 createTicketSchema、updateStatusSchema
  - 验收：验证逻辑正确，错误提示准确

- [ ] 1.5 实现 GET /api/tickets（工单列表 API）
  - 文件：`src/app/api/tickets/route.ts`
  - 功能：
    - 支持分页（page, limit）
    - 支持状态筛选（status）
    - 支持优先级筛选（priority）
    - 返回带总数的分页数据
  - 验收：
    - 空数据库返回空数组
    - 筛选条件生效
    - 分页计算正确

- [ ] 1.6 实现 POST /api/tickets（创建工单 API）
  - 文件：`src/app/api/tickets/route.ts`
  - 功能：
    - 验证请求体（title, description, priority）
    - 创建 Ticket 记录
    - 自动设置 status = PENDING
  - 验收：
    - 验证失败返回 400
    - 创建成功返回 201 和完整数据
    - 必填项校验生效

- [ ] 1.7 实现 GET /api/tickets/:id（工单详情 API）
  - 文件：`src/app/api/tickets/[id]/route.ts`
  - 功能：
    - 根据 ID 查询工单
    - 不存在返回 404
  - 验收：
    - 存在返回 200 和工单数据
    - 不存在返回 404

- [ ] 1.8 实现 PATCH /api/tickets/:id/status（更新状态 API）
  - 文件：`src/app/api/tickets/[id]/status/route.ts`
  - 功能：
    - 验证状态流转规则（禁止逆向）
    - 更新工单状态
  - 验收：
    - PENDING → IN_PROGRESS 成功
    - IN_PROGRESS → COMPLETED 成功
    - COMPLETED → 其他 返回 400
    - 工单不存在返回 404

- [ ] 1.9 实现 PUT /api/tickets/:id（更新工单 API）
  - 文件：`src/app/api/tickets/[id]/route.ts`
  - 功能：
    - 验证更新数据
    - 更新工单字段
  - 验收：
    - 更新成功返回 200
    - 验证失败返回 400

- [ ] 1.10 实现 DELETE /api/tickets/:id（删除工单 API）
  - 文件：`src/app/api/tickets/[id]/route.ts`
  - 功能：删除指定工单
  - 验收：删除成功返回 200

---

### 阶段 2: 基础组件

- [ ] 2.1 创建 StatusBadge 组件
  - 文件：`src/components/tickets/StatusBadge.tsx`
  - 功能：根据 status 显示不同样式的 Badge
  - 映射：
    - PENDING → secondary, "待处理"
    - IN_PROGRESS → default, "处理中"
    - COMPLETED → outline, "已完成"
  - 验收：样式正确，文本准确

- [ ] 2.2 创建 PriorityBadge 组件
  - 文件：`src/components/tickets/PriorityBadge.tsx`
  - 功能：根据 priority 显示不同样式的 Badge
  - 映射：
    - LOW → outline, "低"
    - MEDIUM → default, "中"
    - HIGH → destructive, "高"
  - 验收：样式正确，文本准确

- [ ] 2.3 创建 TicketFilters 组件
  - 文件：`src/components/tickets/TicketFilters.tsx`
  - 功能：
    - 状态下拉筛选
    - 优先级下拉筛选
    - 受控组件（props: filters, onChange）
  - 依赖：`@/components/ui/select`
  - 验收：
    - 筛选项正确
    - onChange 回调触发
    - 选中状态保持

- [ ] 2.4 创建 TicketTable 组件
  - 文件：`src/components/tickets/TicketTable.tsx`
  - 功能：
    - 渲染工单列表数据
    - 显示 loading 状态
    - 使用 StatusBadge 和 PriorityBadge
    - 每行提供"查看详情"按钮
  - 依赖：`@/components/ui/table`
  - 验收：
    - 空数据显示"暂无工单"
    - 有数据正确显示
    - 加载时显示骨架屏或 loading

---

### 阶段 3: 页面实现

- [ ] 3.1 创建工单列表页
  - 文件：`src/app/tickets/page.tsx`
  - 功能：
    - 加载工单数据（使用 fetch 或 TanStack Query）
    - 集成 TicketFilters 和 TicketTable
    - 处理筛选条件变化
    - 处理分页
  - 验收：
    - 页面正常渲染
    - 数据加载正确
    - 筛选功能生效
    - 无 TypeScript 错误

- [ ] 3.2 创建工单详情页
  - 文件：`src/app/tickets/[id]/page.tsx`
  - 功能：
    - 根据 ID 加载工单详情
    - 显示所有字段
    - 提供状态变更操作
    - 提供返回按钮
  - 验收：
    - 详情数据显示完整
    - 状态变更功能正常
    - 工单不存在时显示 404

- [ ] 3.3 创建创建工单页面
  - 文件：`src/app/tickets/create/page.tsx`
  - 功能：
    - 渲染创建表单
    - 处理表单提交
    - 成功后跳转到列表页
  - 验收：
    - 表单验证生效
    - 提交成功跳转
    - 错误提示显示

---

### 阶段 4: 表单组件

- [ ] 4.1 创建 CreateTicketForm 组件
  - 文件：`src/components/tickets/CreateTicketForm.tsx`
  - 功能：
    - 使用 react-hook-form 管理表单
    - 使用 zod 验证
    - 集成 Shadcn Form 组件
    - 提交 API
  - 依赖：
    - `@/components/ui/form`
    - `@/components/ui/input`
    - `@/components/ui/select`
    - `@/components/ui/button`
    - `@/components/ui/label`
  - 验收：
    - 必填项验证生效
    - 长度限制验证生效
    - 提交成功回调触发
    - 错误显示在对应字段下方

---

### 阶段 5: 集成与测试

- [ ] 5.1 更新首页（可选）
  - 文件：`src/app/page.tsx`
  - 功能：添加跳转到工单列表的链接或直接重定向
  - 验收：访问首页能看到工单系统入口

- [ ] 5.2 更新导航（可选）
  - 文件：`src/app/layout.tsx` 或导航组件
  - 功能：在导航中添加"工单管理"菜单项
  - 验收：导航可访问工单列表页

- [ ] 5.3 端到端测试
  - 手动测试流程：
    1. 访问工单列表页（空状态）
    2. 创建新工单（填写完整信息）
    3. 验证列表显示新工单
    4. 测试状态流转（待处理 → 处理中 → 已完成）
    5. 测试筛选功能
    6. 测试详情页查看
  - 验收：所有流程正常

- [ ] 5.4 代码审查与清理
  - 检查项：
    - 移除 console.log
    - 移除注释掉的代码
    - 确保 ESLint 通过
    - 确保 TypeScript 无错误
  - 命令：`npm run lint`
  - 验收：无报错，无警告

---

## 依赖关系图

```
阶段 1: 数据库与 API
├── 1.1 → 1.2 (先更新 Schema 再迁移)
├── 1.3 → 1.4 (类型用于验证)
└── 1.4 → 1.5, 1.6, 1.7, 1.8, 1.9, 1.10 (验证用于 API)

阶段 2: 基础组件
├── 2.1, 2.2 (独立)
├── 2.3 (独立)
└── 2.4 → 2.1, 2.2 (表格依赖徽章组件)

阶段 3: 页面实现
├── 3.1 → 2.3, 2.4 (列表页依赖筛选和表格)
├── 3.2 → 2.1, 2.2 (详情页依赖徽章)
└── 3.3 → 阶段 4 (创建页依赖表单组件)

阶段 4: 表单组件
└── 4.1 (独立，但依赖 Shadcn 组件)

阶段 5: 集成与测试
└── 所有前置任务完成后
```

---

## 建议执行顺序

**第一批**（数据库与 API）: 1.1 → 1.2 → 1.3 → 1.4 → 1.5 → 1.6 → 1.7 → 1.8

**第二批**（基础组件）: 2.1 → 2.2 → 2.3 → 2.4

**第三批**（表单与页面）: 4.1 → 3.3 → 3.1 → 3.2

**第四批**（集成测试）: 5.1 → 5.2 → 5.3 → 5.4

---

## 完成标准

- [x] 所有任务完成
- [x] ESLint 通过
- [x] TypeScript 编译通过
- [x] 手动测试通过
- [ ] 代码审查通过

---

**预计工作量**: 2-3 小时

**实际开始时间**: _待填写_

**实际完成时间**: _待填写_
