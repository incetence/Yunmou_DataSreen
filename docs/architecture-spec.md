# Spec: YunmouScreen / 云眸数据大屏

## Objective
云眸数据大屏是一个纯前端可视化项目，面向中文使用者，核心目标是以模块化方式交付可维护、可测试、可扩展的数据大屏系统。

项目首期使用 Mock 数据完成业务演示，后期需要在不改动页面组件主体逻辑的前提下平滑切换真实 API。

成功标准：
- 页面文案全部使用中文。
- 所有业务能力通过模块拆分实现，禁止将主要逻辑堆在单文件中。
- 具备完整的测试基础设施、日志系统、开发指令系统。
- 具备统一的数据访问层，支持 `mock` 与 `real` 两种模式切换。

## Tech Stack
- `Vue 3`
- `TypeScript`
- `Vite`
- `Pinia`
- `Vue Router`
- `ECharts + vue-echarts`
- `MSW`
- `Vitest + Vue Test Utils`
- `Playwright`
- `ESLint + Prettier`
- `Husky + lint-staged + commitlint`

## Commands
- 开发：`pnpm dev`
- Mock 开发：`pnpm dev:mock`
- 构建：`pnpm build`
- 预览：`pnpm preview`
- 类型检查：`pnpm typecheck`
- 代码检查：`pnpm lint`
- 单元测试：`pnpm test`
- 覆盖率测试：`pnpm test:coverage`
- E2E 测试：`pnpm test:e2e`
- 生成业务模块：`pnpm gen:module 模块名`
- 生成图表组件：`pnpm gen:chart 图表名`

## Project Structure
```text
docs/                     架构与规范文档
tasks/                    计划与任务拆分
public/                   静态资源
scripts/                  生成脚本与开发指令脚本
src/
  app/                    应用启动与初始化
  components/             跨模块共享组件
  config/                 环境与应用配置
  layouts/                布局组件
  mocks/                  Mock 数据与 MSW 处理器
  modules/                业务模块目录
    dashboard/            总览大屏模块
      components/         模块私有组件
      services/           模块私有服务
      stores/             模块私有状态
      types/              模块私有类型
      tests/              模块私有测试
  router/                 路由
  services/
    api/                  业务 API 聚合
    http/                 HTTP 客户端与拦截逻辑
  stores/                 全局状态
  styles/                 全局样式与主题
  tests/                  全局测试辅助
  utils/                  通用工具
e2e/                      端到端测试
```

## Code Style
```ts
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("zh-CN").format(value);
}
```

约定：
- 组件文件使用 `PascalCase`，工具函数使用 `camelCase`。
- 页面文案统一从中文常量或配置中读取，避免散落硬编码。
- 模块内逻辑优先内聚在 `modules/<name>` 下，共享逻辑才上提到 `src/components` 或 `src/utils`。
- 页面组件不直接调用 `fetch`，必须通过 `services/api` 或模块 service。

## Testing Strategy
- 单元测试：覆盖工具函数、状态管理、服务层转换逻辑。
- 集成测试：覆盖页面模块渲染与核心交互。
- E2E 测试：覆盖首页加载、指标展示、模块切换等关键路径。
- 目标：新增核心逻辑必须附带测试；后续覆盖率目标不低于 `80%`。

## Boundaries
- Always:
  - 保持模块化目录结构。
  - 新增行为时同步补充测试。
  - 页面数据请求统一经过 `services/http/client.ts`。
  - 日志统一使用 `logger`，禁止直接散落 `console.log`。
- Ask first:
  - 引入新的重量级可视化依赖。
  - 调整测试框架或 CI 策略。
  - 改动公共目录结构。
- Never:
  - 把多个业务模块的逻辑堆入单个页面文件。
  - 在组件内部写死未来真实接口地址。
  - 提交密钥、账号或敏感配置。

## Success Criteria
- 本地可启动标准化 Vue 3 前端工程。
- 首页展示云眸数据大屏示例页面，包含中文标题、指标卡、图表区域。
- 支持 `mock` 与 `real` 模式切换。
- 具备日志封装、测试样例、代码生成指令样例。

## Open Questions
- 后续真实 API 的鉴权方式尚未确定，当前仅预留请求头与基地址扩展位。
- 首期视觉风格以企业科技大屏为基准，后续可以再做品牌化增强。
