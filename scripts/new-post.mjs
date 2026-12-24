#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const rawTitle = args.join(' ').trim();

if (!rawTitle) {
  console.log('用法: npm run new -- "你的文章标题"');
  process.exit(1);
}

const now = new Date();
const pad = (n) => String(n).padStart(2, '0');
const dateStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

const slugBase = rawTitle
  .toLowerCase()
  .replace(/[^\w\u4e00-\u9fff\s-]/g, '')
  .trim()
  .replace(/\s+/g, '-');

const fileName = `${dateStr}-${slugBase || 'untitled'}.md`;
const postsDir = path.resolve(process.cwd(), 'src/content/posts');
const targetPath = path.join(postsDir, fileName);

if (!fs.existsSync(postsDir)) {
  fs.mkdirSync(postsDir, { recursive: true });
}

if (fs.existsSync(targetPath)) {
  console.error(`文件已存在: ${targetPath}`);
  process.exit(1);
}

const template = `---
title: "${rawTitle.replace(/"/g, '\\"')}"
description: ""
pubDate: ${dateStr}
category: "技术"
tags: ["笔记"]
featured: false
draft: false
---

在这里开始写作……

## 小节标题

正文内容。
`;

fs.writeFileSync(targetPath, template, 'utf8');
console.log(`✓ 已创建新文章: src/content/posts/${fileName}`);
