# Admin Dashboard Template

一个已经整理成“可直接二开”的通用后台模板，基于 Next.js App Router、Ant Design 6、React 19 和 Zustand。

这个仓库现在的目标很明确:

- 保留一个干净的后台骨架，而不是塞满某个具体业务
- 用配置驱动品牌、导航、页面文案，减少到处找文案和标题
- 用 `mock + services` 分层，让模板开箱能跑，也方便后续接真实 API
- 提供一组可复用的后台通用组件，适合继续扩页面

如果你准备把它接成真实项目，优先从 `src/config` 和 `src/services` 开始，而不是先拆页面。

## 适用场景

- 中后台 / 管理台 / 内部运营系统
- 需要登录、侧边栏、顶部栏、权限菜单、主题切换的项目
- 先做 UI 骨架，后接后端 API 的项目
- 团队内做“通用后台起手模板”或“多项目复用底座”

## 当前已经包含什么

- 登录页和本地 demo 登录流程
- Dashboard / Profile / Settings / CRUD Demo 四个基础页面
- Sidebar / Header / Footer 布局骨架
- Light / Dark 主题切换
- 顶部主题切换涟漪动效和 view transition 动画
- 本地持久化的登录态与偏好设置
- 配置驱动的品牌文案、导航结构、页面内容
- `mock` 数据层和 `services` 层拆分
- 基础 smoke test

## 技术栈

- Next.js 16.1.0
- React 19.2.3
- Ant Design 6.1.1
- Zustand 5
- Vitest 4
- TypeScript 5

## 快速开始

建议 Node.js 20 及以上，包管理器使用 `pnpm`。

```bash
pnpm install
pnpm dev
```

启动后访问:

```text
http://localhost:3000
```

常用命令:

```bash
pnpm dev
pnpm lint
pnpm test
pnpm build
```

## Demo 账号

默认账号定义在 `src/mock/auth.ts`:

- `admin / admin123`
- `editor / editor123`
- `viewer / viewer123`

## 环境变量

项目默认使用本地 mock 数据，不依赖后端即可启动。

环境变量样例见 `.env.example`:

```env
NEXT_PUBLIC_TEMPLATE_API_MODE=mock
NEXT_PUBLIC_TEMPLATE_API_BASE_URL=
NEXT_PUBLIC_TEMPLATE_API_AUTH_LOGIN_PATH=/auth/login
NEXT_PUBLIC_TEMPLATE_API_MEMBERS_PATH=/members
NEXT_PUBLIC_TEMPLATE_API_PROFILE_PATH=/profile
NEXT_PUBLIC_TEMPLATE_API_PASSWORD_PATH=/profile/password
NEXT_PUBLIC_TEMPLATE_API_AVATAR_PATH=/profile/avatar
NEXT_PUBLIC_TEMPLATE_API_PREFERENCES_PATH=/preferences
```

说明:

- `NEXT_PUBLIC_TEMPLATE_API_MODE=mock` 时，页面走本地 demo 数据
- `NEXT_PUBLIC_TEMPLATE_API_MODE=remote` 且 `NEXT_PUBLIC_TEMPLATE_API_BASE_URL` 有值时，才会真正走远程接口
- 各个 `*_PATH` 用来适配你的后端路由命名

## 目录结构

```text
src/
  app/
    (auth)/
      layout.tsx
      login/page.tsx
    (dashboard)/
      layout.tsx
      dashboard/page.tsx
      profile/page.tsx
      settings/page.tsx
      crud-demo/page.tsx
    favicon.ico
    globals.css
    layout.tsx
    page.tsx
    providers.tsx
  components/
    common/
      index.ts
      ...通用业务组件
    layout/
      index.ts
      Sidebar.tsx
      Header.tsx
      Footer.tsx
    index.ts
  config/
    api.ts
    navigation.ts
    pages.ts
    site.ts
    ui.ts
    index.ts
  mock/
    auth.ts
    crud-demo.ts
    index.ts
  services/
    auth.ts
    crud-demo.ts
    profile.ts
    settings.ts
    http.ts
    utils.ts
    index.ts
  store/
    auth.ts
    settings.ts
    index.ts
  types/
    index.ts
tests/
  navigation.test.ts
  services.test.ts
```

