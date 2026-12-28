---
title: Android 安装故障排查
description: "排查系统软件包安装器异常、APK 安装失败、应用未安装和解析错误。系统安装器界面损坏时，可将 Sidelo Installer 作为替代安装器。"
---

# Android 安装故障排查

APK 无法安装时，先确认具体错误。安装器崩溃、下载不完整和应用不兼容，需要不同的处理方式。Sidelo（也称 **Sidelo Installer**）可以替换损坏的安装界面，但无法修复损坏、不兼容或签名错误的安装包。

## 按问题选择说明

| 你看到的情况 | 从这里开始 |
| :--- | :--- |
| 软件包安装器反复停止、已停止，或安装确认界面不出现 | [软件包安装器无法使用](./package-installer-not-working.md) |
| APK 安装器无法使用、应用安装器无法使用、无法安装 APK、安装失败 | [APK 无法安装](./apk-not-installing.md) |
| 应用未安装、安装包似乎无效、应用不兼容、解析错误、解析软件包时出现问题 | [APK 无法安装](./apk-not-installing.md) |
| 拿到的是 XAPK、APKS 或 APKM，系统安装器无法打开 | [安装 APK、XAPK、APKS 与 APKM](./install-apk-xapk-apks-apkm.md) |
| Sidelo 自己提示分析或安装错误 | [异常处理](./exceptions.md) |

## 多数失败都适用的检查

1. 重启手机。卡住的安装会话经常会在重启后消失。
2. 确认文件已经下载完成，并且仍保留原来的 `.apk`、`.apks`、`.apkm` 或 `.xapk` 扩展名。
3. 释放存储空间。Android 需要同时放下安装包和安装后的应用。
4. 在 Android 8 及以上，给打开该文件的浏览器或文件管理器授予 **安装未知应用** 权限。
5. 如果设备上已有同一应用，更新包必须使用相同签名证书。签名不一致时通常会提示 **应用未安装**。
6. 认真阅读 Play Protect 或厂商安全提示。Sidelo 不会绕过这些保护。

## Sidelo 适合处理的情况

- 系统软件包安装器界面崩溃或反复停止，但 APK 本身有效。
- 需要直接安装 APKS、APKM 或 XAPK，而不先手动解压。
- 希望在确认安装前查看权限预览。

Sidelo 1.0.0 的应用包名是 `io.sidelo.installer`。请从 [GitHub Releases](https://github.com/Saeed-io/Sidelo-Installer/releases) 下载。普通安装在授予安装权限后即可完成。作为普通用户应用时，静默安装需要 [Shizuku 或 Root](./quick-start.md)。当 Sidelo 作为系统软件包安装器运行时，无需额外授权器也可以静默安装。锁定默认安装器可以使用 Shizuku、Root 或 Dhizuku。其他多项高级标记仍需要 Shizuku 或 Root。

## Sidelo 无法处理的情况

- APK 损坏、不完整，或根本不是 Android 安装包。
- 应用面向其他 CPU 架构，或要求比当前手机更新的 Android 版本。
- 设备上已安装的同包名应用使用了不同签名。
- 系统软件包管理服务本身异常、存储已满，或设备策略禁止安装。

这时应重新下载完整且兼容的安装包，或先解除设备限制。

## 相关指南

- [什么是 Sidelo Installer？](./intro.md)
- [安装 Sidelo](./installation.md)
- [常见问题](./faq.md)
