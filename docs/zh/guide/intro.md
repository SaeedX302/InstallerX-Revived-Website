---
title: 什么是 Sidelo Installer?
description: "Sidelo（也称 Sidelo Installer）是一款开源 Android 软件包安装器，支持 APK、APKS、APKM 与 XAPK。应用包名为 io.sidelo.installer。"
---

# 什么是 Sidelo Installer?

**Sidelo**（也称 **Sidelo Installer**）是 TSun Studio 推出的开源 Android 软件包安装器。口号是 **Install. Manage. Control.** 当前版本为 **1.0.0**，Android 应用包名为 `io.sidelo.installer`。

Sidelo 可安装 **APK**、**APKS**、**APKM** 与 **XAPK**。它适合需要比系统软件包安装器更清晰的安装流程的用户，也包括拆分包，以及默认安装界面受限或不稳定的厂商系统。

如果系统安装器崩溃，或 APK 无法安装，请先阅读 [Android 安装故障排查](./troubleshooting.md)。Sidelo 可以替换损坏的安装界面，但无法修复损坏、不兼容或签名错误的安装包，也不会绕过 Play Protect 或其他安全保护。

## 功能特性

Sidelo Installer 的核心理念是将 **全能兼容** 与 **现代美学** 完美结合。

### 全能安装
不同于经常难以处理复杂格式的原生安装器，Sidelo Installer 几乎支持所有格式。它支持标准 **APK** 文件、拆分 APK (**APKS**, **APKM**, **XAPK**)，甚至无需解压直接安装 **ZIP** 归档中的 APK。它还具有强大的 **批量安装** 模式，允许您一次安装多个应用，并自动执行去重和版本控制。

各格式的具体步骤见 [安装 APK、XAPK、APKS 与 APKM](./install-apk-xapk-apks-apkm.md)。

### 原生与安全
Sidelo Installer 优先考虑稳定性和安全性。它避免在标准操作中使用脆弱的 Shell 命令，而是依赖 **原生 Android API**。它内置签名验证，以防范使用 Core Patch 时的篡改风险，并在安装前提供详细的权限预览。对于拥有 **Shizuku** 或 **Root** 权限的用户，它可以执行静默安装并绕过系统限制（例如定制 OS UI 的拦截）。

### 现代美学
该应用的设计旨在外观和体验上都完美融入现代 Android 系统。您可以在 **Material 3 Expressive** 设计或 **Miuix** (类 HyperOS) 界面之间切换。它完全支持深色模式、动态取色、高级调色板，甚至可以在安装对话框或通知中显示系统图标包。同时，Sidelo Installer 会努力跟随 Android 最佳实践，并持续优化性能。

### 高级工具
对于发烧友，Sidelo Installer 提供了标准安装器中没有的功能：
* **按来源配置:** 您可以根据 *发起安装的应用* 自定义安装行为。例如，您可以为浏览器和文件管理器分别应用不同的安装选项（如静默安装或特定标记）。
* **安装来源:** 自定义安装请求者 (Install Requester) 和安装器包名 (Installer Package Name)。
* **降级支持:** 在支持的设备上，允许在保留用户数据的同时降级应用。（Android 15+ 需要 Root 权限）。
* **Dex2oat 优化:** 安装后自动优化应用以获得更好的性能。
* **安装标记 (Install Flags):** 自定义安装标记（例如为特定用户安装、分配受限权限）。
* **应用黑名单:** 禁止安装特定的包名或 SharedUID。

作为普通用户应用时，静默安装需要 Shizuku 或 Root。当 Sidelo 作为系统软件包安装器运行时，无需额外授权器也可以静默安装。锁定安装器可以使用 Shizuku、Root 或 Dhizuku。其他多项高级标记仍需要 Shizuku 或 Root。参见 [快速开始](./quick-start.md)。

## 支持版本

* **完全支持:** Android 14 - Android 17 (SDK 34 - 37.0)
* **有限支持:** Android 8.0 - Android 13 (SDK 26 - 33)

Sidelo 1.0.0 需要 Android 8.0 或更高版本。

## 如何使用 Sidelo Installer?

请参阅 [快速开始](./quick-start.md) 和 [安装指南](./installation.md)。APK 请从 [GitHub Releases](https://github.com/Saeed-io/Sidelo-Installer/releases) 下载。

## 讨论与社区

* **GitHub Issues:** [Sidelo Installer Issues](https://github.com/Saeed-io/Sidelo-Installer/issues)
