export interface NavItem {
  label: string;
  en: string;
  href: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  href: string;
  repo?: string;
  tags: string[];
  status: 'Active' | 'Building' | 'Archived';
  year: string;
  featured?: boolean;
}

export interface FriendItem {
  name: string;
  link: string;
  desc: string;
  avatar: string;
  group: '小伙伴' | '推荐博客';
}

export interface StackItem {
  name: string;
  category: string;
}

export const SITE = {
  title: 'LY blog',
  brand: 'LY.',
  author: '躍',
  handle: '@ly-cd',
  url: 'https://ly-cd.github.io',
  repo: 'https://github.com/ly-cd/ly-cd.github.io',
  github: 'https://github.com/ly-cd',
  email: '', // 可在此填入邮箱
  location: 'China · UTC+8',
  timezone: 'Asia/Shanghai',
  avatar: '/img/avatar.jpg',
  favicon: '/img/favicon.ico',
  since: '2024-04-05',
  description: '人生难道还有什么事，会比寻找答案更令人感到振奋？',
  bio: '用代码构建工具，用文字留住思考。这里记录我的技术探索、工程笔记与日常随想。',
  status: '寻找答案中',
  mottos: [
    {
      text: '醉后不知天在水，满船清梦压星河。',
      source: '唐温如 · 题龙阳县青草湖',
    },
    {
      text: '烟花许诺夜空，洒落繁星一片。',
      source: '摘录',
    },
    {
      text: '人生难道还有什么事，会比寻找答案更令人感到振奋？',
      source: 'Site Epigraph',
    },
  ],
  now: [
    '重构个人博客为 Astro 极简 Bento 架构',
    '持续学习系统工程、AI 应用与前端设计细节',
    '保持每周阅读与写作输入输出',
  ],
  license: {
    name: 'CC BY-NC-SA 4.0',
    url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  },
  /**
   * 可选：Giscus 评论系统（前往 https://giscus.app 获取配置后填入即可自动启用）
   */
  giscus: {
    enabled: false,
    repo: 'ly-cd/ly-cd.github.io',
    repoId: '',
    category: 'Announcements',
    categoryId: '',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: '首页', en: 'Home', href: '/' },
  { label: '文章', en: 'Posts', href: '/posts' },
  { label: '归档', en: 'Archives', href: '/archives' },
  { label: '项目', en: 'Projects', href: '/projects' },
  { label: '友链', en: 'Friends', href: '/friends' },
  { label: '关于', en: 'About', href: '/about' },
];

export const TECH_STACK: StackItem[] = [
  { name: 'TypeScript', category: 'Lang' },
  { name: 'Python', category: 'Lang' },
  { name: 'C / C++', category: 'Lang' },
  { name: 'Astro', category: 'Web' },
  { name: 'Tailwind CSS', category: 'Design' },
  { name: 'Node.js', category: 'Runtime' },
  { name: 'Linux', category: 'System' },
  { name: 'Git & Actions', category: 'DevOps' },
  { name: 'Markdown / LaTeX', category: 'Writing' },
  { name: 'AI Engineering', category: 'Explore' },
];

export const PROJECTS: ProjectItem[] = [
  {
    name: 'ly-cd.github.io',
    description:
      '基于 Astro 5 + Tailwind CSS 4 重构的个人数字花园，采用现代极简极客 Bento 网格设计、双主题 Shiki 代码高亮与全局 ⌘K 命令面板。',
    href: 'https://ly-cd.github.io',
    repo: 'https://github.com/ly-cd/ly-cd.github.io',
    tags: ['Astro', 'TypeScript', 'Tailwind CSS', 'GitHub Pages'],
    status: 'Active',
    year: '2026',
    featured: true,
  },
  {
    name: 'Markdown Writing CLI',
    description:
      '内置于本仓库的极简脚手架工具（npm run new），一键生成带规范 Frontmatter 与 slug 的文章模板，延续轻量写作体验。',
    href: 'https://github.com/ly-cd/ly-cd.github.io',
    repo: 'https://github.com/ly-cd/ly-cd.github.io',
    tags: ['Node.js', 'CLI', 'Markdown'],
    status: 'Active',
    year: '2026',
    featured: true,
  },
  {
    name: 'Explore More on GitHub',
    description:
      '更多正在孵化的实验项目、学习笔记与开源代码仓库。你可以随时在 src/config/site.ts 中替换为你的个人代表作品。',
    href: 'https://github.com/ly-cd',
    repo: 'https://github.com/ly-cd',
    tags: ['Open Source', 'Experiments'],
    status: 'Building',
    year: '2024–Now',
    featured: false,
  },
];

export const FRIENDS: FriendItem[] = [
  {
    name: 'Lishyyyyi',
    link: 'https://li-shuangyi.github.io/',
    desc: '一名UESTC二年生',
    avatar:
      'https://gd-hbimg.huaban.com/75b6597a146f5fb4643dae0abe3a59cc49ee628a87515-yM9RUr_fw1200webp?qq-pf-to=pcqq.c2c',
    group: '小伙伴',
  },
  {
    name: '小果的个人博客',
    link: 'http://guo1zy.github.io/',
    desc: '努力开心每一天！',
    avatar: 'http://zyblogs.cn/avatar/avatar.jpg',
    group: '小伙伴',
  },
  {
    name: '安知鱼`Blog',
    link: 'https://blog.anheyu.com/',
    desc: '生活明朗，万物可爱',
    avatar: 'https://npm.elemecdn.com/anzhiyu-blog-static@1.0.4/img/avatar.jpg',
    group: '推荐博客',
  },
];

export const SITE_TIMELINE = [
  {
    date: '2026.12',
    title: 'Astro 现代极简极客 Bento 重构',
    desc: '告别厚重的旧模板，使用 Astro + Tailwind CSS 全新打造轻盈、高对比、专注代码与文字阅读体验的个人空间。',
  },
  {
    date: '2024.04',
    title: '启用 Butterfly 主题与友链页面',
    desc: '完善了站点配置与首批小伙伴友链，留下最初的星海与诗句印记。',
  },
  {
    date: '2024.03',
    title: '第一行博客代码上线',
    desc: '借助 GitHub Pages 与 Hexo 搭建起 ly-cd.github.io，迈出个人独立博客的第一步。',
  },
];
