import { defineConfig } from 'vitepress'
import { pageHead, SITE_URL } from './seo'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  head: [
    ['meta', { charset: 'utf-8' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    ['meta', { name: 'theme-color', content: '#111111' }],
    ['meta', { name: 'author', content: 'TSun Studio' }],
    ['meta', { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' }],
    ['link', { rel: 'preconnect', href: 'https://github.com' }],
    ['link', { rel: 'dns-prefetch', href: 'https://github.com' }],
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'icon', href: '/favicon.png', type: 'image/png' }],
    ['link', { rel: 'shortcut icon', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['link', { rel: 'sitemap', href: '/sitemap.xml' }]
  ],
  base: '/',
  title: 'Sidelo',
  titleTemplate: ':title | Sidelo',
  description:
    'Sidelo, also called Sidelo Installer, is an open-source Android package installer for APK, APKS, APKM and XAPK files.',

  sitemap: {
    hostname: SITE_URL,
    lastmodDateOnly: false
  },

  lastUpdated: true,

  transformPageData(pageData) {
    const rawTitle = pageData.title || 'Sidelo'
    const title = rawTitle.endsWith(' | Sidelo') ? rawTitle : `${rawTitle} | Sidelo`
    const description =
      pageData.description ||
      'Sidelo, also called Sidelo Installer, is an open-source Android package installer for APK, APKS, APKM and XAPK files.'

    pageData.frontmatter.head = pageHead({
      page: pageData.relativePath,
      title,
      description
    })
  },

  lang: 'en-US',

  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'Sidelo',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Saeed-io/Sidelo-Installer' }
    ],

    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭'
                }
              }
            }
          }
        }
      }
    }
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: 'Guide', link: '/guide/intro' },
          { text: 'Fix installs', link: '/guide/troubleshooting' },
          { text: 'Download', link: 'https://github.com/Saeed-io/Sidelo-Installer/releases' }
        ],

        sidebar: [
          {
            text: 'Recent Updates',
            items: [{ text: '1.0.0 Highlights', link: '/guide/recent-updates' }]
          },
          {
            text: 'User Guide',
            items: [
              { text: 'What is Sidelo Installer?', link: '/guide/intro' },
              { text: 'Installation', link: '/guide/installation' },
              { text: 'Quick Start', link: '/guide/quick-start' },
              { text: 'Install APK, XAPK, APKS, APKM', link: '/guide/install-apk-xapk-apks-apkm' }
            ]
          },
          {
            text: 'Fix install problems',
            items: [
              { text: 'Troubleshooting', link: '/guide/troubleshooting' },
              { text: 'Package installer not working', link: '/guide/package-installer-not-working' },
              { text: 'APK not installing', link: '/guide/apk-not-installing' }
            ]
          },
          {
            text: 'Advanced Features',
            items: [
              { text: 'Profiles & Scopes', link: '/guide/profiles' },
              { text: 'System Integration', link: '/guide/system-integration' },
              { text: 'App Settings', link: '/guide/app-settings' },
              { text: 'Laboratory', link: '/guide/laboratory' }
            ]
          },
          {
            text: 'Install Options',
            items: [
              { text: 'Parameters', link: '/guide/install-options' },
              { text: 'Exceptions', link: '/guide/exceptions' }
            ]
          },
          {
            text: 'Support',
            items: [
              { text: 'FAQ', link: '/guide/faq' }
            ]
          }
        ],

        footer: {
          message: 'Released under the GPL-3.0 License.',
          copyright: 'Sidelo by TSun Studio.'
        },

        docFooter: {
          prev: 'Previous Page',
          next: 'Next Page'
        },
        editLink: {
          pattern: 'https://github.com/Saeed-io/Sidelo-Installer-Website/edit/main/docs/:path',
          text: 'Edit this page on GitHub'
        }
      }
    },

    zh: {
      label: '简体中文',
      lang: 'zh',
      link: '/zh/',
      title: 'Sidelo',
      description: 'Sidelo（也称 Sidelo Installer）是一款开源 Android 软件包安装器，支持 APK、APKS、APKM 与 XAPK。',

      themeConfig: {
        nav: [
          { text: '首页', link: '/zh/' },
          { text: '指南', link: '/zh/guide/intro' },
          { text: '安装故障', link: '/zh/guide/troubleshooting' },
          { text: '下载', link: 'https://github.com/Saeed-io/Sidelo-Installer/releases' }
        ],

        sidebar: [
          {
            text: '近期更新',
            items: [{ text: '1.0.0 主要变化', link: '/zh/guide/recent-updates' }]
          },
          {
            text: '用户指南',
            items: [
              { text: '什么是 Sidelo Installer?', link: '/zh/guide/intro' },
              { text: '安装指南', link: '/zh/guide/installation' },
              { text: '快速开始', link: '/zh/guide/quick-start' },
              { text: '安装 APK / XAPK / APKS / APKM', link: '/zh/guide/install-apk-xapk-apks-apkm' }
            ]
          },
          {
            text: '安装故障排查',
            items: [
              { text: '故障排查', link: '/zh/guide/troubleshooting' },
              { text: '软件包安装器无法使用', link: '/zh/guide/package-installer-not-working' },
              { text: 'APK 无法安装', link: '/zh/guide/apk-not-installing' }
            ]
          },
          {
            text: '高级功能',
            items: [
              { text: '用户配置文件', link: '/zh/guide/profiles' },
              { text: '系统集成', link: '/zh/guide/system-integration' },
              { text: '应用设置', link: '/zh/guide/app-settings' },
              { text: '实验室', link: '/zh/guide/laboratory' }
            ]
          },
          {
            text: '安装选项',
            items: [
              { text: '参数设定', link: '/zh/guide/install-options' },
              { text: '异常处理', link: '/zh/guide/exceptions' }
            ]
          },
          {
            text: '支持',
            items: [
              { text: '常见问题', link: '/zh/guide/faq' }
            ]
          }
        ],

        footer: {
          message: '基于 GPL-3.0 协议发布',
          copyright: 'Sidelo by TSun Studio。'
        },

        docFooter: {
          prev: '上一页',
          next: '下一页'
        },
        outline: {
          label: '页面导航'
        },
        lastUpdated: {
          text: '最后更新于'
        },
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '回到顶部',
        darkModeSwitchLabel: '主题',

        editLink: {
          pattern: 'https://github.com/Saeed-io/Sidelo-Installer-Website/edit/main/docs/:path',
          text: '在 GitHub 上编辑此页'
        }
      }
    }
  }
})