## 每层职责

### `src/app`

页面入口和布局层。

- `src/app/page.tsx`: 根路由，直接重定向到默认首页
- `src/app/layout.tsx`: 根布局，挂载 Ant Design Registry 和全局 Providers
- `src/app/providers.tsx`: 主题、语言、组件密度等全局提供器
- `src/app/globals.css`: 全局样式、登录页布局、页面动画、主题切换涟漪动效
- `src/app/(auth)/*`: 登录相关页面
- `src/app/(dashboard)/*`: 登录后的后台页面和主布局

### `src/components`

通用组件层，尽量做成“换业务数据还能继续复用”的组件。

当前可以复用的组件大致分为这些类型:

- 页面骨架: `PageHeader`、`CrudPage`
- 列表和表格: `DataTable`、`SearchToolbar`、`FilterSummaryBar`、`SelectionSummaryBar`
- 表单抽屉: `FormDrawer`、`FormItems`
- 信息展示: `InfoCard`、`DescriptionCard`、`RecordMetaPanel`、`DetailHeader`、`InfoRow`
- 指标与卡片: `MetricCard`、`StatCard`、`ProgressListCard`
- 状态与反馈: `StatePanel`、`EmptySearchResultCard`、`NoPermissionCard`、`StatusTag`
- 行为与操作: `ActionButtons`、`QuickActionsCard`
- 时间线与日志: `TimelineCard`、`CommentTimeline`、`AuditLogCard`
- 布局组件: `Sidebar`、`Header`、`Footer`

现在已经补了目录级 `index.ts`，后续接手时可以优先从 `@/components`、`@/components/common`、`@/components/layout` 这些统一入口取组件。

### `src/config`

模板最重要的一层。这里基本就是“改模板，不改结构”的主入口。

- `site.ts`: 品牌名、描述、登录页主文案、页脚文案
- `navigation.ts`: 侧边栏导航、图标、权限元信息、路由标题
- `pages.ts`: Dashboard / Profile / Settings / CRUD Demo 的页面文案和演示内容
- `ui.ts`: 设计 token，控制圆角、间距、内容宽度、颜色、阴影、动效颜色
- `api.ts`: API 模式和接口路径配置

### `src/mock`

本地演示数据层。

- `auth.ts`: demo 登录账号
- `crud-demo.ts`: CRUD 示例数据、状态选项、角色选项、默认值

### `src/services`

页面和数据之间的适配层。

页面不应该直接写死 mock 逻辑或请求细节，优先通过 service 调用。

- `auth.ts`: 登录逻辑，支持 mock / remote 两种模式
- `crud-demo.ts`: CRUD 示例的数据读取、筛选、创建、更新、删除
- `profile.ts`: 个人信息、头像上传、密码修改
- `settings.ts`: 偏好设置保存和重置
- `http.ts`: 远程请求基础封装
- `utils.ts`: 通用等待函数等轻量工具

### `src/store`

前端本地状态。

- `auth.ts`: 用户信息、登录态、持久化、hydrate 标记
- `settings.ts`: 语言、密度、面包屑、页脚、动画等偏好设置

### `tests`

最小 smoke test，主要兜住模板最基础的可用性。

- `navigation.test.ts`: 导航权限过滤、默认路由、路由匹配
- `services.test.ts`: demo 登录、CRUD service 的基本流程

## 最核心的修改入口

如果你接手这个模板，只看下面这些文件就够了:

- `src/config/site.ts`
- `src/config/navigation.ts`
- `src/config/pages.ts`
- `src/config/ui.ts`
- `src/services/auth.ts`
- `src/services/crud-demo.ts`
- `src/app/(auth)/login/page.tsx`
- `src/app/(dashboard)/crud-demo/page.tsx`

