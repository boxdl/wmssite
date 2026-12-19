import { defineConfig } from 'vitepress'

const nav = [
  {
    "text": "首页",
    "link": "/"
  },
  {
    "text": "加入服务器",
    "link": "/join"
  },
  {
    "text": "玩法",
    "link": "/features"
  },
  {
    "text": "新手指南",
    "link": "/guide"
  },
  {
    "text": "版本",
    "link": "/updates"
  },
  {
    "text": "FAQ",
    "link": "/faq"
  },
  {
    "text": "Wiki",
    "link": "https://wiki.wanys.xyz/"
  }
]

const sidebar = [
  {
    "text": "开始",
    "items": [
      {
        "text": "首页",
        "link": "/"
      },
      {
        "text": "加入服务器",
        "link": "/join"
      },
      {
        "text": "新手指南",
        "link": "/guide"
      }
    ]
  },
  {
    "text": "内容",
    "items": [
      {
        "text": "玩法系统",
        "link": "/features"
      },
      {
        "text": "版本更新",
        "link": "/updates"
      },
      {
        "text": "常见问题",
        "link": "/faq"
      }
    ]
  },
  {
    "text": "资料库",
    "items": [
      {
        "text": "装备图鉴",
        "link": "https://wiki.wanys.xyz/equipment"
      },
      {
        "text": "升级路线",
        "link": "https://wiki.wanys.xyz/upgrade"
      },
      {
        "text": "副本图鉴",
        "link": "https://wiki.wanys.xyz/maps/"
      },
      {
        "text": "怪物图鉴",
        "link": "https://wiki.wanys.xyz/mobs/"
      },
      {
        "text": "BOSS 图鉴",
        "link": "https://wiki.wanys.xyz/bosses/"
      }
    ]
  }
]

export default defineConfig({
  title: 'WMSMC服务器 · 官网',
  description: '三周目 长期服：13 张剧情副本地图、12 层专属 BOSS、完整锻造与经济循环。',
  lang: 'zh-CN',
  cleanUrls: false,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#0093fd' }],
    ['meta', { property: 'og:title', content: 'WMSMC服务器 · 官网' }],
    ['meta', { property: 'og:description', content: '三周目 长期服：13 张剧情副本地图、12 层专属 BOSS、完整锻造与经济循环。' }],
  ],
  themeConfig: {
    nav,
    sidebar,
    outline: { level: [2, 3] },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除查询条件',
            backButtonTitle: '关闭搜索',
            noResultsText: '无法找到相关结果',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    socialLinks: [
      { icon: 'discord', link: 'https://wiki.wanys.xyz/' },
    ],
    footer: {
      message: '本站为纯静态页面，内容与游戏内实际为准。',
      copyright: 'WMS 服务器',
    },
  },
})
