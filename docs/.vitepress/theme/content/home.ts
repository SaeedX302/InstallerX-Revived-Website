export type LocaleKey = 'en' | 'zh'

export interface HomeCopy {
  kicker: string
  title: string
  lead: string
  quote: string
  ctaStart: string
  ctaDocs: string
  ctaReleases: string
  ctaRepo: string
  formatsLabel: string
  stats: { value: string; label: string }[]
  featuresEyebrow: string
  featuresTitle: string
  featuresLead: string
  features: { title: string; body: string }[]
  authEyebrow: string
  authTitle: string
  authLead: string
  authModes: {
    id: string
    name: string
    badge: string
    summary: string
    points: string[]
  }[]
  workflowEyebrow: string
  workflowTitle: string
  workflowLead: string
  workflow: { step: string; title: string; body: string }[]
  uiEyebrow: string
  uiTitle: string
  uiLead: string
  uiCards: { title: string; body: string }[]
  supportEyebrow: string
  supportTitle: string
  supportRows: { version: string; sdk: string; status: string; note: string }[]
  supportNote: string
  docsEyebrow: string
  docsTitle: string
  docsLead: string
  docsLinks: { title: string; body: string; href: string }[]
  helpEyebrow: string
  helpTitle: string
  helpLead: string
  helpLinks: { title: string; body: string; href: string }[]
  footerNote: string
  footerLinks: { label: string; href: string; external?: boolean }[]
}

