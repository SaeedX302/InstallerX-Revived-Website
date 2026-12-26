import { defineConfig } from 'vitepress'

const SITE_URL = 'https://saeedx302.github.io/Sidelo-Installer-Website/'

function pageCanonicalUrl(page: string): string {
  const normalized = page.replace(/\\/g, '/')
  if (normalized === '404.md' || normalized === 'index.md') return SITE_URL
  if (normalized.endsWith('/index.md')) {
    return SITE_URL + normalized.slice(0, -'index.md'.length)
  }
  return SITE_URL + normalized.replace(/\.md$/, '.html')
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // --- 全局通用配置 (Global Config) ---
  head: [
    ['meta', { charset: 'utf-8' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    ['meta', { name: 'theme-color', content: '#111111' }],

    // SEO Meta Tags
    ['meta', { name: 'keywords', content: 'Sidelo, Sidelo Installer, Android installer, APK installer, XAPK, APKS, package manager' }],
    ['meta', { name: 'author', content: 'TSun Studio' }],
    ['meta', { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Sidelo Installer' }],
    ['meta', { property: 'og:description', content: 'Sidelo Installer: A modern, open-source Android package installer supporting APK, APKS, APKM and XAPK files.' }],
    ['meta', { property: 'og:image', content: 'https://saeedx302.github.io/Sidelo-Installer-Website/sidelo-logo.png' }],
    ['meta', { property: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { property: 'twitter:title', content: 'Sidelo Installer' }],
    ['meta', { property: 'twitter:description', content: 'Install. Manage. Control.' }],
    ['meta', { property: 'twitter:image', content: 'https://saeedx302.github.io/Sidelo-Installer-Website/sidelo-logo.png' }],

    // Preconnect to external resources
    ['link', { rel: 'preconnect', href: 'https://github.com' }],
    ['link', { rel: 'dns-prefetch', href: 'https://github.com' }],

    // Icon
    ['link', { rel: 'icon', href: '/Sidelo-Installer-Website/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'icon', href: '/Sidelo-Installer-Website/favicon.png', type: 'image/png' }],
    ['link', { rel: 'shortcut icon', href: '/Sidelo-Installer-Website/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/Sidelo-Installer-Website/apple-touch-icon.png' }],

    // JSON-LD Structured Data
    ['script', { type: 'application/ld+json' }, JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      'name': 'Sidelo Installer',
      'description': 'Sidelo Installer: A modern, open-source Android package installer supporting APK, APKS, APKM and XAPK files.',
      'applicationCategory': 'UtilitiesApplication',
      'operatingSystem': 'Android',
      'url': 'https://saeedx302.github.io/Sidelo-Installer-Website/',
      'image': 'https://saeedx302.github.io/Sidelo-Installer-Website/sidelo-logo.png',
      'author': {
        '@type': 'Organization',
        'name': 'TSun Studio'
      }
    })],

    // Sitemap and RSS feed links
    ['link', { rel: 'sitemap', href: '/Sidelo-Installer-Website/sitemap.xml' }]
  ],
  base: '/Sidelo-Installer-Website/',
  title: "Sidelo",
  description: "Sidelo Installer: A modern, open-source Android package installer supporting APK, APKS, APKM and XAPK files.",

  sitemap: {
    hostname: 'https://saeedx302.github.io/Sidelo-Installer-Website/',
    lastmodDateOnly: false
  },

  lastUpdated: true,

  transformHead({ page }) {
    const url = pageCanonicalUrl(page)
    return [
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'twitter:url', content: url }],
      ['link', { rel: 'canonical', href: url }]
    ]
  },

  // 默认语言 (当不匹配任何路径时)
  lang: 'en-US',

  themeConfig: {
    // 全局共享的主题配置 (Logo, 社交链接, 搜索)
    // 这些不需要根据语言改变
    logo: '/favicon.svg',
    siteTitle: 'Sidelo',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/SaeedX302/Sidelo-Installer' }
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

  // --- 多语言配置 (Locales) ---
  locales: {
    // === 英文 (默认根目录) ===
    root: {
      label: 'English',
      lang: 'en',
      themeConfig: {
        // 英文导航栏
        nav: [
          { text: 'Home', link: '/' },
          { text: 'Guide', link: '/guide/intro' },
          { text: 'Download', link: 'https://github.com/SaeedX302/Sidelo-Installer/releases' }
        ],

        // 英文侧边栏
        sidebar: [
          {
            text: 'Recent Updates',
            items: [{ text: '26.09 Highlights', link: '/guide/recent-updates' }]
          },
          {
            text: 'User Guide',
            items: [
              { text: 'What is Sidelo Installer?', link: '/guide/intro' },
              { text: 'Installation', link: '/guide/installation' },
              { text: 'Quick Start', link: '/guide/quick-start' }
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

        // 英文页脚
        footer: {
          message: 'Released under the GPL-3.0 License.',
          copyright: 'Sidelo by TSun Studio.'
        },

        // 英文界面文字
        docFooter: {
          prev: 'Previous Page',
          next: 'Next Page'
        },
        editLink: {
          pattern: 'https://github.com/SaeedX302/Sidelo-Installer-Website/edit/main/docs/:path',
          text: 'Edit this page on GitHub'
        }
      }
    },

    // === 中文 (位于 /zh/ 目录) ===
    zh: {
      label: '简体中文',
      lang: 'zh',
      link: '/zh/', // 这里对应 docs/zh/ 目录

      // 中文特定的 SEO 信息
      title: "Sidelo",
      description: "Sidelo Installer：现代、开源的 Android 软件包安装器，支持 APK、APKS、APKM 与 XAPK。",

      themeConfig: {
        // 中文导航栏
        nav: [
          { text: '首页', link: '/zh/' },
          { text: '指南', link: '/zh/guide/intro' },
          { text: '下载', link: 'https://github.com/SaeedX302/Sidelo-Installer/releases' }
        ],

        // 中文侧边栏 (链接路径都要加 /zh/ 前缀)
        sidebar: [
          {
            text: '近期更新',
            items: [{ text: '26.09 主要变化', link: '/zh/guide/recent-updates' }]
          },
          {
            text: '用户指南',
            items: [
              { text: '什么是 Sidelo Installer?', link: '/zh/guide/intro' },
              { text: '安装指南', link: '/zh/guide/installation' },
              { text: '快速开始', link: '/zh/guide/quick-start' }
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

        // 中文页脚
        footer: {
          message: '基于 GPL-3.0 协议发布',
          copyright: 'Sidelo by TSun Studio。'
        },

        // 中文界面文字本地化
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
          pattern: 'https://github.com/SaeedX302/Sidelo-Installer-Website/edit/main/docs/:path',
          text: '在 GitHub 上编辑此页'
        }
      }
    }
  }
})
