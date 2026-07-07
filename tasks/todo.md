- [x] Task: 建立项目规范文档
  - Acceptance: 明确技术栈、目录规范、测试策略、命令体系
  - Verify: 检查 `docs/architecture-spec.md`
  - Files: `docs/architecture-spec.md`

- [ ] Task: 搭建 Vue 3 + TypeScript + Vite 项目骨架
  - Acceptance: 具备可启动的基础工程文件和应用入口
  - Verify: `pnpm dev`
  - Files: `package.json`, `vite.config.ts`, `src/*`

- [ ] Task: 接入 mock/API 切换与日志系统
  - Acceptance: 支持根据环境变量切换数据模式，并统一输出日志
  - Verify: `pnpm dev:mock`
  - Files: `src/config/*`, `src/mocks/*`, `src/utils/logger.ts`

- [ ] Task: 建立测试与提交流程
  - Acceptance: 具备单元测试、E2E 配置、提交校验脚本
  - Verify: `pnpm test`, `pnpm test:e2e`
  - Files: `vitest.config.ts`, `playwright.config.ts`, `.husky/*`