export const HOME_COPY: Record<LocaleKey, HomeCopy> = {
  en: {
    kicker: 'Sidelo by TSun Studio',
    title: 'Sidelo Installer',
    lead: 'Sidelo, also called Sidelo Installer, is an open-source Android package installer for APK, APKS, APKM and XAPK files. Install. Manage. Control.',
    quote: '',
    ctaStart: 'Get started',
    ctaDocs: 'Read the docs',
    ctaReleases: 'GitHub Releases',
    ctaRepo: 'View repository',
    formatsLabel: 'Supported packages',
    stats: [
      { value: 'Android 8–17', label: 'SDK 26–37.0, full support on 14+' },
      { value: '5 formats', label: 'APK, APKS, APKM, XAPK, and ZIP' },
      { value: '4 backends', label: 'Shizuku, Root, Dhizuku, or none' },
      { value: '2 UI engines', label: 'Material 3 Expressive and Miuix' }
    ],
    featuresEyebrow: 'Capabilities',
    featuresTitle: 'Universal compatibility, modern aesthetics, native security.',
    featuresLead: 'The same ideas that drive the app also drive this site: handle every package format, look at home on modern Android, and stay on native APIs except where module flashing requires more.',
    features: [
      {
        title: 'Universal installation',
        body: 'Install APK, APKS, APKM, XAPK, and APKs packed inside ZIP archives without extracting first. Batch mode deduplicates packages and picks the best split set for the device.'
      },
      {
        title: 'Privileged backends',
        body: 'Use Shizuku, Root, Dhizuku, or no authorizer. Silent installs, installer locking, module flashing, and OEM restriction bypasses depend on the backend you choose.'
      },
      {
        title: 'Profiles and scopes',
        body: 'Apply different install modes, flags, users, and authorizers based on the app that started the request. A browser can stay silent while a file manager still shows a dialog.'
      },
      {
        title: 'Install flags and metadata',
        body: 'Set PackageInstaller flags, Dex2oat, installer package name, requester, package source, target user, downgrade, and update ownership from a profile or the install dialog.'
      },
      {
        title: 'Material 3 and Miuix',
        body: 'Switch between Material 3 Expressive and a HyperOS-like Miuix interface. Dynamic color, icon packs, colorful dialogs, and Android 16 Live Activities are first-class.'
      },
      {
        title: 'Native and secure',
        body: 'Standard installs use native Android APIs. Signature analysis, permission preview, package blacklists, multi-user installs, and history/backup are built in.'
      }
    ],
    authEyebrow: 'Authorization',
    authTitle: 'Pick the privilege backend that matches the device.',
    authLead: 'The Home authorizer controls how Sidelo itself performs privileged work. A profile can follow that global choice or override it for a specific source app.',
    authModes: [
      {
        id: 'shizuku',
        name: 'Shizuku',
        badge: 'Recommended',
        summary: 'Shell or root-level privileges depending on how Shizuku was started. Usually faster than a direct Root cold start.',
        points: [
          'Default authorizer for most users',
          'Silent installs and installer locking',
          'Installer package name, DexOpt, and target user',
          'Works with Sui when Shizuku is started that way'
        ]
      },
      {
        id: 'root',
        name: 'Root',
        badge: 'Highest privilege',
        summary: 'Can perform every privileged operation. Performance is usually slightly worse because the helper cold-starts app_process.',
        points: [
          'Full access to privileged tasks',
          'Required for many Android 15+ downgrades',
          'Module flashing with Magisk, KernelSU, or APatch',
          'Best when Shizuku is unavailable'
        ]
      },
      {
        id: 'dhizuku',
        name: 'Dhizuku',
        badge: 'Device owner',
        summary: 'Backed by DevicePolicyManager. Useful on some devices, but limited compared with Shizuku or Root.',
        points: [
          'Can lock the installer and install apps',
          'Cannot set installer package names',
          'Cannot set package source, target user, or DexOpt',
          'Restart Dhizuku if a customized ROM kills it'
        ]
      },
      {
        id: 'none',
        name: 'None',
        badge: 'System limited',
        summary: 'Fully limited by Android. As a system installer it can install silently; as a user app it uses a session and asks for confirmation.',
        points: [
          'No extra privilege service required',
          'System package manager confirms user installs',
          'Advanced flags and silent user installs are unavailable',
          'Dhizuku and none cannot disable ADB verify'
        ]
      }
    ],
    workflowEyebrow: 'Quick start',
    workflowTitle: 'Out of the box, then as deep as you want.',
    workflowLead: 'Complex setup is optional. Home, Profiles, and Settings cover the rest once the first install asks for permissions.',
    workflow: [
      {
        step: '01',
        title: 'Install the APK',
        body: 'Download the unified APK from GitHub Releases. Grant notifications, all-files access, and an authorizer when the first install asks.'
      },
      {
        step: '02',
        title: 'Choose an authorizer',
        body: 'Open Home, pick Shizuku, Root, Dhizuku, or none, then lock Sidelo as the default installer if your ROM allows it.'
      },
      {
        step: '03',
        title: 'Scope a profile',
        body: 'Keep the default profile, or create a scoped profile so each source app gets its own install mode, flags, and authorizer.'
      }
    ],
    uiEyebrow: 'Interface',
    uiTitle: 'Two design languages, one installer.',
    uiLead: 'The app is meant to look native on both AOSP-like systems and HyperOS. The website follows the same tonal, high-contrast language.',
    uiCards: [
      {
        title: 'Material 3 Expressive',
        body: 'Dynamic color on Android 8+, advanced palettes, blur, floating bottom bar, and predictive back. Dialogs can extract color from the package icon.'
      },
      {
        title: 'Miuix',
        body: 'A HyperOS-like engine with optional custom colors. Installation dialogs can show file path and initiator details that power users expect.'
      },
      {
        title: 'System integration',
        body: 'Lock as default installer, fall back to InxLocker on restricted ROMs, or run as the system package manager on matching AOSP or Google builds.'
      }
    ],
    supportEyebrow: 'Compatibility',
    supportTitle: 'Built for current Android, still usable on older releases.',
    supportRows: [
      { version: 'Android 14 – 17', sdk: '34 – 37.0', status: 'Full support', note: 'Recommended for the complete experience.' },
      { version: 'Android 8.0 – 13', sdk: '26 – 33', status: 'Limited support', note: 'Some features depend on the ROM and authorizer.' }
    ],
    supportNote: 'Sidelo 1.0.0 requires Android 8.0 or newer. Full support starts at Android 14.',
    docsEyebrow: 'Documentation',
    docsTitle: 'Guides for daily use and advanced setups.',
    docsLead: 'Start with installation and quick start, then move into profiles, system integration, and install flags when you need finer control.',
    docsLinks: [
      { title: 'Installation', body: 'Release channels, Android versions, and the unified APK.', href: '/guide/installation' },
      { title: 'Quick start', body: 'Permissions, Home, Profiles, Settings, and install modes.', href: '/guide/quick-start' },
      { title: 'Profiles & scopes', body: 'Per-source rules, authorizers, flags, and batch installs.', href: '/guide/profiles' },
      { title: 'System integration', body: 'Default installer locking, InxLocker, and system package manager mode.', href: '/guide/system-integration' }
    ],
    helpEyebrow: 'Install problems',
    helpTitle: 'When the Android installer is broken or an APK will not install.',
    helpLead: 'Start with the stock Package installer, then use Sidelo if you need another installer for APK, XAPK, APKS, or APKM files. Sidelo cannot repair a corrupt, incompatible, or wrongly signed package.',
    helpLinks: [
      { title: 'Package installer not working', body: 'Package installer stopped, keeps stopping, or fails on Samsung and Xiaomi.', href: '/guide/package-installer-not-working' },
      { title: 'APK not installing', body: 'App not installed, parse error, invalid package, or incompatible APK.', href: '/guide/apk-not-installing' },
      { title: 'Install APK, XAPK, APKS, APKM', body: 'Use Sidelo as an Android package installer for split and bundled packages.', href: '/guide/install-apk-xapk-apks-apkm' },
      { title: 'Troubleshooting hub', body: 'Pick the matching install error and follow the next safe step.', href: '/guide/troubleshooting' }
    ],
    footerNote: 'Sidelo by TSun Studio. Released under the GPL-3.0 License.',
    footerLinks: [
      { label: 'Guide', href: '/guide/intro' },
      { label: 'Fix installs', href: '/guide/troubleshooting' },
      { label: 'FAQ', href: '/guide/faq' },
      { label: 'GitHub', href: 'https://github.com/Saeed-io/Sidelo-Installer', external: true }
    ]
  },
  zh: {
    kicker: 'Sidelo by TSun Studio',
    title: 'Sidelo Installer',
    lead: 'Sidelo（也称 Sidelo Installer）是一款开源 Android 软件包安装器，支持 APK、APKS、APKM 与 XAPK。Install. Manage. Control.',
    quote: '',
    ctaStart: '开始了解',
    ctaDocs: '阅读文档',
    ctaReleases: 'GitHub 发行版',
    ctaRepo: '查看仓库',
    formatsLabel: '支持的安装包',
    stats: [
      { value: 'Android 8–17', label: 'SDK 26–37.0，14 及以上完整支持' },
      { value: '5 种格式', label: 'APK、APKS、APKM、XAPK 与 ZIP' },
      { value: '4 种授权', label: 'Shizuku、Root、Dhizuku 或无' },
      { value: '2 套界面', label: 'Material 3 Expressive 与 Miuix' }
    ],
    featuresEyebrow: '核心能力',
    featuresTitle: '全能兼容、现代美学、原生安全。',
    featuresLead: '应用与文档遵循同一套原则：处理几乎所有安装格式，融入现代 Android 外观，并在模块刷写之外坚持使用原生 API。',
    features: [
      {
        title: '全能安装',
        body: '支持 APK、APKS、APKM、XAPK，以及无需解压即可安装 ZIP 中的 APK。批量安装会自动去重，并为当前设备选择最佳分包。'
      },
      {
        title: '特权后端',
        body: '可使用 Shizuku、Root、Dhizuku 或不授权。静默安装、锁定安装器、模块刷写以及绕过部分系统限制，都取决于所选授权方式。'
      },
      {
        title: '配置与作用域',
        body: '根据发起安装的应用，应用不同的安装模式、标记、用户和授权器。浏览器可以静默安装，文件管理器仍可弹出确认对话框。'
      },
      {
        title: '安装标记与元数据',
        body: '可在配置或安装对话框中设置 PackageInstaller 标记、Dex2oat、安装器包名、请求者、软件包来源、目标用户、降级和更新所有权。'
      },
      {
        title: 'Material 3 与 Miuix',
        body: '可在 Material 3 Expressive 与类 HyperOS 的 Miuix 界面间切换。动态取色、图标包、多彩对话框和 Android 16 实时活动均为一等能力。'
      },
      {
        title: '原生与安全',
        body: '标准安装走原生 Android API。内置签名分析、权限预览、应用黑名单、多用户安装，以及历史记录与备份恢复。'
      }
    ],
    authEyebrow: '授权方式',
    authTitle: '按设备条件选择合适的特权后端。',
    authLead: '主页中的全局授权决定 Sidelo 自身如何执行提权操作。配置可以跟随全局选择，也可以为特定来源应用单独覆盖。',
    authModes: [
      {
        id: 'shizuku',
        name: 'Shizuku',
        badge: '推荐',
        summary: '根据 Shizuku 的启动方式获得 shell 或 root 权限。通常比直接 Root 冷启动更快。',
        points: [
          '大多数用户的默认授权方式',
          '支持静默安装和锁定安装器',
          '可设置安装器包名、DexOpt 和目标用户',
          '通过 Sui 启动时同样可用'
        ]
      },
      {
        id: 'root',
        name: 'Root',
        badge: '最高权限',
        summary: '可以执行全部特权操作。由于需要冷启动 app_process，性能通常略弱于 Shizuku。',
        points: [
          '完整覆盖特权任务',
          'Android 15+ 的许多降级场景需要 Root',
          '可配合 Magisk、KernelSU 或 APatch 刷写模块',
          '在无法使用 Shizuku 时作为后备'
        ]
      },
      {
        id: 'dhizuku',
        name: 'Dhizuku',
        badge: '设备所有者',
        summary: '基于 DevicePolicyManager。在部分设备上可用，但能力明显弱于 Shizuku 或 Root。',
        points: [
          '可以锁定安装器并安装应用',
          '无法设置安装器包名',
          '无法设置软件包来源、目标用户或 DexOpt',
          '定制系统杀掉后台后需要重启 Dhizuku'
        ]
      },
      {
        id: 'none',
        name: '无',
        badge: '受系统限制',
        summary: '完全受 Android 限制。作为系统安装器时可静默安装；作为普通应用时走系统会话并请求用户确认。',
        points: [
          '无需额外特权服务',
          '普通安装由系统包管理器确认',
          '高级标记和普通应用静默安装不可用',
          'Dhizuku 与无授权都不能关闭 ADB 校验'
        ]
      }
    ],
    workflowEyebrow: '快速开始',
    workflowTitle: '开箱即用，也可以继续深入。',
    workflowLead: '复杂初始化并不是必须的。第一次安装会按需请求权限，之后用主页、配置和设置即可覆盖日常流程。',
    workflow: [
      {
        step: '01',
        title: '安装 APK',
        body: '从 GitHub Releases 下载统一 APK。首次安装时按提示授予通知、所有文件访问权限，并选择授权方式。'
      },
      {
        step: '02',
        title: '选择授权器',
        body: '打开主页，选择 Shizuku、Root、Dhizuku 或无授权；若系统允许，再将 Sidelo 锁定为默认安装器。'
      },
      {
        step: '03',
        title: '配置作用域',
        body: '直接使用默认配置，或新建作用域配置，让不同来源应用使用各自的安装模式、标记和授权器。'
      }
    ],
    uiEyebrow: '界面',
    uiTitle: '两套设计语言，同一个安装器。',
    uiLead: '应用既要在类 AOSP 系统上显得原生，也要贴近 HyperOS。本站沿用同样的色调表面与高对比排版。',
    uiCards: [
      {
        title: 'Material 3 Expressive',
        body: 'Android 8+ 动态取色、高级调色板、模糊、悬浮底栏和预测性返回。安装对话框还可以从应用图标提取颜色。'
      },
      {
        title: 'Miuix',
        body: '类 HyperOS 的界面引擎，支持时可用自定义颜色。安装对话框可显示文件路径和发起者等高级用户需要的信息。'
      },
      {
        title: '系统集成',
        body: '可锁定为默认安装器，在受限 ROM 上改用 InxLocker，或在匹配的 AOSP / Google 构建上作为系统包管理器运行。'
      }
    ],
    supportEyebrow: '兼容性',
    supportTitle: '面向当前 Android，同时兼容较旧系统。',
    supportRows: [
      { version: 'Android 14 – 17', sdk: '34 – 37.0', status: '完全支持', note: '推荐使用以获得完整体验。' },
      { version: 'Android 8.0 – 13', sdk: '26 – 33', status: '有限支持', note: '部分功能取决于 ROM 与授权方式。' }
    ],
    supportNote: 'Sidelo 1.0.0 需要 Android 8.0 或更高版本。Android 14 起为完整支持。',
    docsEyebrow: '文档',
    docsTitle: '从日常使用到高级部署的完整指南。',
    docsLead: '先阅读安装与快速开始，需要更细控制时再进入配置、系统集成和安装参数。',
    docsLinks: [
      { title: '安装指南', body: '发布通道、系统版本与统一 APK。', href: '/zh/guide/installation' },
      { title: '快速开始', body: '权限、主页、配置、设置与安装模式。', href: '/zh/guide/quick-start' },
      { title: '用户配置文件', body: '按来源规则、授权器、安装标记与批量安装。', href: '/zh/guide/profiles' },
      { title: '系统集成', body: '默认安装器锁定、InxLocker 与系统包管理器模式。', href: '/zh/guide/system-integration' }
    ],
    helpEyebrow: '安装问题',
    helpTitle: '系统安装器异常，或 APK 无法安装时。',
    helpLead: '先检查系统软件包安装器，再在需要时用 Sidelo 安装 APK、XAPK、APKS 或 APKM。Sidelo 无法修复损坏、不兼容或签名错误的安装包。',
    helpLinks: [
      { title: '软件包安装器无法使用', body: '安装器已停止、反复停止，以及三星、小米上的常见情况。', href: '/zh/guide/package-installer-not-working' },
      { title: 'APK 无法安装', body: '应用未安装、解析错误、安装包无效或不兼容。', href: '/zh/guide/apk-not-installing' },
      { title: '安装 APK / XAPK / APKS / APKM', body: '用 Sidelo 作为 Android 软件包安装器处理拆分包和捆绑包。', href: '/zh/guide/install-apk-xapk-apks-apkm' },
      { title: '故障排查入口', body: '按错误类型选择对应说明，并执行下一步安全操作。', href: '/zh/guide/troubleshooting' }
    ],
    footerNote: 'Sidelo by TSun Studio。遵循 GPL-3.0 协议发布。',
    footerLinks: [
      { label: '指南', href: '/zh/guide/intro' },
      { label: '安装故障', href: '/zh/guide/troubleshooting' },
      { label: '常见问题', href: '/zh/guide/faq' },
      { label: 'GitHub', href: 'https://github.com/Saeed-io/Sidelo-Installer', external: true }
    ]
  }
}
