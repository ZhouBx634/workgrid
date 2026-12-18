# WorkGrid 架构说明

## 目标

WorkGrid 是浏览器端的单用户工作排期应用。核心数据继续使用同一份 `Task[]` 文档，以保证本机存储、备份、云同步和旧版本迁移的一致性。

## 分层

### 展示层

`src/App.tsx` 负责页面编排、React 状态和浏览器事件。`src/components` 负责可复用的表单、计划、同步和日历辅助界面。展示层不直接定义数据迁移规则。

### 应用层

`src/app` 保存 WorkGrid 壳层使用的显示配置和输入转换。这里的函数没有浏览器副作用，可以被组件和测试共同使用。

### 领域层

`src/domain` 保存排期和状态变更规则。`taskCommands.ts` 提供创建、排期、移回待安排、状态切换和移动到指定日期等纯函数。它不访问 React、localStorage 或 Supabase。

### 数据与集成层

根目录下的 `storage.ts`、`backup.ts`、`cloudData.ts`、`cloudRecovery.ts`、`courseImport.ts`、`plans.ts` 和 `calendar.ts` 负责数据持久化、迁移、云同步、课表导入及日历计算。它们通过 `types.ts` 共享稳定的数据契约。

## 变更约束

- `Task` 字段改动必须同时更新迁移、备份、云同步和对应测试。
- 组件可以调用领域函数，领域函数不能反向依赖组件或浏览器 API。
- 新的浏览器副作用放在 `App.tsx` 或明确的集成模块中，并保留失败后的数据恢复行为。
- 用户可见行为需要 focused test、`npm test`、`npm run typecheck`、`npm run lint`、生产构建和 Playwright 回归。

## 渐进式拆分计划

当前版本先完成配置与任务命令的纯函数抽取，保持页面行为和存储格式不变。后续可按风险拆出 `calendar`、`plans`、`sync` 特性 hooks，再将 `App.tsx` 收敛为页面编排器。每次拆分都必须保持 `Task[]` 契约和已有回归测试。
