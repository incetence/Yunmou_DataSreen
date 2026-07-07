# YunmouScreen / 云眸数据大屏

`YunmouScreen` 是一个面向中文用户的数据大屏前端项目，采用 `Vue 3 + TypeScript + Vite` 技术栈构建，支持 `Mock` 数据演示、后续真实 `API` 平滑切换，以及适合会议室大屏和笔记本演示的多种显示模式。

当前版本已经包含：
- 单屏数据大屏布局
- 自动缩放与显示模式切换
- 浙江区域风格地图主舞台
- 多种 ECharts 可视化图表
- Mock / API 切换能力
- 测试、日志、提交规范和代码生成脚本

## 预览特性
- 中文界面展示，适合国内项目演示
- 支持 `智能适配 / 笔记本适配 / 演示模式`
- 模块化目录结构，便于后续按业务域扩展
- 内置总览、设备、预警等大屏展示模块骨架

## 技术栈
- `Vue 3`
- `TypeScript`
- `Vite`
- `Pinia`
- `Vue Router`
- `ECharts + vue-echarts`
- `MSW`
- `Vitest`
- `Playwright`
- `ESLint + Prettier`
- `Husky + lint-staged + commitlint`

## 快速开始

### 1. 安装依赖
```bash
corepack pnpm install
```

### 2. 启动开发环境
```bash
corepack pnpm dev
```

### 3. 启动 Mock 模式
```bash
corepack pnpm dev:mock
```

### 4. 生产预览
```bash
corepack pnpm build
corepack pnpm preview --host 127.0.0.1 --port 4173
```

## 常用命令
```bash
corepack pnpm dev
corepack pnpm dev:mock
corepack pnpm build
corepack pnpm preview
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm test:coverage
corepack pnpm test:e2e
corepack pnpm gen:module 模块名
corepack pnpm gen:chart 图表名
```

## 显示模式
项目顶部右侧提供显示模式切换：

- `智能适配`
  - 按当前窗口自动等比缩放，适合大多数开发预览场景
- `笔记本适配`
  - 在自动缩放基础上预留更安全的边距，适合笔记本内屏
- `演示模式`
  - 尽量占满可视区，适合投屏或大屏展示

切换结果会保存在浏览器本地，下次打开会自动沿用。

## 目录结构
```text
docs/                     架构与规范文档
tasks/                    计划与任务拆分
scripts/                  生成脚本
src/
  app/                    应用初始化
  components/             通用组件
  config/                 应用配置
  layouts/                大屏布局容器
  mocks/                  Mock 数据与处理器
  modules/                业务模块
    dashboard/            数据大屏主模块
  router/                 路由
  services/               API 与 HTTP 封装
  styles/                 全局样式
  tests/                  测试基础设施
  utils/                  工具函数
e2e/                      端到端测试
```

## Mock 与 API 切换
项目首期默认使用 Mock 数据，后续接入真实接口时无需重写页面组件。

环境变量示例：
```env
VITE_APP_TITLE=云眸数据大屏
VITE_API_BASE_URL=/api
VITE_API_MODE=mock
VITE_ENABLE_LOGGER=true
```

切换说明：
- `VITE_API_MODE=mock`：使用本地 Mock 数据
- `VITE_API_MODE=real`：请求真实接口

## 测试与质量保障
- 单元测试：`Vitest`
- 端到端测试：`Playwright`
- 代码检查：`ESLint + Prettier`
- 提交钩子：`Husky + lint-staged + commitlint`

已验证命令：
```bash
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
```

## 工程约定
- 所有界面文案使用中文
- 页面组件不直接调用 `fetch`
- 所有数据请求统一走 `services/http/client.ts`
- 日志统一走 `src/utils/logger.ts`
- 模块内逻辑优先收敛在 `src/modules/<模块名>` 目录下

## 当前大屏内容
- 顶部运行信息与显示模式切换
- 核心指标卡
- 告警走势折线图
- 设备类型环形图
- 场景覆盖强度柱状图
- 平台能力雷达图
- 浙江区域态势地图
- 实时联动事件列表

## 后续可扩展方向
- 接入真实浙江 `GeoJSON` 地图
- 接入后端 API 与权限体系
- 增加更多业务域子模块
- 增加配置台，实现低代码化大屏布局配置

## 项目名称
- 英文名：`YunmouScreen`
- 中文名：`云眸数据大屏`
