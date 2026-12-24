---
title: "重新出发：用 Astro 与 Bento 网格重构个人博客"
description: "告别厚重的旧模板，用 Astro 5 + Tailwind CSS 4 重新打造一个轻盈、克制且专注阅读体验的极客个人空间。"
pubDate: 2026-12-24
category: "工程"
tags: ["Astro", "Tailwind", "设计", "博客"]
featured: true
---

> 人生难道还有什么事，会比寻找答案更令人感到振奋？

两年前的春天，我借助 Hexo 与 GitHub Pages 搭起了这个博客的第一版，留下了船长头像，还有那句「醉后不知天在水，满船清梦压星河」。如今，我决定把整个站点推倒重来，换一套更轻盈、更契合当下审美的现代架构。

## 为什么选择 Astro 重构

在静态博客的演进里，我最看重三件事：**零负担写作**、**极速加载**，以及**完全可控的设计细节**。

1. **纯 Markdown 内容层**：文章全部存放在 `src/content/posts/` 下，无需复杂插件即可获得类型校验、字数统计、阅读时长估算、RSS 订阅与站点地图。
2. **现代极简 · 极客 Bento 风格**：首页以 12 列 Bento 网格组织身份卡片、实时时钟、可切换诗句摘录、站点统计、技术栈与最新文章，高对比留白与微交互并存。
3. **专注代码与长文阅读**：文章页配备顶部阅读进度条、右侧自动高亮目录、双主题 Shiki 语法高亮、一键复制代码块、LaTeX 数学公式渲染和图片点击灯箱。

## 快捷写作工作流

日常新增文章只需要在终端执行一条命令：

```bash
# 创建带完整 Frontmatter 的新文章
npm run new -- "深入理解异步任务调度"

# 启动本地开发预览
npm run dev

# 校验类型并构建静态产物
npm run build
```

你也可以直接按下快捷键 `⌘K`（Windows 下为 `Ctrl + K`）随时呼出全局命令面板，快速检索任意文章、标签，或一键切换深浅色主题。

## 站点配置一览

所有个人信息（标题、简介、诗句、技术栈、项目列表、友情链接与可选的 Giscus 评论）都集中在同一个配置文件中维护：

```ts
// src/config/site.ts
export const SITE = {
  title: 'LY blog',
  author: '躍',
  url: 'https://ly-cd.github.io',
  description: '人生难道还有什么事，会比寻找答案更令人感到振奋？',
};
```

推送代码到 GitHub 后，仓库内置的 `.github/workflows/deploy.yml` 会自动完成构建并发布到 `https://ly-cd.github.io`。

接下来，就让这里慢慢装满新的笔记与答案吧。
