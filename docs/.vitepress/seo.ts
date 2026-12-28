import type { HeadConfig } from 'vitepress'

export const SITE_URL = 'https://sidelo.tsunstudio.cv/'
export const SITE_NAME = 'Sidelo'
export const APP_NAME = 'Sidelo Installer'
export const APP_VERSION = '1.0.0'
export const APP_PACKAGE = 'io.sidelo.installer'
export const APP_REPO = 'https://github.com/Saeed-io/Sidelo-Installer'
export const APP_RELEASES = 'https://github.com/Saeed-io/Sidelo-Installer/releases'
export const OG_IMAGE = 'https://sidelo.tsunstudio.cv/sidelo-logo.png'

export function pageCanonicalUrl(page: string): string {
  const normalized = page.replace(/\\/g, '/')
  if (normalized === '404.md' || normalized === 'index.md') return SITE_URL
  if (normalized.endsWith('/index.md')) {
    return SITE_URL + normalized.slice(0, -'index.md'.length)
  }
  return SITE_URL + normalized.replace(/\.md$/, '.html')
}

export function isChinesePage(page: string): boolean {
  return page.replace(/\\/g, '/').startsWith('zh/')
}

export function alternateUrls(page: string): { en: string; zh: string } {
  const normalized = page.replace(/\\/g, '/')
  if (normalized === '404.md') {
    return { en: SITE_URL, zh: SITE_URL + 'zh/' }
  }
  if (normalized.startsWith('zh/')) {
    const rest = normalized.slice(3)
    return {
      en: pageCanonicalUrl(rest),
      zh: pageCanonicalUrl(normalized)
    }
  }
  return {
    en: pageCanonicalUrl(normalized),
    zh: pageCanonicalUrl('zh/' + normalized)
  }
}

function jsonLd(data: unknown): HeadConfig {
  return ['script', { type: 'application/ld+json' }, JSON.stringify(data)]
}

export function softwareApplicationLd(locale: 'en' | 'zh') {
  const description =
    locale === 'zh'
      ? 'Sidelo（也称 Sidelo Installer）是一款开源 Android 软件包安装器，支持 APK、APKS、APKM 与 XAPK。'
      : 'Sidelo, also called Sidelo Installer, is an open-source Android package installer for APK, APKS, APKM and XAPK files.'

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: APP_NAME,
    alternateName: ['Sidelo', 'Sidelo by TSun Studio'],
    description,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Android 8.0+',
    softwareVersion: APP_VERSION,
    url: SITE_URL,
    image: OG_IMAGE,
    downloadUrl: APP_RELEASES,
    installUrl: APP_RELEASES,
    softwareHelp: SITE_URL + 'guide/intro.html',
    identifier: APP_PACKAGE,
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    },
    author: {
      '@type': 'Organization',
      name: 'TSun Studio',
      url: SITE_URL
    },
    publisher: {
      '@type': 'Organization',
      name: 'TSun Studio'
    },
    sameAs: [APP_REPO, APP_RELEASES]
  }
}

export function websiteLd(locale: 'en' | 'zh') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: APP_NAME,
    url: locale === 'zh' ? SITE_URL + 'zh/' : SITE_URL,
    inLanguage: locale === 'zh' ? 'zh-CN' : 'en',
    publisher: {
      '@type': 'Organization',
      name: 'TSun Studio'
    }
  }
}

type FaqItem = { q: string; a: string }

const FAQ_EN: FaqItem[] = [
  {
    q: 'What is Sidelo?',
    a: 'Sidelo, also called Sidelo Installer, is an open-source Android package installer from TSun Studio. It installs APK, APKS, APKM and XAPK files. The Android package id is io.sidelo.installer.'
  },
  {
    q: 'Can Sidelo fix a broken or incompatible APK?',
    a: 'No. Sidelo cannot repair a corrupted APK or make an incompatible package compatible. On a stock Android system, an update signed with a different certificate is blocked. Download a complete package that matches the device and the installed app signature.'
  },
  {
    q: 'Does Sidelo bypass Play Protect or other Android security checks?',
    a: 'No. Sidelo uses Android package installation APIs. Play Protect, unknown-app permissions, and OEM security prompts still apply. Only install packages you trust.'
  },
  {
    q: 'When do I need Shizuku or root?',
    a: 'Basic installs work as a normal user app after you grant install permission. Silent installs, installer locking, custom installer package names, and many downgrade paths need Shizuku, Root, or another privileged authorizer.'
  },
  {
    q: 'The system Package installer keeps stopping. What should I do?',
    a: 'Restart the phone, clear the system Package installer cache, free storage, and retry. If the APK is valid and only the stock installer UI is failing, you can open the same file with Sidelo.'
  }
]

