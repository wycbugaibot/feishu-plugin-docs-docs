import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "飞书插件文档",
  titleTemplate: ":title - Feishu Plugin Docs",
  description: "OpenClaw 飞书插件详细使用指南",
  lang: "zh-CN",
  locales: {
    root: {
      label: "中文",
      lang: "zh-CN",
      title: "飞书插件文档",
      description: "OpenClaw 飞书插件详细使用指南"
    },
    en: {
      label: "English",
      lang: "en",
      title: "Feishu Plugin Docs",
      description: "OpenClaw Feishu Plugin User Guide"
    }
  },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/getting-started' },
      { text: '配置指南', link: '/guide/configuration' },
      { text: '工具参考', link: '/tools/overview' },
      { text: 'English', link: '/en/' }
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
          text: '进阶',
          items: [
            { text: '调试与错误处理', link: '/guide/troubleshooting' },
            { text: '最佳实践', link: '/guide/best-practices' },
            { text: '高级功能', link: '/guide/advanced' },
            { text: 'API 限制与配额', link: '/guide/limits' },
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
      ],
      '/en/guide/': [
        {
          text: 'Guide',
          items: [
            { text: 'Getting Started', link: '/en/guide/getting-started' },
            { text: 'Configuration', link: '/en/guide/configuration' },
            { text: 'Permissions', link: '/en/guide/permissions' },
            { text: 'Security', link: '/en/guide/security' },
          ]
        },
        {
          text: 'Advanced',
          items: [
            { text: 'Troubleshooting', link: '/en/guide/troubleshooting' },
            { text: 'Best Practices', link: '/en/guide/best-practices' },
            { text: 'Advanced Features', link: '/en/guide/advanced' },
            { text: 'API Limits', link: '/en/guide/limits' },
          ]
        },
        {
          text: 'Tools',
          items: [
            { text: 'Messaging', link: '/en/tools/messaging' },
            { text: 'Docs', link: '/en/tools/docs' },
            { text: 'Bitable', link: '/en/tools/bitable' },
            { text: 'Calendar', link: '/en/tools/calendar' },
            { text: 'Tasks', link: '/en/tools/tasks' },
            { text: 'Wiki', link: '/en/tools/wiki' },
            { text: 'Drive', link: '/en/tools/drive' },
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
