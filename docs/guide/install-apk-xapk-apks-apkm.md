---
title: APK, XAPK, APKS, and APKM installer for Android
description: "Use Sidelo Installer as an Android package installer for APK, XAPK, APKS, and APKM files. Learn what each format is and how to install it without extracting first."
---

# APK, XAPK, APKS, and APKM installer for Android

The stock Android package installer is built for a single **APK**. Many apps are now published as split packages or bundles. **Sidelo**, also called **Sidelo Installer**, is an open-source Android package installer for **APK**, **APKS**, **APKM**, and **XAPK** files.

Current release: **1.0.0**. Package id: `io.sidelo.installer`. Download: [GitHub Releases](https://github.com/Saeed-io/Sidelo-Installer/releases).

## What each file type is

| Format | What it contains | Stock installer |
| :--- | :--- | :--- |
| **APK** | One Android app package | Usually opens directly |
| **APKS** | A set of split APKs for one app | Often cannot install the set as one file |
| **APKM** | APKMirror-style bundle of base APK plus splits | Usually needs a bundle installer |
| **XAPK** | APK or splits plus extra data such as OBB files | Usually cannot install the archive as-is |

Sidelo can also install APK files packed inside a ZIP archive, and it can batch-install several packages. See [What is Sidelo Installer?](./intro.md).

## Install Sidelo

1. Download the Sidelo 1.0.0 APK from [GitHub Releases](https://github.com/Saeed-io/Sidelo-Installer/releases).
2. Open that APK with the current system installer and confirm.
3. Open Sidelo and grant the permissions it requests on first use: notifications, file access, and install permission.
4. Optional: choose Shizuku, Root, Dhizuku, or no authorizer on the Home screen. Privileged features stay unavailable until the matching authorizer is running.

Full setup notes are in [Installation](./installation.md) and [Quick start](./quick-start.md).

## Install an APK

1. Save the APK to Downloads or another folder you can open.
2. Open the file and choose **Sidelo**.
3. Check the app name, version, and permissions.
4. Confirm the install.

If Android says the app was not installed, use [APK not installing](./apk-not-installing.md) before you retry.

## Install an XAPK, APKS, or APKM file

1. Keep the original bundle. Do not rename it to `.apk`.
2. Open the `.xapk`, `.apks`, or `.apkm` file and choose **Sidelo**.
3. Let Sidelo read the splits and pick the set that matches the device.
4. Confirm the install.

If analysis reports a missing split or a corrupt archive, download the bundle again. Sidelo cannot invent a missing split or repair a damaged archive.

XAPK files may include OBB or other extra data. Sidelo is a package installer; if a game still needs extra data after the APKs are installed, follow that app's own data instructions.

## Default installer and privileged installs

You can use Sidelo as a normal app: open a package, review it, and confirm. Locking Sidelo as the default installer is optional and depends on the ROM. Some OEMs block third-party default installers. See [System integration](./system-integration.md).

As a normal user app, silent installs need **Shizuku or Root**. When Sidelo runs as the system package installer, it can install silently without an extra authorizer. Custom installer package names and several advanced flags still need Shizuku or Root. Without a privileged authorizer, a normal user-app install still asks you to confirm.

## Limits

Sidelo is an installer. It does not:

- Fix incompatible APKs
- Repair corrupt downloads
- Install updates signed with a different certificate
- Bypass Play Protect or other security protections

If the system Package installer keeps stopping, start with [Package installer not working](./package-installer-not-working.md).