const FAQ_ZH: FaqItem[] = [
  {
    q: 'Sidelo 是什么？',
    a: 'Sidelo 也称 Sidelo Installer，是 TSun Studio 推出的开源 Android 软件包安装器，支持 APK、APKS、APKM 与 XAPK。应用包名为 io.sidelo.installer。'
  },
  {
    q: 'Sidelo 能修复损坏或不兼容的 APK 吗？',
    a: '不能。Sidelo 无法修复损坏的安装包，也无法让不兼容的软件包变得兼容。在未修改的 Android 系统上，签名不一致的更新会被拦截。请重新下载完整且与设备和已安装应用签名匹配的安装包。'
  },
  {
    q: 'Sidelo 能绕过 Play Protect 或其他系统安全检查吗？',
    a: '不能。Sidelo 使用 Android 的软件包安装接口。Play Protect、未知应用安装权限和厂商安全提示仍然有效。请只安装你信任的安装包。'
  },
  {
    q: '什么时候需要 Shizuku 或 Root？',
    a: '普通安装在授予安装权限后即可作为用户应用完成。静默安装、锁定默认安装器、自定义安装器包名，以及许多降级场景需要 Shizuku、Root 或其他特权授权器。'
  },
  {
    q: '系统软件包安装器反复停止怎么办？',
    a: '先重启手机，清除系统软件包安装器缓存，释放存储空间后重试。如果 APK 有效、只是系统安装器界面失败，可以用 Sidelo 打开同一文件。'
  }
]

export function faqLd(locale: 'en' | 'zh') {
  const items = locale === 'zh' ? FAQ_ZH : FAQ_EN
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  }
}

type HowToStep = { name: string; text: string }

const HOWTO: Record<string, { en: { name: string; description: string; steps: HowToStep[] }; zh: { name: string; description: string; steps: HowToStep[] } }> = {
  'guide/package-installer-not-working.md': {
    en: {
      name: 'Fix Android Package installer when it is not working or keeps stopping',
      description:
        'Restart the phone, clear the system Package installer cache, free storage, and retry the APK. Use another installer only after the package itself is known to be valid.',
      steps: [
        { name: 'Restart the phone', text: 'A reboot clears a stuck Package installer process and pending install sessions.' },
        { name: 'Clear Package installer cache', text: 'Open Settings, Apps, show system apps, open Package installer, then clear cache. Clear storage only if cache is not enough.' },
        { name: 'Free storage and retry', text: 'Leave several hundred megabytes free, download the APK again if needed, and install from Files or the browser.' },
        { name: 'Try a user-space installer', text: 'If the stock installer UI keeps crashing but the package is valid, install Sidelo and open the same APK with Sidelo Installer.' }
      ]
    },
    zh: {
      name: '修复 Android 软件包安装器无法使用或反复停止',
      description: '重启手机，清除系统软件包安装程序缓存，释放存储空间后重试。确认安装包本身有效后，再考虑更换安装器。',
      steps: [
        { name: '重启手机', text: '重启可以结束卡住的安装器进程和未完成的安装会话。' },
        { name: '清除软件包安装程序缓存', text: '打开设置、应用，显示系统应用，进入软件包安装程序或 Package installer，先清除缓存。缓存无效时再清除存储。' },
        { name: '释放空间并重试', text: '预留数百 MB 可用空间，必要时重新下载 APK，再从文件管理或浏览器安装。' },
        { name: '尝试用户态安装器', text: '如果系统安装器界面反复崩溃，但安装包本身有效，可以安装 Sidelo，并用 Sidelo Installer 打开同一个 APK。' }
      ]
    }
  },
  'guide/apk-not-installing.md': {
    en: {
      name: 'Fix an APK that will not install on Android',
      description:
        'Check the download, Android version, storage, unknown-app permission, and signature conflict before retrying the install.',
      steps: [
        { name: 'Download the package again', text: 'A truncated or renamed file often causes App not installed, Package appears to be invalid, or Parse error.' },
        { name: 'Confirm compatibility', text: 'Match the APK to the phone CPU architecture and Android version. An incompatible package cannot be forced to install.' },
        { name: 'Allow installs from the source app', text: 'On Android 8 and later, grant Install unknown apps to the browser or file manager that opened the APK.' },
        { name: 'Resolve signature conflicts', text: 'If you are updating the same app from the same publisher, download the official update. If the installed app uses a different signature, uninstall it first. That removes app data.' },
        { name: 'Retry with Sidelo if the stock installer fails', text: 'If the file is valid and the system installer UI is the problem, open the APK, APKS, APKM, or XAPK with Sidelo Installer.' }
      ]
    },
    zh: {
      name: '修复 Android 上无法安装的 APK',
      description: '先检查下载是否完整、系统版本、存储空间、未知应用安装权限和签名冲突，再重试安装。',
      steps: [
        { name: '重新下载安装包', text: '下载不完整或被改名的文件，常常会提示应用未安装、安装包似乎无效或解析软件包时出现问题。' },
        { name: '确认兼容性', text: '让 APK 匹配手机 CPU 架构和 Android 版本。不兼容的安装包无法被强制安装。' },
        { name: '允许来源应用安装未知应用', text: 'Android 8 及以上需要给打开 APK 的浏览器或文件管理器授予安装未知应用权限。' },
        { name: '处理签名冲突', text: '如果这是同一发布者的同一应用更新，请下载官方更新。如果已安装应用使用不同签名，需要先卸载。卸载会删除应用数据。' },
        { name: '系统安装器失败时再用 Sidelo 重试', text: '如果文件有效、问题出在系统安装器界面，可用 Sidelo Installer 打开 APK、APKS、APKM 或 XAPK。' }
      ]
    }
  },
  'guide/install-apk-xapk-apks-apkm.md': {
    en: {
      name: 'Install APK, APKS, APKM, or XAPK files on Android with Sidelo',
      description: 'Download Sidelo Installer, grant install permission, and open the package file with Sidelo.',
      steps: [
        { name: 'Download Sidelo', text: 'Install Sidelo Installer 1.0.0 from the official GitHub Releases page.' },
        { name: 'Grant install permission', text: 'Allow Sidelo to install unknown apps, plus notifications and file access when the app asks.' },
        { name: 'Open the package', text: 'Open the APK, APKS, APKM, or XAPK from Files or the browser and choose Sidelo.' },
        { name: 'Confirm the install', text: 'Review the app name, version, and permissions, then confirm. As a normal user app, silent installs need Shizuku or Root. When Sidelo runs as the system package installer, it can install silently without an extra authorizer.' }
      ]
    },
    zh: {
      name: '使用 Sidelo 在 Android 上安装 APK、APKS、APKM 或 XAPK',
      description: '下载 Sidelo Installer，授予安装权限，然后用 Sidelo 打开安装包。',
      steps: [
        { name: '下载 Sidelo', text: '从官方 GitHub Releases 安装 Sidelo Installer 1.0.0。' },
        { name: '授予安装权限', text: '允许 Sidelo 安装未知应用，并在应用请求时授予通知和文件访问权限。' },
        { name: '打开安装包', text: '从文件管理或浏览器打开 APK、APKS、APKM 或 XAPK，并选择 Sidelo。' },
        { name: '确认安装', text: '核对应用名称、版本和权限后确认安装。作为普通用户应用时，静默安装需要 Shizuku 或 Root。当 Sidelo 作为系统软件包安装器运行时，无需额外授权器也可以静默安装。' }
      ]
    }
  }
}

