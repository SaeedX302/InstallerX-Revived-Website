---
title: FAQ
description: "Answers about Sidelo, also called Sidelo Installer: APK installs, Shizuku or Root requirements, and what the app cannot fix."
---

# FAQ

## What is Sidelo?

Sidelo, also called Sidelo Installer, is an open-source Android package installer from TSun Studio. It installs APK, APKS, APKM and XAPK files. The Android package id is `io.sidelo.installer`. The current release is 1.0.0. See [What is Sidelo Installer?](./intro.md).

## Can Sidelo fix a broken or incompatible APK?

No. Sidelo cannot repair a corrupted APK or make an incompatible package compatible. On a stock Android system, an update signed with a different certificate is blocked. Download a complete package that matches the device and the installed app signature. Start with [APK not installing](./apk-not-installing.md) if Android reports App not installed, a parse error, or an invalid package.

## Does Sidelo bypass Play Protect or other Android security checks?

No. Sidelo uses Android package installation APIs. Play Protect, unknown-app permissions, and OEM security prompts still apply. Only install packages you trust.

## When do I need Shizuku or root?

Basic installs work as a normal user app after you grant install permission. Silent installs, installer locking, custom installer package names, and many downgrade paths need Shizuku, Root, or another privileged authorizer. See [Quick start](./quick-start.md).

## The system Package installer keeps stopping. What should I do?

Restart the phone, clear the system Package installer cache, free storage, and retry. If the APK is valid and only the stock installer UI is failing, you can open the same file with Sidelo. Details: [Package installer not working](./package-installer-not-working.md).

::: info 📝 Before Reporting Issues
Please read the FAQ below before reporting bugs.
Please reproduce and report issues with the latest **Alpha/CI** build whenever possible, because problems in the Stable build may already be fixed.

Alpha/CI builds can export logs from **Settings -> About**. Please attach that exported log and include:

* **Device Brand & Model**
* **System Version** (Android version & ROM version)
* **App Version**
* **Authorization Method** (Shizuku, Dhizuku, or Root)
* **Steps to reproduce**
:::

## Dhizuku is not working?
* Please update **Dhizuku** to the latest version.
* On customized Chinese ROMs, random errors are often caused by the system killing Dhizuku's background process. Please try **restarting the Dhizuku app**.
* Dhizuku has limited permissions compared to Shizuku. It cannot perform advanced operations like bypassing system intent interception or specifying installation sources. We recommend using **Shizuku** if possible.

## Cannot lock the installer?
* Some systems strictly restrict 3rd-party installers. You need to use an **Xposed module** to intercept the intent and forward it to Sidelo.
* We recommend using it with **[InxLocker](https://github.com/Chimioo/InxLocker)** for the best experience.
* Other locker modules are no longer recommended.

## Error: `No Content Provider` or `Permission Denial` during analysis?
* This happens if you are using **Hide My Applist (HMA)** or similar modules.
* Please configure the whitelist to allow Sidelo to access the necessary providers.

## HyperOS/Vivo error: "Installation requires a valid installer declaration"?
* This is a system security restriction. You need to declare the installer package name in the settings.
    * **HyperOS:** Recommend `com.android.fileexplorer` or `com.android.vending`.
    * **Vivo:** Recommend the Vivo App Store package name.
* **Shizuku/Root** works fine; **Dhizuku** does not support this.
* On HyperOS, Sidelo automatically adds a config for `com.android.shell` on startup. You can change this in Settings.
* If **Smart Suggestions** is enabled, you can click the suggested option to bypass this restriction upon failure.

## HyperOS: Installer lock reverts to default automatically?
* Tap the default installer status card on the home page and run the manual lock action. Automatic locking is no longer available.
* On some HyperOS versions, locking is simply not possible due to system constraints.
* HyperOS intercepts USB installation requests (ADB/Shizuku) via a dialog. If you click "Deny" when installing a new app, the system might revoke the installer preference and force it back to default. If this happens, please re-lock it.

## Notification progress bar gets stuck?
* Some customized systems manage background processes very aggressively. Please set the **Background Battery Usage** for Sidelo to **"No restrictions"** (Unrestricted).
* The app is optimized for background management. It will automatically clean up background services and exit **1 second** after the installation task is complete (user clicks finish or clears notification). Enabling "No restrictions" will **not** cause extra battery drain.

## Issues on Oppo / Vivo / Lenovo / etc.?
* We do not have devices from these brands for testing. Please visit [Discussions](https://github.com/Saeed-io/Sidelo-Installer/discussions) for help.
    * **Oppo/Vivo:** You likely need a locker module to replace the system installer.
    * **Honor:** When using Shizuku, disable **"Monitor ADB Installation"** in Developer Options, otherwise installation will hang.

## How to install Magisk/KernelSU modules?
1. Go to **Settings -> Laboratory** and enable **"Enable Module Flashing"**.
2. Open the ZIP file using Sidelo (via file manager "Open with" or "Share to").

## How to replace the System Package Manager?
This is a high-risk operation. The full guide lives in **[System Integration: System Package Manager Mode](/guide/system-integration#system-package-manager-mode)**.

In short: you can either overwrite the APK after Core Patch or flash a module. Before flashing, verify that the system package manager package name, mount path, and permission files match the build you choose.
