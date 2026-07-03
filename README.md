# React Web Starter

![React Web Starter anime intro](public/images/react-web-starter-intro.png)

一个轻量、通用、开箱即用的 React Web 项目初始模板。适合用作新项目脚手架，内置常见 Web 项目的工程化配置、请求封装、状态管理、国际化、UI 组件库和静态部署方案。

这个模板从实际业务项目中抽离而来，已经移除了后台管理、登录认证、权限菜单、动态路由和具体业务模块，只保留可复用的基础能力。

## Features

- React 19 + Vite + TypeScript
- React Router 静态路由
- Ant Design 组件库
- Tailwind CSS 原子化样式
- Zustand 状态管理，支持 localStorage 持久化
- Axios 请求封装，统一处理响应结构和错误提示
- react-i18next 国际化，内置中文和英文示例
- ESLint 代码检查
- `@/*` 路径别名
- mise + pnpm 开发环境管理
- Docker + Nginx 静态部署
- 示例页面：Home、请求示例、状态管理示例、404

## Tech Stack

| Category | Stack |
| --- | --- |
| Framework | React 19 |
| Build Tool | Vite 8 |
| Language | TypeScript |
| Router | React Router DOM |
| UI | Ant Design, lucide-react |
| Styling | Tailwind CSS |
| State | Zustand |
| Request | Axios |
| i18n | react-i18next |
| Tooling | ESLint, pnpm, mise |
| Deploy | Docker, Nginx |

## Quick Start

### 使用 mise

```bash
mise trust
mise install
mise run install
mise run dev
```

### 不使用 mise

```bash
pnpm install
pnpm dev
```

启动后访问：

```text
http://localhost:5173
```

## Scripts

```bash
pnpm dev       # 启动开发服务器
pnpm build     # TypeScript 检查并构建生产产物
pnpm lint      # 运行 ESLint
pnpm preview   # 本地预览生产构建
```

## Project Structure

```text
src/
  api/             API 模块示例
  assets/          静态资源
  locales/         i18n 资源和初始化
  pages/           页面
  routes/          静态路由和应用布局
  store/           Zustand store
  types/           全局类型
  utils/           请求封装等工具
```

核心文件：

```text
src/App.tsx                 Ant Design Provider、主题色、i18n 同步
src/routes/index.tsx        应用路由配置
src/routes/AppLayout.tsx    应用基础布局和导航
src/utils/request.ts        Axios 请求封装
src/store/useAppStore.ts    Zustand 示例 store
src/locales/index.ts        i18n 初始化
```

## Routes

模板默认包含以下页面：

| Path | Description |
| --- | --- |
| `/` | 首页 |
| `/examples/request` | Axios 请求示例 |
| `/examples/store` | Zustand 状态管理示例 |
| `*` | 404 页面 |

## Add A Page

1. 在 `src/pages` 下新增页面目录或文件。
2. 在 `src/routes/index.tsx` 中添加对应路由。
3. 如果需要导航入口，在 `src/routes/AppLayout.tsx` 的 `navItems` 中添加配置。

示例：

```tsx
import AboutPage from '@/pages/about'

<Route path="about" element={<AboutPage />} />
```

## Add An API Module

在 `src/api` 下按业务域新增文件，例如：

```ts
import request from '@/utils/request'

export interface UserProfile {
  id: number
  name: string
}

export const getUserProfile = () => {
  return request.get<UserProfile>('/user/profile')
}
```

请求基础路径来自 `VITE_APP_BASE_API`，默认是 `/api`。

## Add A Store

在 `src/store` 下新增 Zustand store。需要持久化时使用 `persist` 中间件。

建议只持久化真正需要跨刷新保留的数据，例如主题、语言、用户偏好；临时 UI 状态不要长期写入 localStorage。

## Environment Variables

`mise.toml` 中保留了默认开发环境变量：

```toml
[env]
VITE_APP_BASE_API = "/api"
```

也可以使用 Vite 标准环境变量文件覆盖，例如：

```text
.env
.env.local
.env.development
.env.production
```

示例：

```env
VITE_APP_BASE_API=https://api.example.com
```

## Styling

模板同时保留 Ant Design 和 Tailwind CSS：

- Ant Design 用于表单、弹窗、按钮、表格等标准组件。
- Tailwind CSS 用于页面布局、间距、颜色和轻量样式。
- 主题色存储在 Zustand 中，并同步到 Ant Design token 与 CSS 变量。

## Internationalization

国际化资源位于：

```text
src/locales/zh-CN.ts
src/locales/en-US.ts
```

切换语言示例已经放在顶部导航和状态管理示例页中。

## Build

```bash
pnpm build
```

构建产物输出到：

```text
dist/
```

## Docker Deploy

```bash
docker compose up -d --build
```

Dockerfile 会先构建 Vite 产物，再使用 Nginx 提供静态资源。`nginx.conf` 已配置 React Router history fallback。

## Recommended Workflow

1. Clone 或基于该模板创建新仓库。
2. 修改 `package.json` 中的项目名称。
3. 按业务需要调整 `src/pages`、`src/routes`、`src/api`、`src/store`。
4. 配置 `.env.local` 或部署环境变量。
5. 运行 `pnpm lint` 和 `pnpm build` 确认项目可交付。

## Notes

- 该模板默认不包含登录、权限、动态菜单和后台管理业务。
- 请求封装不绑定任何后端认证协议，可以按项目需要自行扩展 token、刷新登录态、错误码处理等逻辑。
- 如果使用 mise，首次进入项目需要执行 `mise trust`。

## License

MIT

