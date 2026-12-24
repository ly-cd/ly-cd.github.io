---
title: "极客写作排版指南：代码、公式与结构化笔记"
description: "展示本博客对双主题代码高亮、LaTeX 数学公式、表格、引用与目录导航的完整支持，可作为日后写作的参考模板。"
pubDate: 2026-12-20
category: "技术"
tags: ["Markdown", "LaTeX", "TypeScript", "效率"]
featured: false
---

一篇耐看的技术笔记，离不开清晰的层级、优雅的代码块与准确的公式表达。这篇文章用于展示本站的默认排版效果，方便写作时直接参考。

## 代码高亮与一键复制

站点内置 Shiki 双主题引擎（亮色模式采用 `github-light`，暗色模式自动切换 `github-dark-default`），所有代码块均自动包裹极简边框、语言标识与复制按钮。

```typescript
interface NoteMetrics {
  title: string;
  wordCount: number;
  minutesToRead: number;
}

export function analyzeNote(title: string, content: string): NoteMetrics {
  const tokens = content.trim().split(/\s+/).filter(Boolean).length;
  return {
    title,
    wordCount: tokens,
    minutesToRead: Math.max(1, Math.ceil(tokens / 320)),
  };
}
```

同样支持 Python、Rust、Shell 等常见语言：

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: float
    y: float

    def distance(self) -> float:
        return (self.x ** 2 + self.y ** 2) ** 0.5

print(f"Norm = {Point(3, 4).distance():.1f}")
```

## 数学公式渲染（KaTeX）

只需要在 Markdown 中使用 `$...$` 或 `$$...$$`，页面会自动按需加载 KaTeX 样式，无需在普通文章中额外引入任何体积开销。

例如行内公式 $e^{i\pi} + 1 = 0$，以及块级公式中的缩放点积注意力（Scaled Dot-Product Attention）：

$$
\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{Q K^\top}{\sqrt{d_k}}\right) V
$$

## 清晰的数据表格

| 快捷键 / 命令 | 功能说明 | 适用场景 |
| :--- | :--- | :--- |
| `⌘K` / `Ctrl+K` | 打开全局命令面板与站内检索 | 任意页面快速跳转 |
| `npm run new -- "标题"` | 生成标准 Markdown 文章模板 | 开始一篇新笔记 |
| `npm run dev` | 启动 Astro 热更新开发服务 | 本地实时预览排版 |
| `npm run build` | 类型检查并输出静态站点 `dist/` | 部署前完整校验 |

## Frontmatter 字段说明

每篇文章顶部支持以下元数据字段，留空项会自动使用合理默认值：

- `title`：文章标题（必填）
- `description`：摘要描述，会显示在卡片与搜索结果中
- `pubDate`：发布日期，例如 `2026-12-20`
- `updatedDate`：可选，文章更新日期
- `category`：单分类名称，用于 `/posts` 顶部筛选
- `tags`：字符串数组，自动生成 `/tags/[tag]` 聚合页
- `featured`：设为 `true` 时在首页置顶并标记 `PINNED`
- `draft`：设为 `true` 时仅作草稿保存，不会发布到正式构建中

> 提示：正式开始积累自己的文章后，你可以随时保留或删除这篇参考文章。
