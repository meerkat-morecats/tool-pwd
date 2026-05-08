# 随机密码生成器

一个简洁美观的随机密码生成器网站，支持离线存储历史记录。

## 技术栈

- **前端框架**: Vite + HTML/CSS/JavaScript
- **本地存储**: IndexedDB
- **构建工具**: Vite 5
- **代码压缩**: esbuild
- **开发辅助**: Claude Code (Claude 4 Sonnet)

## 功能特性

### 密码生成

- 支持自定义密码长度（6-32 位滑块调节）
- 可选字符类型：
  - 大写字母 (A-Z)
  - 小写字母 (a-z)
  - 数字 (0-9)
  - 特殊字符 (!@#$%^&* 等)
- 使用 `crypto.getRandomValues()` 生成安全随机密码
- 生成后显示倾斜高亮动画效果

### 历史记录管理

- 自动保存到 IndexedDB（离线可用）
- 保存/复制时自动检查重复，重复密码会提示
- 支持删除单条记录
- 支持清空全部记录
- 每条记录显示密码内容、长度、配置、生成时间
- 历史记录支持一键复制

### 导入导出

- **导出**: 下载为 TXT 文件，每行一条密码
- **导入**: 支持导入之前下载的 TXT 文件，自动跳过重复密码并显示导入统计

### 用户交互

- Toast 提示替代传统弹窗
- 响应式设计：
  - 移动端：单列布局，触摸友好
  - PC 端：双列布局，充分利用屏幕空间

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器 (端口 6600)
pnpm dev

# 构建生产版本
pnpm build

# 预览构建结果
pnpm preview
```

## 项目结构

```
├── index.html          # 主页面
├── package.json        # 项目配置
├── vite.config.js      # Vite 配置
├── .gitignore          # Git 忽略配置
├── src/
│   ├── css/style.css   # 样式文件
│   └── js/
│       ├── main.js     # 入口文件
│       ├── password.js # 密码生成模块
│       ├── storage.js  # IndexedDB 存储模块
│       └── app.js      # 主应用逻辑
└── dist/               # 构建输出
```

## License

MIT
