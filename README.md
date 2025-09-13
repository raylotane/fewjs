# fewjs

`fewjs` 是一个基于插件的前端开发工具，支持通过命令行启动开发服务器和扩展命令。项目包含主包 few 及一个 React 示例项目。

## 目录结构

```
fewjs/
├── examples/
│   └── few-for-react/      # React 示例项目
│       ├── index.html
│       ├── package.json
│       └── src/
│           ├── About.tsx
│           ├── App.tsx
│           ├── Home.tsx
│           ├── index.css
│           └── main.tsx
├── packages/
│   └── few/                # few 主包
│       ├── bin/
│       │   └── few.js      # CLI 入口
│       ├── src/
│       │   ├── cli.ts      # CLI 逻辑
│       │   ├── Hook.ts
│       │   ├── pluginApi.ts
│       │   ├── service.ts  # 核心服务与插件加载
│       │   └── plugins/
│       │       ├── dev.ts      # dev 命令插件
│       │       └── version.ts  # version 命令插件
│       └── package.json
├── package.json
└── pnpm-lock.yaml
```

## 安装

1. 安装依赖（建议使用 pnpm）：

```sh
pnpm install
```

2. 构建 few 主包：

```sh
cd packages/few
pnpm run build
```

## 使用


### 启动 React 示例项目

1. 先 link few cli 到全局（在项目根目录下）：

```sh
cd ./packages/few && npm link
```

2. 启动示例项目：

```sh
cd examples/few-for-react
pnpm install
pnpm run dev
```

- 默认会通过 few 的 dev 命令启动 Vite 开发服务器，端口为 1337。

### CLI 命令

在 `packages/few` 目录下可用以下命令：

- `few dev` 启动开发服务器（基于 Vite）
- `few version` 显示版本信息（示例实现）

## 插件机制

few 通过插件机制扩展命令，插件需导出一个函数，接收 [`IApi`](packages/few/src/types/Api.ts) 实例注册命令。

示例插件见：

- [`dev.ts`](packages/few/src/plugins/dev.ts)
- [`version.ts`](packages/few/src/plugins/version.ts)

## 依赖

- [vite](https://vitejs.dev/)
- [react](https://react.dev/)
- [@umijs/utils](https://www.npmjs.com/package/@umijs/utils)
- [father](https://github.com/umijs/father)（用于构建）

## 许可

MIT