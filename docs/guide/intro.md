---
title: What is Sidelo Installer?
description: "Sidelo, also called Sidelo Installer, is an open-source Android package installer for APK, APKS, APKM and XAPK files. Package id io.sidelo.installer."
---

# What is Sidelo Installer?

**Sidelo**, also called **Sidelo Installer**, is an open-source Android package installer from TSun Studio. The tagline is **Install. Manage. Control.** The current release is **1.0.0**, and the Android package id is `io.sidelo.installer`.

Sidelo installs **APK**, **APKS**, **APKM**, and **XAPK** files. It is meant for people who need a clearer installer than the stock Package installer, including split packages and OEM devices where the default install screen is limited or unreliable.

If the system installer is crashing or an APK will not install, start with [Android installer troubleshooting](./troubleshooting.md). Sidelo can replace a broken installer screen. It cannot repair a corrupt, incompatible, or wrongly signed package, and it does not bypass Play Protect or other security protections.

## Features

The core philosophy of Sidelo Installer is to provide **Universal Compatibility** combined with **Modern Aesthetics**.

### Universal Installation
Unlike stock installers that often struggle with complex formats, Sidelo Installer handles almost everything. It supports standard **APK** files, split APKs (**APKS**, **APKM**, **XAPK**), and even installing APKs directly from **ZIP** archives without extraction. It also features a robust **Batch Installation** mode, allowing you to install multiple apps at once with automatic deduplication and version control.

See [Install APK, XAPK, APKS, and APKM](./install-apk-xapk-apks-apkm.md) for format-specific steps.

### Native & Secure
Sidelo Installer prioritizes stability and security. It avoids using fragile shell commands for standard operations, relying instead on **Native Android APIs**. It includes built-in signature verification to guard against tampering when using Core Patch and offers a detailed permission viewer before installation. For users with **Shizuku** or **Root** access, it can perform silent installations and bypass system restrictions (such as interception by custom OS UIs).

### Modern Aesthetics
The app is designed to look and feel like a native part of modern Android. You can switch between a **Material 3 Expressive** design or a **Miuix** (HyperOS-like) interface. It fully supports dark mode, dynamic colors, advanced palettes, and can even display system icon packs during the installation dialog or notifications. Sidelo Installer also works to follow Android best practices and continuously improve performance.

### Advanced Power Tools
For enthusiasts, Sidelo Installer offers features not found in standard installers:
* **Per-Source Profiles:** You can customize installation behavior based on the *initiating app*. For example, you can apply different install options (like silent install or specific flags) for a browser versus a file manager.
* **Install Source:** Customize install requester and installer package name
* **Downgrade Support:** On supported devices, it allows app downgrades while preserving user data. (Root is required for Android 15+)
* **Dex2oat Optimization:** Automatically optimizes apps after installation for better performance.
* **Install Flags:** Customize installation flags (e.g., install for specific users, allocate restricted permissions).
* **Package Blacklist:** Prevent specific packages or SharedUIDs from being installed.

As a normal user app, silent installs need Shizuku or Root. When Sidelo runs as the system package installer, it can install silently without an extra authorizer. Installer locking can use Shizuku, Root, or Dhizuku. Several other advanced flags still need Shizuku or Root. See [Quick start](./quick-start.md).

## Supported Versions

* **Full Support:** Android 14 - Android 17 (SDK 34 - 37.0)
* **Limited Support:** Android 8.0 - Android 13 (SDK 26 - 33)

Sidelo 1.0.0 requires Android 8.0 or newer.

## How to use Sidelo Installer?

See [Getting Started](./quick-start.md) and [Installation](./installation.md). Download the APK from [GitHub Releases](https://github.com/Saeed-io/Sidelo-Installer/releases).

## Discussion

* **GitHub Issues:** [Sidelo Installer Issues](https://github.com/Saeed-io/Sidelo-Installer/issues)
