---
title: 常见问题
description: "关于 Sidelo（也称 Sidelo Installer）的常见问题：APK 安装、Shizuku 或 Root 要求，以及应用无法修复的情况。"
---

# 常见问题 FAQ

## Sidelo 是什么？

Sidelo 也称 Sidelo Installer，是 TSun Studio 推出的开源 Android 软件包安装器，支持 APK、APKS、APKM 与 XAPK。应用包名为 `io.sidelo.installer`。当前版本为 1.0.0。参见 [什么是 Sidelo Installer？](./intro.md)。

## Sidelo 能修复损坏或不兼容的 APK 吗？

不能。Sidelo 无法修复损坏的安装包，也无法让不兼容的软件包变得兼容。在未修改的 Android 系统上，签名不一致的更新会被拦截。请重新下载完整且与设备和已安装应用签名匹配的安装包。如果系统提示应用未安装、解析错误或安装包无效，请先阅读 [APK 无法安装](./apk-not-installing.md)。

## Sidelo 能绕过 Play Protect 或其他系统安全检查吗？

不能。Sidelo 使用 Android 的软件包安装接口。Play Protect、未知应用安装权限和厂商安全提示仍然有效。请只安装你信任的安装包。

## 什么时候需要 Shizuku 或 Root？

普通安装在授予安装权限后即可作为用户应用完成。静默安装、锁定默认安装器、自定义安装器包名，以及许多降级场景需要 Shizuku、Root 或其他特权授权器。参见 [快速开始](./quick-start.md)。

## 系统软件包安装器反复停止怎么办？

先重启手机，清除系统软件包安装器缓存，释放存储空间后重试。如果 APK 有效、只是系统安装器界面失败，可以用 Sidelo 打开同一文件。详见 [软件包安装器无法使用](./package-installer-not-working.md)。

::: info 📝 反馈问题须知
在反馈问题之前请先阅读下方常见问题。
请务必使用最新 **Alpha/CI** 版本复现并提交反馈，因为 Stable 版本中的问题可能已经被修复。

Alpha/CI 版本可在 **设置 -> 关于** 中导出日志。反馈时请带上这份日志，并同时说明：
* **手机品牌与型号**
* **系统版本** (Android 版本 & ROM 版本)
* **软件版本**
* **授权方式** (Shizuku, Dhizuku 或 Root)
* **复现步骤**
:::

## Dhizuku 无法使用怎么办？
* 请更新到最新版本的 **Dhizuku**。
* 国产 ROM 遇到偶发性报错一般是 Dhizuku 被系统限制了后台，请优先**重启 Dhizuku 应用**后再试。
* Dhizuku 的权限不够大，很多操作无法完成（例如绕过系统 intent 拦截、指定安装来源等）。有条件建议使用 **Shizuku**。

## 没法锁定安装器怎么办？
* 部分系统严格限制第三方安装器，需要使用 **Xposed 模块**拦截 intent 并转发给 Sidelo。
* 推荐搭配 **[InxLocker](https://github.com/Chimioo/InxLocker)** 使用以获得最佳体验。
* 不再推荐使用其他锁定器模块。

## 分析阶段报错 `No Content Provider` 或 `Permission Denial`？
* 这通常是因为你启用了 **隐藏应用列表 (HMA)** 或类似模块。
* 请配置白名单，允许 Sidelo 访问必要的 Content Provider。

## HyperOS/Vivo 提示 `安装系统app需要申明有效安装者`？
* 这是系统安全限制，需要在配置中声明安装者为系统 App。
    * **HyperOS:** 推荐 `com.android.fileexplorer` 或 `com.android.vending`。
    * **Vivo:** 推荐 Vivo 应用商店的包名。
* **Shizuku/Root** 模式下有效；**Dhizuku** 不支持此功能。
* 本应用在 HyperOS 上启动时会自动添加配置（默认为 `com.android.shell`），如果需要更改请在设置中修改。
* 如果开启了 **智能建议**，可以在失败时点击建议选项来绕过此限制继续安装。

## HyperOS 无法锁定安装器 / 锁定失效变回默认？
* 请在首页点击默认安装器状态卡并重新执行手动锁定。自动锁定功能已移除。
* 某些 HyperOS 版本受系统限制确实无法锁定，这是正常的。
* HyperOS 会以对话框形式拦截 USB 安装请求 (ADB/Shizuku)。若用户在全新安装一款应用时点击“拒绝”，系统可能会撤销其安装器设定并强行改回默认安装器。若出现这种情况请重新锁定。

## 使用通知安装时，进度条卡住怎么办？
* 一些定制系统对应用后台管控非常严格。如果遇到这种情况，请将 Sidelo 的**后台电量策略**设置为 **“无限制”**。
* 应用已经对后台管理做了优化，在完成安装任务（用户点击完成或清理通知）后延时 **1秒** 自动清理所有后台服务并退出。因此可以放心启用无限制后台，不会造成额外耗电。

## Oppo / Vivo / 联想等系统无法使用？
* 手头没有这些品牌的手机以供测试。遇到问题可以前往 [Discussions](https://github.com/Saeed-io/Sidelo-Installer/discussions) 进行讨论。
    * **Oppo/Vivo:** 通常需要配合锁定器模块来替换系统安装器。
    * **荣耀 (Honor):** 使用 Shizuku 安装时，需要关闭开发者选项中的 **“监控 ADB 安装应用”**，否则安装会卡住。

## 如何安装 Magisk / KernelSU 模块？
1. 前往 **设置 -> 实验室**，开启 **“启用模块刷写”** 选项。
2. 使用 Sidelo 打开 ZIP 压缩包（通过文件管理器“打开方式”或“分享”）。

## 如何替换系统包管理器？
这是高风险操作，完整说明统一放在 **[系统集成：系统包管理器模式](/zh/guide/system-integration#系统包管理器模式)**。

简要原则：可以在核心破解后覆盖安装 APK，也可以刷入模块；刷入前必须确认系统包管理器的包名、挂载路径和权限文件与所选包完全匹配。