## 如何改品牌

优先修改 `src/config/site.ts`。

这里已经集中管理了:

- 项目名 `name`
- 项目描述 `description`
- 副标题 `tagline`
- 默认首页 `defaultRoute`
- 页脚文案 `footerLabel`
- 登录页标题、副文案、hero 区块、feature cards
- 登录表单文案
- 登录/退出相关消息提示

修改 `site.ts` 后，通常会同步影响:

- 浏览器 metadata
- 登录页品牌文案
- 左侧 Sidebar 品牌区
- Header / Footer 的项目展示信息

## 如何改导航和权限

优先修改 `src/config/navigation.ts`。

每个导航项支持这些字段:

- `href`: 路由地址
- `title`: 菜单标题
- `icon`: 图标 key
- `requiresAuth`: 是否需要登录
- `allowedRoles`: 允许访问的角色
- `showInSidebar`: 是否显示在侧边栏

现在导航配置已经和权限判断打通，以下逻辑会自动生效:

- 侧边栏会按用户角色过滤菜单
- 无权限访问某路由时，Dashboard Layout 会自动跳到当前角色第一个可访问页面
- 面包屑和页面标题也会基于导航配置生成

关键辅助函数:

- `canAccessNavigationItem`
- `getPrimaryNavigation`
- `canAccessRoute`
- `getFirstAccessibleRoute`
- `getBreadcrumbTrail`
- `getPageTitle`

如果后面要接 RBAC，这个文件就是最合适的扩展入口。

## 如何改页面文案

优先修改 `src/config/pages.ts`。

已经集中收进去的内容包括:

- Dashboard 的统计卡、检查清单、快捷操作、时间线、审计日志、进度列表
- Profile 的标题、标签、表单文案、消息提示、备注内容
- Settings 的分组标题、选项、按钮、提示文案
- CRUD Demo 的搜索、表格、抽屉表单、状态文案、消息提示

如果你只是想“先换字，再换数据”，尽量先改这里，不要直接去页面组件里找文本。

## 如何改页面布局宽度和视觉风格

优先修改 `src/config/ui.ts`。

这里控制的内容包括:

- 圆角
- 页面和区块间距
- 抽屉宽度
- 搜索栏宽度
- 页面状态最小高度
- 主色、辅助色、状态色
- 品牌阴影
- 主题切换涟漪颜色
- 内容区域宽度

特别说明:

- 如果你想页面内容“铺满”，改 `uiConfig.layout.contentWidth`
- 当前支持 `"fluid"` 和 `"contained"`
- 最大内容宽度由 `uiConfig.layout.pageMaxWidth` 控制

登录页和一些全局动效相关入口:

- `src/app/globals.css`: 登录页布局、浮动动效、主题切换动画、响应式样式
- `src/components/layout/Header.tsx`: 主题切换涟漪效果和 view transition 逻辑

## 如何替换 demo 登录

当前登录链路已经拆开:

1. `src/app/(auth)/login/page.tsx` 负责表单 UI 和交互
2. `src/services/auth.ts` 负责登录逻辑
3. `src/mock/auth.ts` 提供本地 demo 账号
4. `src/store/auth.ts` 负责保存登录态

接真实后端时，建议按这个顺序:

1. 保持登录页 UI 基本不动
2. 在 `.env.example` 对应的环境变量里开启 `remote` 模式并配置 `baseUrl`
3. 改 `src/services/auth.ts`，让 `authenticateUser` 对接你的真实登录接口
4. 按你的鉴权方案扩展 `src/store/auth.ts`
5. 不再需要 demo 账号时，再删 `src/mock/auth.ts` 或把它保留为本地开发模式

这样成本最低，也最不容易把页面结构和状态管理一起改坏。

## 如何把 CRUD Demo 接成真实 API

