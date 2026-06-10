# 工单系统开发教程 - 规格驱动开发 (SDD) 实战

本教程记录如何使用 **OpenSpec** + **Shadcn UI** + **Next.js** 构建一个完整的工单系统。采用规格驱动开发（Spec-Driven Development, SDD）工作流，确保开发过程可预测、可追溯、可维护。

---

## 目录

- [第一部分：整体思路](#第一部分整体思路)
  - [1.1 技术选型](#11-技术选型)
  - [1.2 开发工作流](#12-开发工作流)
  - [1.3 项目目标](#13-项目目标)
- [第二部分：环境搭建与工具链引入](#第二部分环境搭建与工具链引入)
  - [2.1 安装 OpenSpec CLI](#21-安装 openspec-cli)
  - [2.2 创建 Next.js 项目](#22-创建 nextjs-项目)
  - [2.3 引入 Shadcn UI](#23-引入 shadcn-ui)
  - [2.4 安装 Shadcn 基础组件](#24-安装 shadcn 基础组件)
  - [2.5 初始化 OpenSpec](#25-初始化 openspec)
  - [2.6 安装 Prisma 并配置 SQLite](#26-安装 prisma 并配置 sqlite)
- [第三部分：组件预览与验证](#第三部分组件预览与验证)
  - [3.1 创建组件演示页面](#31-创建组件演示页面)
  - [3.2 启动开发服务器](#32-启动开发服务器)
- [第四部分：需求探索与提案](#第四部分需求探索与提案)
- [第五部分：编写规格文档](#第五部分编写规格文档)
- [第六部分：验证与执行](#第六部分验证与执行)
- [附录](#附录)

---

## 第一部分：整体思路

### 1.1 技术选型

| 类别 | 技术 | 版本 | 说明 |
|------|------|------|------|
| 框架 | Next.js | 16.x | App Router，支持服务端组件 |
| 语言 | TypeScript | 5.x | 严格模式，类型安全 |
| 样式 | Tailwind CSS | 4.x | 原子化 CSS，响应式设计 |
| UI 组件 | Shadcn UI | latest | 基于 Radix UI，可定制性强 |
| 规格管理 | OpenSpec | 1.4.x | 规格驱动开发工具 |
| 数据库 | SQLite | - | 本地开发，零配置 |
| ORM | Prisma | 7.x | 类型安全的数据库访问 |

### 1.2 开发工作流

```
┌─────────────────────────────────────────────────────────────────┐
│                     规格驱动开发 (SDD) 工作流                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  第一阶段：环境搭建与工具链引入                                    │
│  ├── 安装 OpenSpec CLI                                          │
│  ├── 创建 Next.js 项目                                           │
│  ├── 引入 Shadcn UI                                             │
│  └── 初始化 OpenSpec                                            │
│                                                                 │
│  第二阶段：项目规范与 AI 约束设定                                   │
│  ├── 完善项目备忘录 (.openspec/project.md)                       │
│  └── 配置 AI 行为说明书 (.openspec/AGENTS.md)                     │
│                                                                 │
│  第三阶段：需求探索与提案 (Propose)                               │
│  ├── 探索阶段 (Explore) - 梳理 MVP 需求                            │
│  └── 创建变更提案 (New Change) - 创建独立分支                     │
│                                                                 │
│  第四阶段：编写规格文档 (Specify)                                 │
│  ├── proposal.md - 业务价值说明                                  │
│  ├── specs/spec.md - 功能规格 (Requirement + Scenario)           │
│  ├── design.md - 技术设计 (Schema、API、状态机)                   │
│  └── tasks.md - 任务清单 (细粒度、可执行)                          │
│                                                                 │
│  第五阶段：验证与执行 (Verify & Apply)                            │
│  ├── 验证规范完整性 (/opsx:validate)                             │
│  ├── 执行实现 (/opsx:apply) - 按任务清单开发                      │
│  └── 归档规范 (/opsx:archive) - 合并到主库                        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 1.3 项目目标

**项目名称**: 工单系统 (Ticket System)

**业务背景**: 内部工单流转系统，用于处理客户反馈和技术支持请求。

**核心功能**:
- 工单创建、编辑、删除
- 工单列表展示与分页
- 工单状态流转（待处理 → 处理中 → 已完成）
- 按状态、优先级、时间筛选

**技术目标**:
- 使用 Shadcn UI 锁死视觉下限
- 使用 OpenSpec 锁死 AI 行为上限
- 实现高质量、可预测的 Vibe Coding

---

## 第二部分：环境搭建与工具链引入

### 2.1 安装 OpenSpec CLI

OpenSpec 是规格驱动开发的核心工具，用于管理需求文档、技术设计和任务清单。

```bash
# 安装 OpenSpec CLI（全局安装）
npm install -g @fission-ai/openspec@latest
```

**验证安装**:
```bash
openspec --version
```

**说明**:
- 包名必须是 `@fission-ai/openspec`（文档中的 `openspec` 是旧版本）
- 最新版本：1.4.1（2026 年 6 月发布）
- GitHub: https://github.com/Fission-AI/OpenSpec (53.9k Star)

---

### 2.2 创建 Next.js 项目

使用官方模板创建 Next.js 项目，启用 TypeScript 和 Tailwind CSS。

```bash
# 创建 Next.js 项目
npx create-next-app@latest ticket-system \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --no-turbopack \
  --import-alias "@/*" \
  --use-npm
```

**参数说明**:
| 参数 | 说明 |
|------|------|
| `--typescript` | 使用 TypeScript |
| `--tailwind` | 启用 Tailwind CSS |
| `--eslint` | 配置 ESLint |
| `--app` | 使用 App Router |
| `--src-dir` | 源码放在 `src/` 目录 |
| `--import-alias "@/*"` | 设置路径别名 |
| `--use-npm` | 使用 npm 包管理器 |

**进入项目目录**:
```bash
cd ticket-system
```

---

### 2.3 引入 Shadcn UI

Shadcn UI 是一个基于 Radix UI（新版本使用 base-ui）的组件库，采用"复制源码"而非"安装依赖"的方式。

```bash
# 初始化 Shadcn UI 配置
npx shadcn@latest init -d
```

**初始化配置选项详解**:

| 问题 | 推荐选择 | 可选值 | 原因 |
|------|---------|--------|------|
| Visual style | Vega | `default`、`new-york`、`vega` | Vega 是最新主题，视觉效果现代 |
| Base color | Neutral | `neutral`、`zinc`、`slate`、`gray`、`stone`、`red`、`blue` 等 | Neutral 中性色，适合企业级应用 |
| Global CSS file | app/globals.css | 自定义路径 | Next.js App Router 默认路径 |
| CSS variables for colors | yes | `yes`、`no` | **必须选 yes**，支持暗黑模式和主题切换 |
| Tailwind config file | tailwind.config.ts | 自定义路径 | 默认配置文件 |
| Component import alias | @/components | 自定义别名 | 组件存放目录 |
| Utils import alias | @/lib/utils | 自定义别名 | 工具函数路径 |
| React Server Components | yes | `yes`、`no` | Next.js App Router 推荐使用 |

**生成的核心文件**:
```
components.json           # Shadcn 配置文件
src/components/ui/        # 组件目录
src/lib/utils.ts          # cn 样式合并函数
src/app/globals.css       # 全局样式（含 CSS 变量）
```

**components.json 配置说明**:
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",     // 主题风格：default 或 new-york
  "tailwind": {
    "baseColor": "neutral" // 基础色调
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
```

---

### 2.4 安装 Shadcn 组件

#### 2.4.1 组件分类与选择

Shadcn UI 提供 40+ 个组件，分为以下几类：

**基础组件** (必装)：
```bash
npx shadcn@latest add button badge avatar separator skeleton
```

| 组件 | 用途 | 变体/样式 |
|------|------|----------|
| Button | 按钮 | `default`、`secondary`、`destructive`、`outline`、`ghost`、`link` |
| Badge | 徽章 | `default`、`secondary`、`destructive`、`outline` |
| Avatar | 头像 | 支持图片、降级文本 |
| Separator | 分隔符 | 水平/垂直 |
| Skeleton | 骨架屏 | 加载占位 |

**表单组件** (表单必装)：
```bash
npx shadcn@latest add input label select textarea form
```

| 组件 | 用途 | 特性 |
|------|------|------|
| Input | 输入框 | 文本、密码、邮箱等 |
| Label | 标签 | 表单字段标签 |
| Select | 选择器 | 下拉单选/多选 |
| Textarea | 多行文本 | 长文本输入 |
| Form | 表单 | react-hook-form 集成 |

**数据展示组件**：
```bash
npx shadcn@latest add table card sonner
```

| 组件 | 用途 | 特性 |
|------|------|------|
| Table | 表格 | 数据列表 |
| Card | 卡片 | 信息容器 |
| Sonner | Toast | 消息提示 |

**导航与布局组件**：
```bash
npx shadcn@latest add tabs dropdown-menu popover scroll-area
```

| 组件 | 用途 | 特性 |
|------|------|------|
| Tabs | 标签页 | 内容分页 |
| DropdownMenu | 下拉菜单 | 操作列表 |
| Popover | 弹出层 | 悬浮内容 |
| ScrollArea | 滚动区域 | 自定义滚动条 |

**交互组件**：
```bash
npx shadcn@latest add dialog alert alert-dialog toast calendar date-picker
```

| 组件 | 用途 | 场景 |
|------|------|------|
| Dialog | 对话框 | 模态弹窗 |
| Alert | 警告框 | 提示信息 |
| AlertDialog | 确认对话框 | 删除确认等 |
| Calendar | 日历 | 日期选择 |

---

#### 2.4.2 完整安装命令（推荐）

**一次性安装工单系统所需的所有组件**：

```bash
# 安装基础组件
npx shadcn@latest add button badge avatar separator skeleton -y

# 安装表单组件
npx shadcn@latest add input label select textarea form -y

# 安装数据展示组件
npx shadcn@latest add table card sonner -y

# 安装导航布局组件
npx shadcn@latest add tabs dropdown-menu popover scroll-area -y

# 安装交互组件
npx shadcn@latest add dialog alert toast calendar -y
```

**安装后目录结构**：
```
src/components/ui/
├── button.tsx          # 按钮
├── badge.tsx           # 徽章
├── avatar.tsx          # 头像
├── separator.tsx       # 分隔符
├── skeleton.tsx        # 骨架屏
├── input.tsx           # 输入框
├── label.tsx           # 标签
├── select.tsx          # 选择器
├── textarea.tsx        # 多行文本
├── form.tsx            # 表单
├── table.tsx           # 表格
├── card.tsx            # 卡片
├── sonner.tsx          # Toast
├── tabs.tsx            # 标签页
├── dropdown-menu.tsx   # 下拉菜单
├── popover.tsx         # 弹出层
├── scroll-area.tsx     # 滚动区域
├── dialog.tsx          # 对话框
├── alert.tsx           # 警告框
└── toast.tsx           # 提示框
```

---

#### 2.4.3 查看可用组件列表

**查看 Shadcn 所有可用组件**：
```bash
# 访问官网查看完整列表
# https://ui.shadcn.com/docs/components

# 或在命令行查看帮助
npx shadcn@latest --help
```

**常用组件列表**：
- `accordion` - 手风琴
- `alert-dialog` - 确认对话框
- `aspect-ratio` - 宽高比
- `breadcrumb` - 面包屑
- `checkbox` - 复选框
- `collapsible` - 折叠面板
- `command` - 命令面板
- `context-menu` - 上下文菜单
- `data-table` - 数据表格
- `hover-card` - 悬浮卡片
- `menubar` - 菜单栏
- `navigation-menu` - 导航菜单
- `pagination` - 分页
- `progress` - 进度条
- `radio-group` - 单选框组
- `resizable` - 可调整大小
- `switch` - 开关
- `toggle` - 切换按钮
- `toggle-group` - 切换按钮组
- `tooltip` - 工具提示

---

#### 2.4.4 主题与样式定制

**主题风格选择**：

Shadcn UI 提供多种主题风格：

| 风格 | 说明 | 适用场景 |
|------|------|---------|
| `default` | 经典风格 | 通用后台系统 |
| `new-york` | 现代风格（推荐） | 现代化应用 |

**基色选择**：

| 基色 | 效果 | 适用场景 |
|------|------|---------|
| `neutral` | 中性灰 | 企业级应用（推荐） |
| `zinc` | 冷灰色 | 科技感应用 |
| `slate` | 石板灰 | 经典后台 |
| `gray` | 标准灰 | 通用场景 |
| `stone` | 暖灰色 | 温馨风格 |
| `blue` | 蓝色系 | 科技产品 |
| `red` | 红色系 | 品牌强调 |

**修改主题**：
```bash
# 重新运行初始化，选择不同主题
npx shadcn@latest init

# 或使用 CLI 配置
npx shadcn@latest config set style new-york
npx shadcn@latest config set baseColor neutral
```

**暗黑模式**：
Shadcn UI 默认支持暗黑模式，只需在 `tailwind.config.ts` 中启用：
```typescript
export default {
  darkMode: ["class"],  // 通过 class 控制暗黑模式
  // ...其他配置
}
```

---

#### 2.4.5 预览组件效果

安装完成后，建议创建一个简单的预览页面来检查组件效果：

**创建预览页面**：
```bash
# 编辑 src/app/page.tsx
```

**预览要点**：
1. 检查所有安装的组件是否能正常渲染
2. 测试交互式组件（Button、Select、Dialog 等）的点击效果
3. 验证样式变体（如 Button 的各种 variant）
4. 检查暗黑模式切换（如果实现了）

**如果组件无法交互**：
- 检查是否有控制台错误
- 确认 `"use client"` 是否正确添加
- 尝试简化代码排除冲突

---


### 2.5 初始化 OpenSpec

在项目根目录初始化 OpenSpec，创建规格文档目录结构。

```bash
# 初始化 OpenSpec（指定使用 opencode 工具）
openspec init --tools opencode
```

**输出**:
```
- Creating OpenSpec structure...
✓ OpenSpec structure created
- Setting up OpenCode...
✓ Setup complete for OpenCode

Created: OpenCode
5 skills and 5 commands in .opencode/
```

**生成的目录结构**:
```
.opencode/
├── skills/           # OpenSpec 技能
│   ├── propose.md    # /opsx:propose - 创建变更提案
│   ├── apply.md      # /opsx:apply - 执行实现
│   ├── validate.md   # /opsx:validate - 验证规范
│   ├── archive.md    # /opsx:archive - 归档规范
│   └── continue.md   # /opsx:continue - 继续开发
└── commands.md       # 可用命令列表
```

**openspec/ 目录** (后续使用):
```
openspec/
├── changes/          # 变更提案目录（按功能模块分）
│   └── {feature-name}/
│       ├── proposal.md
│       ├── specs/
│       │   └── spec.md
│       ├── design.md
│       └── tasks.md
└── archive/          # 已归档的规范
```

---

### 2.6 安装 Prisma 并配置 SQLite

Prisma 是类型安全的 ORM 工具，用于数据库访问。

```bash
# 安装 Prisma (开发依赖)
npm install -D prisma

# 安装 Prisma Client (运行时依赖)
npm install @prisma/client

# 安装 SQLite 适配器
npm install @prisma/adapter-libsql @libsql/client

# 初始化 Prisma (SQLite)
npx prisma init --datasource-provider sqlite
```

**生成的文件**:
- `prisma/schema.prisma` - 数据库 Schema 定义
- `prisma.config.ts` - Prisma 配置文件
- `.env` - 环境变量（包含 `DATABASE_URL`）

**定义数据模型** (`prisma/schema.prisma`):

```prisma
// This is your Prisma schema file
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
}

model Ticket {
  id          String   @id @default(cuid())
  title       String
  description String
  status      TicketStatus @default(PENDING)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@map("tickets")
}

enum TicketStatus {
  PENDING     // 待处理
  IN_PROGRESS // 处理中
  COMPLETED   // 已完成
}
```

**配置 Prisma** (`prisma.config.ts`):

```typescript
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
```

**执行数据库迁移**:

```bash
# 创建数据库并应用迁移
npx prisma migrate dev --name init

# 生成 Prisma Client
npx prisma generate
```

**输出**:
```
SQLite database dev.db created at file:./dev.db

Applying migration `20260610051857_init`

The following migration(s) have been created and applied from new schema changes:
prisma/migrations/
  └─ 20260610051857_init/
    └─ migration.sql

✔ Generated Prisma Client (v7.8.0) to ./node_modules/@prisma/client
```

**数据库文件位置**: `prisma/dev.db`

---

## 第三部分：组件预览与验证

### 3.1 创建组件演示页面

修改 `src/app/page.tsx`，创建一个展示所有已安装 Shadcn 组件的演示页面。

**文件路径**: `src/app/page.tsx`

**核心代码结构**:

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, ... } from "@/components/ui/dialog";
import { Select, ... } from "@/components/ui/select";
import { Table, ... } from "@/components/ui/table";

export default function Home() {
  // 组件展示代码...
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Button 组件展示 */}
      <section className="border rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4">Button 按钮组件</h2>
        <div className="flex gap-4 flex-wrap">
          <Button>默认按钮</Button>
          <Button variant="secondary">次要按钮</Button>
          {/* ... */}
        </div>
      </section>
      
      {/* 其他组件展示... */}
    </div>
  );
}
```

**完整代码**: 参考项目中的 `src/app/page.tsx` 文件。

---

### 3.2 启动开发服务器

```bash
# 启动 Next.js 开发服务器
npm run dev
```

**输出**:
```
▲ Next.js 16.2.9 (Turbopack)
- Local:         http://localhost:3000
- Network:       http://169.254.169.252:3000
✓ Ready in 385ms
```

**访问预览地址**: 
```
https://3000-xxxxxxx.monkeycode-ai.online
```

**预览内容**:
- Button 按钮（6 种变体）
- Badge 徽章（4 种变体）
- Input 输入框
- Label 标签
- Select 选择器
- Dialog 对话框
- Table 表格（工单列表示例）

---

## 第四部分：需求探索与提案

> **注意**: `/opsx:*` 是 OpenSpec 的 slash 命令，需要在支持 OpenSpec 的 AI 工具（如 Claude Code、Cursor、Windsurf）中使用。
> 
> 如果当前环境不支持 slash 命令，可以手动创建规格文档。

### 4.1 探索阶段 (Explore) - 手动梳理需求

在实际开发前，先明确 MVP 需求范围。

**需求梳理**:

1. **核心功能**:
   - 工单创建（标题、描述、优先级）
   - 工单列表展示（表格、分页）
   - 工单状态流转（待处理 → 处理中 → 已完成）
   - 筛选功能（按状态、优先级）

2. **数据模型**:
   - Ticket 实体：id, title, description, status, priority, createdAt, updatedAt
   - 状态枚举：PENDING, IN_PROGRESS, COMPLETED
   - 优先级枚举：LOW, MEDIUM, HIGH

3. **技术约束**:
   - 仅使用 Shadcn UI 组件
   - Next.js App Router API
   - Prisma + SQLite

---

### 4.2 创建变更提案 (手动方式)

需求明确后，手动创建变更提案目录和文档。

**创建目录结构**:

```bash
cd /workspace/ticket-system
mkdir -p openspec/changes/add-ticket-management/specs
```

**生成的目录结构**:
```
openspec/
└── changes/
    └── add-ticket-management/
        ├── proposal.md      # 业务价值说明
        ├── specs/
        │   └── spec.md      # 功能规格
        ├── design.md        # 技术设计
        └── tasks.md         # 任务清单
```

**使用 OpenSpec CLI（可选）**:

如果在支持的环境中，可以使用命令自动创建：

```bash
# 方式 1: 一步创建所有文档（推荐）
/opsx:propose add-ticket-management

# 方式 2: 分步创建（更可控）
/opsx:new add-ticket-management    # 创建目录
/opsx:continue                     # 创建 proposal.md
/opsx:continue                     # 创建 spec.md
/opsx:continue                     # 创建 design.md
/opsx:continue                     # 创建 tasks.md
```

**实际创建的文档**:
- [proposal.md](./openspec/changes/add-ticket-management/proposal.md) - 业务价值说明
- [specs/spec.md](./openspec/changes/add-ticket-management/specs/spec.md) - 功能规格
- [design.md](./openspec/changes/add-ticket-management/design.md) - 技术设计
- [tasks.md](./openspec/changes/add-ticket-management/tasks.md) - 任务清单

---

## 第五部分：编写规格文档

### 5.1 编写变更提案 (proposal.md)

**文件路径**: `openspec/changes/add-ticket-management/proposal.md`

**核心内容**:

1. **业务背景**: 描述当前问题和痛点
2. **业务价值**: 说明功能带来的价值
3. **开发范围**: 明确包含和不包含的功能
4. **技术约束**: UI、后端、数据库的技术选型
5. **成功标准**: 功能完成的验收标准
6. **风险与依赖**: 可能的技术风险

**关键决策**:
- MVP 只做基础 CRUD 和状态流转
- 不做权限管理、消息通知、统计分析
- 使用 Shadcn UI 组件，保持视觉一致性

**完整文档**: [proposal.md](./openspec/changes/add-ticket-management/proposal.md)

---

### 5.2 编写功能规格 (specs/spec.md)

**文件路径**: `openspec/changes/add-ticket-management/specs/spec.md`

**格式**: Requirement + Scenario

**核心需求**:

| 编号 | 需求 | 场景数 | 说明 |
|------|------|--------|------|
| Req 1 | 创建工单 | 3 | 成功创建、验证失败、标题超长 |
| Req 2 | 查看列表 | 3 | 空列表、有数据、分页 |
| Req 3 | 状态流转 | 3 | 正常流转、完成流转、非法拦截 |
| Req 4 | 工单筛选 | 4 | 按状态、按优先级、组合、清空 |
| Req 5 | 工单详情 | 2 | 查看详情、详情页更新状态 |

**Scenario 示例**:

```markdown
### Scenario 1.1: 成功创建工单（输入完整信息）

**前置条件**: 用户打开创建工单页面

**操作步骤**:
1. 用户在"标题"输入框输入："登录页面样式问题"
2. 用户在"描述"输入框输入："用户反馈登录按钮在移动端显示异常"
3. 用户在下拉框选择优先级："高"
4. 用户点击"提交"按钮

**预期结果**:
- 系统创建新工单
- 工单状态自动设置为"待处理"
- 系统显示成功提示："工单创建成功"
- 页面跳转到工单列表页
- 列表中显示新创建的工单
```

**完整文档**: [specs/spec.md](./openspec/changes/add-ticket-management/specs/spec.md)

---

### 5.3 编写技术设计 (design.md)

**文件路径**: `openspec/changes/add-ticket-management/design.md`

**核心内容**:

1. **数据库设计**: Prisma Schema、枚举类型、索引
2. **API 设计**: RESTful 接口定义（路径、Method、入参、出参）
3. **前端组件设计**: 组件结构、Props 定义、依赖关系
4. **状态机设计**: 状态流转规则、校验逻辑
5. **数据验证**: Zod Schema 定义
6. **错误处理**: 错误类型、统一响应格式
7. **文件清单**: 所有需要创建的文件列表

**API 接口列表**:

| 接口 | Method | 路径 | 功能 |
|------|--------|------|------|
| 获取列表 | GET | /api/tickets | 带分页和筛选 |
| 创建工单 | POST | /api/tickets | 验证并创建 |
| 获取详情 | GET | /api/tickets/:id | 查询单条 |
| 更新状态 | PATCH | /api/tickets/:id/status | 状态流转 |
| 更新工单 | PUT | /api/tickets/:id | 完整更新 |
| 删除工单 | DELETE | /api/tickets/:id | 删除 |

**状态流转规则**:

```typescript
const ALLOWED_TRANSITIONS = {
  PENDING: ['IN_PROGRESS'],
  IN_PROGRESS: ['COMPLETED'],
  COMPLETED: []  // 不允许再变更
};
```

**完整文档**: [design.md](./openspec/changes/add-ticket-management/design.md)

---

### 5.4 拆解任务清单 (tasks.md)

**文件路径**: `openspec/changes/add-ticket-management/tasks.md`

**任务拆解**:

采用分阶段、细粒度的任务拆解方式：

**阶段 1: 数据库与 API** (10 个任务)
- 1.1 更新 Prisma Schema
- 1.2 执行数据库迁移
- 1.3 创建数据类型定义
- 1.4 创建数据验证 Schema
- 1.5-1.10 实现 6 个 API 接口

**阶段 2: 基础组件** (4 个任务)
- 2.1 StatusBadge 组件
- 2.2 PriorityBadge 组件
- 2.3 TicketFilters 组件
- 2.4 TicketTable 组件

**阶段 3: 页面实现** (3 个任务)
- 3.1 工单列表页
- 3.2 工单详情页
- 3.3 创建工单页

**阶段 4: 表单组件** (1 个任务)
- 4.1 CreateTicketForm 组件

**阶段 5: 集成与测试** (4 个任务)
- 5.1-5.4 集成、导航、测试、代码审查

**任务依赖关系图**:

```
阶段 1: 数据库与 API
├── 1.1 → 1.2 (先 Schema 再迁移)
└── 1.4 → 1.5-1.10 (验证用于 API)

阶段 2: 基础组件
└── 2.4 → 2.1, 2.2 (表格依赖徽章)

阶段 3: 页面实现
├── 3.1 → 2.3, 2.4 (列表依赖筛选和表格)
└── 3.3 → 阶段 4 (创建页依赖表单)

阶段 4: 表单组件
└── 独立

阶段 5: 集成测试
└── 所有前置任务完成后
```

**建议执行顺序**:

1. 第一批：数据库与 API (1.1 → 1.8)
2. 第二批：基础组件 (2.1 → 2.4)
3. 第三批：表单与页面 (4.1 → 3.3 → 3.1 → 3.2)
4. 第四批：集成测试 (5.1 → 5.4)

**完整文档**: [tasks.md](./openspec/changes/add-ticket-management/tasks.md)
请帮我生成 proposal.md。
说明本次开发"工单管理模块"的业务价值。
明确本次开发的边界：只做基础的 CRUD 和状态流转，不做权限管理和消息通知。
```

**文档结构**:
```markdown
# 工单管理模块提案

## 业务价值
- 提升工单处理效率
- 实现工单流转可视化
- 降低沟通成本

## 开发边界
- 包含：工单 CRUD、状态流转、列表筛选
- 不包含：权限管理、消息通知、报表统计
```

---

### 5.2 编写功能规格 (specs/spec.md)

采用 "Requirement + Scenario" 格式。

**提示词示例**:
```
请帮我生成 spec.md。
采用 "Requirement + Scenario" 的格式。
至少包含以下场景：
1. 成功创建一个新工单（输入完整信息）。
2. 创建工单失败（必填项为空）。
3. 成功将工单状态从"待处理"流转到"处理中"。
4. 非法状态流转（例如从"已完成"退回"待处理"）应被拦截。
```

**文档结构**:
```markdown
# 功能规格说明

## Requirement 1: 创建工单
- Scenario 1.1: 成功创建
- Scenario 1.2: 验证失败

## Requirement 2: 状态流转
- Scenario 2.1: 正常流转
- Scenario 2.2: 非法流转拦截
```

---

### 5.3 编写技术设计 (design.md)

**提示词示例**:
```
请帮我生成 design.md。
1. 设计工单表 (tickets) 的数据库 Schema（使用 Prisma 格式）。
2. 规划前后端 RESTful API 接口（路径、Method、入参、出参）。
3. 说明状态机流转的校验逻辑应该放在哪一层（Service 层）。
```

**文档结构**:
```markdown
# 技术设计文档

## 数据库设计
### Ticket 模型
```prisma
model Ticket {
  id          String   @id @default(cuid())
  // ...
}
```

## API 设计
| 接口 | Method | 路径 | 描述 |
|------|--------|------|------|
| 创建工单 | POST | /api/tickets | 创建新工单 |
| 获取列表 | GET | /api/tickets | 获取工单列表 |
| 更新状态 | PATCH | /api/tickets/:id/status | 更新工单状态 |

## 状态机设计
PENDING → IN_PROGRESS → COMPLETED
```

---

### 5.4 拆解任务清单 (tasks.md)

**提示词示例**:
```
请帮我生成 tasks.md。
将上述设计拆解为 AI 可执行的细粒度任务，按依赖顺序排列。
```

**文档结构**:
```markdown
# 任务清单

- [ ] 1. 创建 Prisma Schema 并执行数据库迁移。
- [ ] 2. 实现后端创建工单的 API 接口及状态校验逻辑。
- [ ] 3. 基于 Shadcn Table 和 Badge 封装工单列表组件。
- [ ] 4. 实现创建工单的表单弹窗（使用 Shadcn Dialog 和 Form）。
- [ ] 5. 实现工单状态流转功能。
- [ ] 6. 实现筛选功能（按状态、时间）。
```

---

## 第六部分：验证与执行

### 6.1 验证规范完整性

在开始编写代码前，检查规格文档是否完整。

**检查清单**:

- [ ] proposal.md 是否包含业务价值、开发范围、成功标准？
- [ ] spec.md 是否包含所有需求和场景？
- [ ] design.md 是否包含数据库、API、组件设计？
- [ ] tasks.md 是否拆解为可执行的细粒度任务？
- [ ] 任务依赖关系是否清晰？

**验证方法**:

1. 自我审查：逐一遍历文档
2. 同伴审查：让他人阅读并提出问题
3. AI 审查：让 AI 检查是否有遗漏

**如果使用 OpenSpec CLI**:

```bash
# 验证规范完整性
/opsx:validate
```

---

### 6.2 执行实现 (Apply)

确认规格文档完整后，按照任务清单开始实现。

**执行方式**:

**方式 1: 使用 OpenSpec CLI（推荐）**

```bash
# 开始执行
/opsx:apply add-ticket-management

# 提示词：
# 请严格按照 tasks.md 中的任务清单顺序执行。
# 在执行任务 3 和 4 时，必须导入并使用 `@/components/ui` 下的 Shadcn 组件。
# 每完成一个任务，请停下来等我确认后再继续下一个。
```

**方式 2: 手动执行**

按照 tasks.md 中的任务顺序，逐个完成：

```bash
# 阶段 1: 数据库与 API
# 1.1 更新 Prisma Schema
# 编辑 prisma/schema.prisma，添加 Priority 枚举

# 1.2 执行迁移
npx prisma migrate dev --name add-ticket-model
npx prisma generate

# 1.3-1.4 创建类型和验证
# 创建 src/lib/types/ticket.ts
# 创建 src/lib/validations/ticket.ts

# 1.5-1.10 实现 API
# 创建 src/app/api/tickets/ 目录下的所有路由

# 阶段 2: 基础组件
# 2.1-2.4 创建组件
# 创建 src/components/tickets/ 目录下的所有组件

# 阶段 3: 页面实现
# 3.1-3.3 创建页面
# 创建 src/app/tickets/ 目录下的所有页面

# 阶段 4: 表单组件
# 4.1 创建表单组件

# 阶段 5: 集成与测试
# 5.1-5.4 集成测试
```

**执行注意事项**:

1. **严格按顺序执行**: 任务之间有依赖关系，不要跳步
2. **每完成一个任务检查一次**: 确保 TypeScript 编译通过
3. **及时提交**: 每个阶段完成后进行一次 git 提交
4. **遇到问题先查规格**: design.md 中应该有答案

---

### 6.3 验证实现

实现完成后，进行验证。

**验证清单**:

- [ ] 所有 API 接口都能正常工作
- [ ] 前端页面能正常加载
- [ ] 创建工单功能正常
- [ ] 状态流转符合预期（不能逆向）
- [ ] 筛选功能生效
- [ ] ESLint 检查通过
- [ ] TypeScript 编译无错误

**手动测试流程**:

1. 访问 `/tickets` 查看列表（空状态）
2. 点击"创建工单"，填写表单并提交
3. 验证列表显示新工单
4. 点击状态 Badge，将"待处理"改为"处理中"
5. 再次点击，将"处理中"改为"已完成"
6. 验证"已完成"状态不能回退
7. 测试筛选功能（按状态、按优先级）
8. 测试分页功能（创建 15 条以上数据）

**如果使用 OpenSpec CLI**:

```bash
# 验证实现是否符合规格
/opsx:verify add-ticket-management
```

---

### 6.4 归档规范 (Archive)

开发完成并验证通过后，将规范归档。

**归档的作用**:
- 保存完整的开发记录
- 作为后续开发的参考
- 形成团队知识库

**如果使用 OpenSpec CLI**:

```bash
# 归档规范
/opsx:archive add-ticket-management
```

**归档后的目录结构**:

```
openspec/
└── changes/
    └── archive/
        └── 2026-06-10-add-ticket-management/
            ├── proposal.md
            ├── specs/
            │   └── spec.md
            ├── design.md
            └── tasks.md
```

**手动归档**:

```bash
# 创建归档目录
mkdir -p openspec/changes/archive/2026-06-10-add-ticket-management

# 移动文件
mv openspec/changes/add-ticket-management openspec/changes/archive/2026-06-10-add-ticket-management
```

**归档后的工作**:
1. 提交所有代码到 git
2. 更新项目文档
3. 准备下一个功能的开发

---

## 附录

### A. 项目目录结构

```
ticket-system/
├── .opencode/                 # OpenSpec 配置
│   ├── skills/                # 技能定义
│   └── commands.md            # 命令列表
├── openspec/                  # 规格文档
│   ├── changes/               # 进行中的变更
│   └── archive/               # 已归档的规范
├── prisma/
│   ├── schema.prisma          # 数据库 Schema
│   ├── migrations/            # 数据库迁移
│   └── dev.db                 # SQLite 数据库
├── src/
│   ├── app/
│   │   ├── page.tsx           # 首页
│   │   ├── layout.tsx         # 布局
│   │   └── globals.css        # 全局样式
│   ├── components/
│   │   └── ui/                # Shadcn UI 组件
│   │       ├── button.tsx
│   │       ├── input.tsx
│   │       └── ...
│   └── lib/
│       └── utils.ts           # 工具函数
├── components.json            # Shadcn 配置
├── prisma.config.ts           # Prisma 配置
├── next.config.ts             # Next.js 配置
├── tailwind.config.ts         # Tailwind 配置
├── tsconfig.json              # TypeScript 配置
├── package.json               # 项目依赖
└── .env                       # 环境变量
```

---

### B. 常用命令速查

#### OpenSpec 命令
```bash
/opsx:explore                 # 探索需求
/opsx:propose "功能描述"       # 创建变更提案
/opsx:new <change-name>       # 创建新变更分支
/opsx:validate                # 验证规范完整性
/opsx:apply                   # 执行实现
/opsx:archive <change-name>   # 归档规范
/opsx:continue                # 继续开发
```

#### Shadcn 命令
```bash
npx shadcn@latest init        # 初始化配置
npx shadcn@latest add <组件>   # 安装组件
npx shadcn@latest diff        # 查看差异
```

#### Prisma 命令
```bash
npx prisma init               # 初始化 Prisma
npx prisma migrate dev        # 开发环境迁移
npx prisma generate           # 生成 Client
npx prisma studio             # 数据库可视化
```

#### Next.js 命令
```bash
npm run dev                   # 开发服务器
npm run build                 # 生产构建
npm run start                 # 启动生产服务器
npm run lint                  # 代码检查
```

---

### C. AI 行为约束

在项目备忘录中记录 AI 编码规范：

**文件**: `.openspec/AGENTS.md` (或 `.opencode/AGENTS.md`)

```markdown
# AI 行为约束 (Agent Guidelines)

## 编码规范
- 使用 TypeScript 严格模式，禁止使用 `any`。
- 组件采用函数式声明，优先使用命名导出。
- 样式类名必须使用 Tailwind CSS，禁止写内联 style。

## 开发流程约束
- 在生成任何 UI 代码前，必须先查阅 `src/components/ui` 目录，确认是否有可复用的 Shadcn 组件。
- 如果现有组件不满足需求，必须先修改基础组件，而不是在业务代码中硬编码样式。
- 每次生成代码后，必须确保代码符合 ESLint 规范。

## UI 规范
- 所有前端页面必须且只能使用 `@/components/ui` 下的 Shadcn 组件进行组合。
- 严禁引入 Ant Design、MUI 等其他 UI 库。
- 布局使用 Flexbox 和 Grid，保持响应式设计。
```

---

### D. 技术栈版本

| 技术 | 版本 | 安装命令 |
|------|------|---------|
| Node.js | v22.x | - |
| Next.js | 16.2.9 | `npx create-next-app@latest` |
| TypeScript | 5.x | (包含在 Next.js 中) |
| Tailwind CSS | 4.x | (包含在 Next.js 模板中) |
| Shadcn UI | latest | `npx shadcn@latest init` |
| OpenSpec | 1.4.1+ | `npm install -g @fission-ai/openspec@latest` |
| Prisma | 7.8.0 | `npm install -D prisma` |
| SQLite | - | `npm install @prisma/adapter-libsql` |

---

### E. 故障排查

#### OpenSpec 安装问题
```bash
# 如果安装失败，检查 Node.js 版本
node --version  # 需要 >= 20.19.0

# 清理 npm 缓存
npm cache clean --force

# 重新安装
npm install -g @fission-ai/openspec@latest
```

#### Prisma 迁移问题
```bash
# 如果迁移失败，重置数据库
npx prisma migrate reset

# 检查 SQLite 数据库文件
ls -la prisma/dev.db
```

#### Shadcn 组件安装问题
```bash
# 检查 components.json 配置
cat components.json

# 重新初始化
npx shadcn@latest init -d
```

---

**教程持续更新中...** 📝

下一次更新将记录第四到第六部分的实际操作过程和输出结果。
