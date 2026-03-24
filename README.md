# yukin-builder-demo

一个基于 Vue 3 + TypeScript 的无代码/低代码平台构建器项目（实践）。

## 项目概述

**yukin vBuilder** 是一个可视化无代码平台，允许用户通过拖拽和配置的方式构建应用，而无需编写代码。

## 技术架构

- **前端框架**: Vue 3 + TypeScript + Vite
- **包管理**: pnpm workspace (Monorepo 架构)
- **构建工具**: Turbo
- **测试框架**: Playwright
- **路由**: Vue Router 4
- **图标库**: @icon-park/vue-next

## 核心功能模块

### 1. 物料系统

项目定义了8种可复用的组件物料：

- **Quote**: 引用块
- **Notes**: 笔记块（支持富文本）
- **Hero Title**: 标题块（支持左/中/右对齐）
- **Image**: 图片块
- **View**: 视图块（数据表格）
- **Charts**: 图表块（支持 ECharts）
- **Button**: 按钮块
- **Form**: 表单块

每种物料都有：
- 唯一 ID（使用 nanoid 生成）
- 类型标识
- 标签和图标
- 默认属性配置

### 2. 三大核心视图

#### Data Source（数据源）
- 管理应用的数据源配置

#### Layout（布局）
- 页面布局编辑器
- 支持拖拽添加物料
- 可视化配置页面结构
- 支持远程加载组件（从 API 动态加载）

#### Actions（动作流）
- 配置应用的行为逻辑
- 支持动作流的编辑和管理

### 3. 导航系统

- 顶部导航栏，包含三个主要模块的切换
- 应用菜单按钮
- 发布功能入口
- 响应式设计，支持激活状态高亮

### 4. 远程组件加载

- 支持从远程 API 动态加载组件内容
- 使用 Vue 的 `h` 函数将内容转换为虚拟 DOM
- 支持异步组件加载

## 项目结构

```
apps/
├── builder/          # 主应用（无代码构建器）
│   ├── src/
│   │   ├── components/   # 组件（Navigator 导航组件）
│   │   ├── views/        # 页面视图
│   │   ├── types/        # 类型定义
│   │   ├── constants/    # 常量（物料元数据）
│   │   └── utils/        # 工具函数
│   └── package.json
├── playwright/        # E2E 测试
│   └── tests/         # 测试用例
packages/
├── hooks/            # 共享 Hooks
└── eslint/           # ESLint 配置
```

## 开发工具集成

- **代码质量**: ESLint + Stylelint + Cspell（拼写检查）
- **Git 工作流**: Husky + Commitlint + Commitizen
- **格式化**: Prettier
- **自动化测试**: Playwright E2E 测试

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
# 启动 builder 应用
pnpm dev:builder

# 或使用 turbo 启动所有应用
pnpm dev
```

### 构建

```bash
# 构建所有包
pnpm build

# 仅构建 hooks 包
pnpm build:hooks
```

### 代码检查

```bash
# ESLint 检查并自动修复
pnpm lint

# 样式检查
pnpm lint:style

# 拼写检查
pnpm spellcheck
```

### 提交代码

```bash
# 使用 commitizen 提交
pnpm commit
```

## 特色功能

1. **Monorepo 架构**: 使用 pnpm workspace 管理多个包和应用
2. **类型安全**: 全面的 TypeScript 类型定义
3. **组件化设计**: 高度模块化的组件系统
4. **远程加载**: 支持动态加载远程组件
5. **可视化编辑**: 提供直观的拖拽式界面

## 应用场景

这个项目适合用于：
- 快速构建企业内部应用
- 无代码/低代码平台开发
- 可视化页面构建器
- 模板化应用生成

## License

ISC

## Author

Heyi - 妙码学院
