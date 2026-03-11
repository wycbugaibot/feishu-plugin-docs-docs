import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "飞书插件文档",
  description: "OpenClaw 飞书插件详细使用指南",
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/getting-started' },
      { text: '配置指南', link: '/guide/configuration' },
      { text: '工具参考', link: '/tools/overview' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '安装配置', link: '/guide/configuration' },
            { text: '权限管理', link: '/guide/permissions' },
            { text: '安全设置', link: '/guide/security' },
          ]
        },
        {
          text: '功能模块',
          items: [
            { text: '消息管理', link: '/tools/messaging' },
            { text: '云文档', link: '/tools/docs' },
            { text: '多维表格', link: '/tools/bitable' },
            { text: '日历日程', link: '/tools/calendar' },
            { text: '任务管理', link: '/tools/tasks' },
            { text: '知识库', link: '/tools/wiki' },
            { text: '云盘', link: '/tools/drive' },
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wycbugaibot/openclaw-lark' }
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 Lark Team'
    }
  }
})
