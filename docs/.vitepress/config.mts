import { defineConfig } from 'vitepress'

const base = '/fde-handbook-zh/'
const site = 'https://wquguru.github.io/fde-handbook-zh/'

export default defineConfig({
  lang: 'zh-CN',
  base,
  title: 'FDE 手册',
  titleTemplate: ':title · FDE 手册',
  description: '把 AI agent 带进企业的中文实战手册：FDE 学习路径、5 阶段 13 步方法论、贯穿案例与可直接套用的模板（非官方）',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#F0EEE6' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'FDE 手册' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:site', content: '@wquguru' }],
    ['meta', { name: 'twitter:creator', content: '@wquguru' }],
  ],
  transformHead({ pageData, siteData }) {
    const rel = pageData.relativePath.replace(/\.md$/, '')
    const isHome = rel === 'index' || rel === '404'
    const path = rel.replace(/(^|\/)index$/, '$1')
    const url = site + path
    const slug = isHome ? '' : rel.replace(/\/index$/, '').replace(/\//g, '-')
    const image = isHome ? `${site}og.png` : `${site}og/${slug}.png`
    const title = isHome ? 'FDE 手册 · 把 AI agent 带进企业' : `${pageData.title} · FDE 手册`
    const desc = pageData.description || siteData.description
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:image', content: image }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { property: 'og:image:alt', content: title }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: desc }],
      ['meta', { name: 'twitter:image', content: image }],
    ]
  },
  sitemap: { hostname: site },
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'FDE 手册',
    nav: [
      { text: '开始', link: '/guide/' },
      { text: '学习路径', link: '/path/' },
      { text: '13 步方法论', link: '/method/' },
      { text: '贯穿案例', link: '/case/' },
      { text: '模板', link: '/templates/' },
      { text: '资源', link: '/resources' },
    ],
    sidebar: [
      { text: '开始', items: [
        { text: '什么是 FDE', link: '/guide/' },
        { text: '学习路径 · 11 门课', link: '/path/' },
      ]},
      { text: '13 步方法论', items: [
        { text: '全景图', link: '/method/' },
        { text: '阶段 1 · 排优先级', link: '/method/01-prioritize' },
        { text: '阶段 2 · 发现与设计', link: '/method/02-discover-design' },
        { text: '阶段 3 · 构建、评估、验证', link: '/method/03-build-evaluate' },
        { text: '阶段 4 · 上线', link: '/method/04-go-live' },
        { text: '阶段 5 · 持续运营', link: '/method/05-sustain' },
      ]},
      { text: '实战', items: [
        { text: '贯穿案例 · 报销审核', link: '/case/' },
      ]},
      { text: '模板（拿走就用）', items: [
        { text: '总览', link: '/templates/' },
        { text: 'Agent 适配度检查表', link: '/templates/agent-fit' },
        { text: '需求文档 ARD', link: '/templates/ard' },
        { text: '验收标准表', link: '/templates/acceptance' },
        { text: '评估集与爬坡记录', link: '/templates/eval-set' },
        { text: '上线检查清单', link: '/templates/go-live' },
      ]},
      { text: '其他', items: [
        { text: '官方资源', link: '/resources' },
      ]},
    ],
    outline: { level: [2, 3], label: '本页目录' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wquguru/fde-handbook-zh' },
      { icon: 'x', link: 'https://x.com/wquguru' },
    ],
    editLink: { pattern: 'https://github.com/wquguru/fde-handbook-zh/edit/main/docs/:path', text: '在 GitHub 上改进这一页' },
    lastUpdated: { text: '最后更新' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '外观',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
    footer: {
      message: '非官方中文学习指南，与 Anthropic 无关联。内容采用 CC BY-SA 4.0。',
      copyright: '由 <a href="https://x.com/wquguru">@wquguru</a> 整理',
    },
    search: { provider: 'local', options: { translations: { button: { buttonText: '搜索', buttonAriaLabel: '搜索' }, modal: { noResultsText: '没有找到', resetButtonTitle: '清除', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } } } } },
  },
})
