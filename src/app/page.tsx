"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";

type TabType = "basic" | "form" | "data" | "layout";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("basic");
  const priority = useState<string>("medium")[0];
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
    toast.success("提交成功！");
  };

  const handleNavigate = () => {
    window.location.href = "/tickets";
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high": return <Badge variant="destructive">高</Badge>;
      case "medium": return <Badge>中</Badge>;
      case "low": return <Badge variant="outline">低</Badge>;
      default: return <Badge>未知</Badge>;
    }
  };

  const showToast = () => {
    toast.success("操作成功！", { description: "工单已创建完成" });
  };

  const tabs = [
    { id: "basic" as TabType, label: "基础组件" },
    { id: "form" as TabType, label: "表单组件" },
    { id: "data" as TabType, label: "数据展示" },
    { id: "layout" as TabType, label: "布局组件" },
  ];

  const demoTickets = [
    { id: "1", title: "测试工单", status: "PENDING", priority: "HIGH", createdAt: new Date() },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING": return <Badge variant="secondary">待处理</Badge>;
      case "IN_PROGRESS": return <Badge>处理中</Badge>;
      case "COMPLETED": return <Badge variant="outline">已完成</Badge>;
      default: return <Badge>未知</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 font-sans">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarFallback>TS</AvatarFallback>
            </Avatar>
            <span className="font-bold text-lg">工单系统</span>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button variant="ghost" className="h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">管理员</p>
                  <p className="text-xs text-muted-foreground">admin@example.com</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>个人中心</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">退出登录</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <div className="container mx-auto py-8 px-4 max-w-7xl">
        {/* 页面标题 */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Shadcn UI 组件预览</h1>
            <p className="text-muted-foreground mt-1">工单系统基础组件库展示</p>
          </div>
          <Button onClick={showToast}>显示 Toast 提示</Button>
        </div>

        {/* 自定义 Tabs - 使用按钮实现 */}
        <div className="mb-6">
          <div className="inline-flex h-10 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${
                  activeTab === tab.id
                    ? "bg-background text-foreground shadow-sm"
                    : "hover:bg-background/50 hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 内容 */}
        {activeTab === "basic" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Button 按钮组件</CardTitle>
                <CardDescription>多种变体和尺寸的按钮</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-4">
                  <Button>默认按钮</Button>
                  <Button variant="secondary">次要按钮</Button>
                  <Button variant="destructive">危险按钮</Button>
                  <Button variant="outline">边框按钮</Button>
                  <Button variant="ghost">幽灵按钮</Button>
                  <Button variant="link">链接按钮</Button>
                </div>
                <Separator />
                <div className="flex flex-wrap gap-4 items-center">
                  <Button size="lg">大按钮</Button>
                  <Button size="default">默认尺寸</Button>
                  <Button size="sm">小按钮</Button>
                  <Button size="icon" variant="outline">📷</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Badge 徽章组件</CardTitle>
                <CardDescription>用于状态、优先级等标记</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  <Badge>默认徽章</Badge>
                  <Badge variant="secondary">次要徽章</Badge>
                  <Badge variant="destructive">危险徽章</Badge>
                  <Badge variant="outline">边框徽章</Badge>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground w-20">待处理</span>
                    <Badge variant="secondary">待处理</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground w-20">处理中</span>
                    <Badge variant="default">处理中</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground w-20">已完成</span>
                    <Badge variant="outline">已完成</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Avatar 头像组件</CardTitle>
                <CardDescription>用户头像展示，支持降级</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-6">
                  <Avatar className="h-16 w-16"><AvatarFallback>SC</AvatarFallback></Avatar>
                  <Avatar className="h-12 w-12"><AvatarFallback>U</AvatarFallback></Avatar>
                  <Avatar className="h-8 w-8"><AvatarFallback>XS</AvatarFallback></Avatar>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "form" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Input 输入框组件</CardTitle>
                <CardDescription>文本输入、密码输入等</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 max-w-md">
                <div className="space-y-2">
                  <Label htmlFor="email">邮箱</Label>
                  <Input id="email" type="email" placeholder="name@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">密码</Label>
                  <Input id="password" type="password" placeholder="••••••••" />
                </div>
                <div className="space-y-2">
                  <Label>禁用输入</Label>
                  <Input disabled placeholder="禁用状态" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Textarea 多行文本输入</CardTitle>
                <CardDescription>适用于描述、评论等长文本输入</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 max-w-md">
                <div className="space-y-2">
                  <Label htmlFor="description">描述</Label>
                  <Textarea id="description" placeholder="请输入描述内容..." className="min-h-[100px]" />
                </div>
                <div className="space-y-2">
                  <Label>禁用文本域</Label>
                  <Textarea disabled placeholder="禁用状态" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Select 选择器组件</CardTitle>
                <CardDescription>下拉选择、单选</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 max-w-md">
                <div className="space-y-2">
                  <Label>优先级</Label>
                  <Select value={priority} onValueChange={(v) => v && setPriority(v)}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="选择优先级" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">低</SelectItem>
                      <SelectItem value="medium">中</SelectItem>
                      <SelectItem value="high">高</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">当前选择：<Badge>{priority}</Badge></p>
                </div>
                <div className="space-y-2">
                  <Label>状态</Label>
                  <Select defaultValue="pending">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="选择状态" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">待处理</SelectItem>
                      <SelectItem value="in_progress">处理中</SelectItem>
                      <SelectItem value="completed">已完成</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Dialog 对话框组件</CardTitle>
                <CardDescription>模态弹窗、表单提交</CardDescription>
              </CardHeader>
              <CardContent>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                  <DialogTrigger>
                    <Button>打开创建工单对话框</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[525px]">
                    <DialogHeader>
                      <DialogTitle>创建新工单</DialogTitle>
                      <DialogDescription>请填写工单信息，点击保存即可创建。</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="dialog-title">标题</Label>
                        <Input id="dialog-title" placeholder="请输入工单标题" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="dialog-desc">描述</Label>
                        <Textarea id="dialog-desc" placeholder="请输入工单详细描述" className="min-h-[100px]" />
                      </div>
                      <div className="grid gap-2">
                        <Label>优先级</Label>
                        <Select defaultValue="medium">
                          <SelectTrigger>
                            <SelectValue placeholder="选择优先级" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">低</SelectItem>
                            <SelectItem value="medium">中</SelectItem>
                            <SelectItem value="high">高</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsOpen(false)}>取消</Button>
                      <Button onClick={() => { setIsOpen(false); showToast(); }}>保存</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "data" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Table 表格组件</CardTitle>
                    <CardDescription>工单列表示例（含用户头像）</CardDescription>
                  </div>
                  <Button onClick={() => setIsOpen(true)}>创建工单</Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[80px]">ID</TableHead>
                      <TableHead>标题</TableHead>
                      <TableHead>负责人</TableHead>
                      <TableHead>状态</TableHead>
                      <TableHead>优先级</TableHead>
                      <TableHead className="text-right">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {demoTickets.map((ticket) => (
                      <TableRow key={ticket.id}>
                        <TableCell className="font-medium">#{ticket.id}</TableCell>
                        <TableCell className="font-medium">{ticket.title}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6"><AvatarFallback>{ticket.assignee[0]}</AvatarFallback></Avatar>
                            <span>{ticket.assignee}</span>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                        <TableCell>{getPriorityBadge(ticket.priority)}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger>
                              <Button variant="ghost" size="sm">···</Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>操作</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>查看详情</DropdownMenuItem>
                              <DropdownMenuItem>编辑</DropdownMenuItem>
                              <DropdownMenuItem>变更状态</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive">删除</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>共 {demoTickets.length} 条记录</span>
                  <Separator orientation="vertical" className="h-4 mx-2" />
                  <span>第 1 页</span>
                </div>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Skeleton 骨架屏组件</CardTitle>
                <CardDescription>数据加载时的占位效果</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                </div>
                <Separator className="my-4" />
                <div className="space-y-2">
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                    <Skeleton className="h-8 w-20" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "layout" && (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>待处理工单</CardTitle>
                  <CardDescription>当前待处理的工单数量</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">12</div>
                  <p className="text-sm text-muted-foreground mt-2">比上周 +2</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">查看详情</Button>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>处理中</CardTitle>
                  <CardDescription>正在进行中的工单</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">8</div>
                  <p className="text-sm text-muted-foreground mt-2">比上周 -1</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">查看详情</Button>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>已完成</CardTitle>
                  <CardDescription>本周已完成的工单</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">24</div>
                  <p className="text-sm text-muted-foreground mt-2">比上周 +5</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">查看详情</Button>
                </CardFooter>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Separator 分隔符组件</CardTitle>
                <CardDescription>用于内容分组和视觉分隔</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold">第一部分</h3>
                  <p className="text-sm text-muted-foreground mt-1">这是第一部分的内容，介绍基础知识。</p>
                </div>
                <Separator />
                <div>
                  <h3 className="text-lg font-semibold">第二部分</h3>
                  <p className="text-sm text-muted-foreground mt-1">这是第二部分的内容，深入讲解高级用法。</p>
                </div>
                <Separator />
                <div>
                  <h3 className="text-lg font-semibold">第三部分</h3>
                  <p className="text-sm text-muted-foreground mt-1">这是第三部分的内容，实战案例分析。</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* 组件清单 */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>已安装的 Shadcn UI 组件</CardTitle>
            <CardDescription>当前项目可用的所有组件</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {[
                { name: 'Button', icon: '🔘' }, { name: 'Input', icon: '✏️' },
                { name: 'Label', icon: '🏷️' }, { name: 'Badge', icon: '📛' },
                { name: 'Select', icon: '📋' }, { name: 'Dialog', icon: '🪟' },
                { name: 'Table', icon: '📊' }, { name: 'Card', icon: '📇' },
                { name: 'Textarea', icon: '📝' }, { name: 'DropdownMenu', icon: '📜' },
                { name: 'Avatar', icon: '👤' }, { name: 'Separator', icon: '➖' },
                { name: 'Skeleton', icon: '💀' }, { name: 'Sonner', icon: '🔔' },
                { name: 'Popover', icon: '💬' }, { name: 'ScrollArea', icon: '📜' },
                { name: 'Calendar', icon: '📅' },
              ].map((component) => (
                <div key={component.name} className="flex items-center gap-2 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                  <span className="text-xl">{component.icon}</span>
                  <span className="text-sm font-medium">{component.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 工单系统入口 */}
        <Card className="mt-8 border-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              🎫 工单管理系统
            </CardTitle>
            <CardDescription>
              完整的工单管理功能，包括创建、查看、更新和删除工单
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">功能特性</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 工单列表与筛选</li>
                  <li>• 优先级管理（低/中/高）</li>
                  <li>• 状态流转（待处理→处理中→已完成）</li>
                </ul>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">技术栈</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Next.js 16 App Router</li>
                  <li>• Prisma 7 + SQLite</li>
                  <li>• Shadcn UI + Tailwind</li>
                </ul>
              </div>
              <div className="p-4 border rounded-lg flex flex-col justify-center">
                <Button onClick={handleNavigate} className="w-full">
                  进入工单系统
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