export function howToLd(page: string, locale: 'en' | 'zh') {
  const key = page.replace(/\\/g, '/').replace(/^zh\//, '')
  const entry = HOWTO[key]
  if (!entry) return null
  const copy = entry[locale]
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: copy.name,
    description: copy.description,
    step: copy.steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text
    }))
  }
}

export function pageHead(options: {
  page: string
  title: string
  description: string
}): HeadConfig[] {
  const { page, title, description } = options
  const url = pageCanonicalUrl(page)
  const zh = isChinesePage(page)
  const locale = zh ? 'zh' : 'en'
  const alts = alternateUrls(page)
  const ogLocale = zh ? 'zh_CN' : 'en_US'
  const ogLocaleAlt = zh ? 'en_US' : 'zh_CN'
  const isHome = page === 'index.md' || page === 'zh/index.md'
  const normalized = page.replace(/\\/g, '/')
  const isFaq = normalized === 'guide/faq.md' || normalized === 'zh/guide/faq.md'
  const howTo = howToLd(normalized, locale)

  const head: HeadConfig[] = [
    ['meta', { property: 'og:type', content: isHome ? 'website' : 'article' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:locale', content: ogLocale }],
    ['meta', { property: 'og:locale:alternate', content: ogLocaleAlt }],
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:image', content: OG_IMAGE }],
    ['meta', { property: 'og:image:alt', content: 'Sidelo Installer logo' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: title }],
    ['meta', { name: 'twitter:description', content: description }],
    ['meta', { name: 'twitter:image', content: OG_IMAGE }],
    ['meta', { name: 'twitter:url', content: url }],
    ['link', { rel: 'canonical', href: url }],
    ['link', { rel: 'alternate', hreflang: 'en', href: alts.en }],
    ['link', { rel: 'alternate', hreflang: 'zh-CN', href: alts.zh }],
    ['link', { rel: 'alternate', hreflang: 'x-default', href: alts.en }]
  ]

  if (isHome) {
    head.push(jsonLd(softwareApplicationLd(locale)))
    head.push(jsonLd(websiteLd(locale)))
  }
  if (isFaq) {
    head.push(jsonLd(faqLd(locale)))
  }
  if (howTo) {
    head.push(jsonLd(howTo))
  }

  return head
}
