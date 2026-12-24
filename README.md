# LY blog

基於 **Astro 5 + Tailwind CSS 4** 全新重构的个人博客，采用**现代极简 · 极客 Bento 风**设计，支持亮/暗双主题、全局 `⌘K` 命令面板、双主题 Shiki 代码高亮、KaTeX 数学公式、自动目录高亮、RSS 订阅与 GitHub Pages 自动部署。

- 站点地址：`https://ly-cd.github.io`
- 部署仓库：`ly-cd/ly-cd.github.io`

## 本地开发与写作

```bash
# 安装依赖
npm install

# 启动本地开发预览 (http://localhost:4321)
npm run dev

# 一键创建新文章（自动生成 Frontmatter 与日期前缀）
npm run new -- "你的文章标题"

# 类型检查并构建静态站点到 dist/
npm run build

# 本地预览构建产物
npm run preview
```

## 目录结构

```text
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建部署
├── public/
│   └── img/                       # 头像与站点图标
├── scripts/
│   └── new-post.mjs               # npm run new 写作脚手架
└── src/
    ├── config/site.ts             # 个人信息、诗句、技术栈、项目、友链与 Giscus 配置
    ├── content/posts/             # Markdown / MDX 文章目录
    ├── components/                # Header / Footer / CommandPalette / TOC 等组件
    ├── layouts/BaseLayout.astro   # 基础布局与无闪烁主题切换
    ├── pages/                     # 首页、文章、归档、标签、项目、友链、关于、RSS、搜索索引
    └── styles/global.css          # 设计变量、Bento 卡片光斑与排版样式
```

## 常用定制

- **修改个人信息、项目、技术栈、友链或开启 Giscus 评论**：编辑 `src/config/site.ts`
- **新增 / 编辑文章**：在 `src/content/posts/` 下新增 `.md` 或 `.mdx` 文件，或运行 `npm run new -- "文章标题"`

## 部署到 GitHub Pages

本仓库采用双分支自动发布架构（与原 `master` 分支发布完全兼容）：

- `main` 分支：存放 Astro 源码与 Markdown 文章
- `master` 分支：由 GitHub Actions 自动构建并发布静态页面至 `https://ly-cd.github.io`

日常更新文章只需要推送到 `main` 分支：

```bash
git add .
git commit -m "post: 添加新文章"
git push origin main
```

GitHub Actions（`.github/workflows/deploy.yml`）会在推送后自动完成 `npm run build` 并将最新产物同步到 `master` 分支上线。