当前 CRUD 示例同样是分层的:

1. `src/app/(dashboard)/crud-demo/page.tsx` 负责页面状态和交互
2. `src/services/crud-demo.ts` 负责增删改查逻辑
3. `src/mock/crud-demo.ts` 提供本地演示数据

推荐接法:

1. 尽量先不动页面结构
2. 优先替换 `src/services/crud-demo.ts` 里的请求逻辑
3. 用你的后端字段结构替换 `CrudDemoMemberRecord` / `CrudDemoMemberFormValues`
4. 最后再根据接口字段差异微调表格列和表单项

这样模板用户只需要替换 service，不需要先进页面里拆状态逻辑。

## Profile / Settings 当前的数据流

### Profile

- 页面: `src/app/(dashboard)/profile/page.tsx`
- Service: `src/services/profile.ts`
- Store: `src/store/auth.ts`

页面负责表单和展示，保存资料、改密码、传头像都通过 service 处理。

### Settings

- 页面: `src/app/(dashboard)/settings/page.tsx`
- Service: `src/services/settings.ts`
- Store: `src/store/settings.ts`

页面负责偏好设置表单和交互，数据持久化和默认值由 store / service 接住。

## 通用组件怎么继续扩

建议继续沿用现在的拆法:

- 页面编排组件放 `src/components/common`
- 页面壳子和高复用业务组件优先抽象
- 具体业务数据、接口映射不要写进组件内部
- 文案和展示数据优先放 `config`
- 请求和 mock 优先放 `services` / `mock`

一个比较稳的判断标准是:

- 换业务字段还能复用，就抽组件
- 只服务单个页面且耦合接口字段，就先留在页面里

## 项目里的几个关键数据流

### 登录

`login/page.tsx` -> `services/auth.ts` -> `mock/auth.ts` 或远程 API -> `store/auth.ts`

### Dashboard

`dashboard/page.tsx` -> `config/pages.ts` + 通用展示组件

### Profile

`profile/page.tsx` -> `services/profile.ts` -> `store/auth.ts`

### Settings

`settings/page.tsx` -> `services/settings.ts` -> `store/settings.ts`

### CRUD Demo

`crud-demo/page.tsx` -> `services/crud-demo.ts` -> `mock/crud-demo.ts` 或远程 API

## 当前测试覆盖了什么

已经有 2 个最小兜底测试:

- `tests/navigation.test.ts`
- `tests/services.test.ts`

主要保证这些能力不被后续改坏:

- 导航权限过滤正常
- 默认可访问路由正常
- demo 登录仍然可用
- CRUD service 的增删改查和筛选逻辑正常

如果后面继续扩模板，建议再补 1 到 2 个页面级 smoke test，至少兜住:

- 登录页能提交
- Dashboard Layout 在未登录时会重定向

## 推荐接手顺序

如果你要把这个模板正式接成业务项目，建议按这个顺序做:

1. 改 `site.ts`，确定品牌和登录页文案
2. 改 `navigation.ts`，确定页面结构和权限模型
3. 改 `pages.ts`，先把演示内容替换成你的业务话术
4. 决定页面宽度和视觉风格，改 `ui.ts`
5. 替换 `services/auth.ts`，接入真实登录
6. 替换 `services/crud-demo.ts`，接入真实列表数据
7. 再新增你自己的业务页面和业务组件

## 当前整理结果

这次已经把项目入口进一步收拢了:

- `components/common` 补了目录级 `index.ts`
- `components/layout` 补了目录级 `index.ts`
- `mock` 补了目录级 `index.ts`
- `components/index.ts` 改成统一转发
- `store/index.ts` 统一补出设置默认值导出

后面再接手时，目录会更好读，引用方式也更统一。

## 验证建议

每次大一点的改动后，至少跑一遍:

```bash
pnpm lint
pnpm test
pnpm build
```

如果这三步都过，说明这个模板的基础可用性大概率还是稳的。
