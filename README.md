# my-cli-tool

一个基于 Node.js 的命令行工具骨架。

## 环境要求

- Node.js >= 18

## 本地运行

```bash
# 安装依赖
npm install

# 直接运行
npm start -- <名字>

# 示例：输出 Hello, World!
npm start
```

## 全局安装（开发调试）

```bash
npm link
my-cli-tool <名字>
```

## 项目结构

```
├── bin/
│   └── cli.js      # 命令行入口
├── src/
│   └── index.js    # 核心逻辑
├── .gitignore
├── LICENSE         # MIT
└── package.json
```

## 许可证

[MIT](./LICENSE)
