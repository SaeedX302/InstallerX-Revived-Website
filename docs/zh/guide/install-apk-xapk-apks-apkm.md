---
title: Android 上的 APK、XAPK、APKS 与 APKM 安装器
description: "使用 Sidelo Installer 作为 Android 软件包安装器，安装 APK、XAPK、APKS 与 APKM。了解各格式含义，以及如何在不解压的情况下安装。"
---

# Android 上的 APK、XAPK、APKS 与 APKM 安装器

系统自带的 Android 软件包安装器主要面向单个 **APK**。现在很多应用会以拆分包或捆绑包发布。**Sidelo**（也称 **Sidelo Installer**）是一款开源 Android 软件包安装器，支持 **APK**、**APKS**、**APKM** 与 **XAPK**。

当前版本：**1.0.0**。应用包名：`io.sidelo.installer`。下载地址：[GitHub Releases](https://github.com/Saeed-io/Sidelo-Installer/releases)。

## 各文件类型分别是什么

| 格式 | 内容 | 系统安装器 |
| :--- | :--- | :--- |
| **APK** | 单个 Android 应用安装包 | 通常可以直接打开 |
| **APKS** | 同一应用的一组拆分 APK | 常常无法把整组文件当作一个安装包处理 |
| **APKM** | APKMirror 风格的基础包加分包捆绑 | 通常需要捆绑包安装器 |
| **XAPK** | APK 或分包，外加 OBB 等额外数据 | 通常无法直接安装该压缩包 |

Sidelo 还可以安装 ZIP 压缩包中的 APK，并支持批量安装。参见 [什么是 Sidelo Installer？](./intro.md)。

## 安装 Sidelo

1. 从 [GitHub Releases](https://github.com/Saeed-io/Sidelo-Installer/releases) 下载 Sidelo 1.0.0 APK。
2. 用当前系统安装器打开该 APK 并确认。
3. 打开 Sidelo，按首次使用提示授予通知、文件访问和安装权限。
4. 可选：在主页选择 Shizuku、Root、Dhizuku 或无授权。对应授权器未运行时，特权功能不可用。

完整说明见 [安装指南](./installation.md) 和 [快速开始](./quick-start.md)。

## 安装 APK

1. 把 APK 保存到下载目录或其他可以打开的文件夹。
2. 打开文件并选择 **Sidelo**。
3. 核对应用名称、版本和权限。
4. 确认安装。

如果 Android 提示应用未安装，请先查看 [APK 无法安装](./apk-not-installing.md)，再重试。

## 安装 XAPK、APKS 或 APKM

1. 保留原始捆绑包，不要改名为 `.apk`。
2. 打开 `.xapk`、`.apks` 或 `.apkm` 文件，并选择 **Sidelo**。
3. 让 Sidelo 读取分包，并选择匹配当前设备的组合。
4. 确认安装。

如果分析提示缺少分包或压缩包损坏，请重新下载捆绑包。Sidelo 无法补出缺失分包，也不能修复损坏的压缩包。

XAPK 可能包含 OBB 或其他额外数据。Sidelo 是软件包安装器；如果游戏在 APK 安装完成后仍需要额外数据，请按该应用自己的数据说明处理。

## 默认安装器与特权安装

你可以把 Sidelo 当作普通应用使用：打开安装包、查看信息并确认。是否锁定为默认安装器取决于 ROM。部分厂商会阻止第三方默认安装器。参见 [系统集成](./system-integration.md)。

作为普通用户应用时，静默安装需要 **Shizuku 或 Root**。当 Sidelo 作为系统软件包安装器运行时，无需额外授权器也可以静默安装。自定义安装器包名和多项高级标记仍需要 Shizuku 或 Root。没有特权授权器时，普通用户应用安装仍会要求你确认。

## 能力边界

Sidelo 是安装器。它不会：

- 修复不兼容的 APK
- 修复损坏的下载文件
- 安装签名证书不同的更新
- 绕过 Play Protect 或其他安全保护

如果系统软件包安装器反复停止，请先查看 [软件包安装器无法使用](./package-installer-not-working.md)。
