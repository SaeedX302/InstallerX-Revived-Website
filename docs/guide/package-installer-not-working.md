---
title: Android Package installer not working or keeps stopping
description: "Fix Package installer stopped, Package installer keeps stopping, and APK installer not working on Android, including Samsung and Xiaomi. Use Sidelo only after the APK itself is valid."
---

# Android Package installer not working or keeps stopping

**Package installer** is the system app that shows the install confirmation screen and hands the APK to Android. If that app crashes, you may see **Package installer keeps stopping**, **Package installer stopped**, **APK installer not working**, or **app installer not working**. The APK can still be fine.

Work through the stock installer first. Switch to another installer only after the phone can install a known-good package, or after you have confirmed the file itself is valid.

## 1. Restart the phone

A reboot ends a frozen Package installer process and leftover install sessions. After the phone starts, open the APK again from Files or the browser.

## 2. Clear the Package installer cache

App names vary by brand. Look for **Package installer**, **Package Installer**, **Package installer**, or a translated name such as **软件包安装程序**.

1. Open **Settings → Apps**.
2. Show system apps if the installer is hidden.
3. Open the Package installer app.
4. Tap **Storage → Clear cache**.
5. Retry the APK.

If the crash continues, **Clear storage** or **Clear data** for Package installer. That resets installer preferences. It does not uninstall your apps.

Do not disable or uninstall the system Package installer. Other apps and system updates still depend on the package manager.

## 3. Free storage and download the APK again

Low storage can make the installer crash or report a generic failure. Leave several hundred megabytes free. If the download may have been interrupted, delete the file and download it again from the original source.

## 4. Check unknown-app permission

On Android 8 and later, the app that opens the APK needs **Install unknown apps**. Enable it for Chrome, Files, or whichever app you used. This permission is separate from Package installer itself.

## 5. Boot into safe mode if a third-party app may be interfering

If Package installer keeps stopping only after you installed a cleaner, firewall, or overlay app, reboot into safe mode and try a small trusted APK. If installs work in safe mode, remove the recently added app and test again.

## Samsung: Package installer keeps stopping

On Galaxy phones the system installer is often listed as **Package installer** and may use the package name `com.samsung.android.packageinstaller`.

1. Open **Settings → Apps**.
2. Tap the filter or menu and enable **Show system apps**.
3. Open **Package installer**.
4. Clear cache, then retry.
5. Check **Settings → Battery and device care → Storage** and free space if the phone is nearly full.
6. If the APK is inside **Secure Folder**, install it from Secure Folder rather than from the main profile.

Galaxy Store and Play Store updates are separate from sideloaded APK installs. A Play Store problem does not always mean Package installer is broken, and the reverse is also true.

## Xiaomi, Redmi, POCO, MIUI, and HyperOS

Xiaomi devices often show **Package installer** or a Security-app install prompt.

1. Restart the phone.
2. Open **Settings → Apps → Manage apps**, show system apps, and clear the Package installer cache.
3. Confirm the file manager or browser has permission to install unknown apps.
4. If MIUI or HyperOS shows an extra security scan or account prompt, complete that prompt. Sidelo does not skip OEM security checks.
5. System-app updates on HyperOS can require a declared installer identity. That is an OEM restriction. Sidelo can declare installer metadata only with **Shizuku or Root**. Dhizuku is not enough for that path. See [FAQ](./faq.md).

If the stock installer UI is the part that crashes, you can still try opening the same APK with another installer after the file is known to be valid.

## When Sidelo is a reasonable next step

Use [Sidelo Installer](./intro.md) when:

- Package installer keeps stopping, but the APK opens and the phone has free storage.
- The stock confirmation screen never appears.
- You need to install APKS, APKM, or XAPK files that the stock installer does not handle.

Sidelo sends the install through Android package-installation APIs. It does not repair a broken Package Manager service, and it cannot install a corrupt or incompatible APK. As a normal user app, Sidelo still depends on Android's confirmation flow. If that system confirmation component is the part that is crashing, opening the APK with Sidelo may still fail. Avoiding that confirmation screen needs a working silent-install path, such as Shizuku or Root, or Sidelo running as the system package installer.

To try it:

1. Download Sidelo 1.0.0 from [GitHub Releases](https://github.com/Saeed-io/Sidelo-Installer/releases).
2. Install Sidelo with the current system installer if that still works for this one APK. If the system installer cannot install Sidelo either, the problem is broader than a single app package.
3. Open the failing APK and choose **Sidelo**.
4. Grant install permission when Android asks.

As a normal user app, silent installs need Shizuku or Root. Locking Sidelo as the default installer can use Shizuku, Root, or Dhizuku. See [Quick start](./quick-start.md) and [System integration](./system-integration.md).

## If installs still fail

Match the on-screen error in [APK not installing](./apk-not-installing.md). If Sidelo opens the file and then reports a specific analysis or install error, use [Exceptions](./exceptions.md).
