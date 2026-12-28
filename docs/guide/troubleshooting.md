---
title: Android installer troubleshooting
description: "Fix a broken Android package installer, APK installation failed errors, App not installed, and parse errors. Sidelo Installer is an alternative when the stock installer UI fails."
---

# Android installer troubleshooting

If an APK will not install, start by identifying the error. A crashed **Package installer**, a truncated download, and an incompatible app need different fixes. Sidelo, also called **Sidelo Installer**, can replace a broken installer screen. It cannot repair a damaged, incompatible, or wrongly signed package.

## Choose the matching problem

| What you see | Start here |
| :--- | :--- |
| Package installer keeps stopping, Package installer stopped, or the install dialog never appears | [Package installer not working](./package-installer-not-working.md) |
| APK installer not working, app installer not working, can't install APK, or APK installation failed | [APK not installing](./apk-not-installing.md) |
| App not installed, Package appears to be invalid, App isn't compatible, Parse error, or Error parsing package | [APK not installing](./apk-not-installing.md) |
| You have an XAPK, APKS, or APKM file and the stock installer cannot open it | [Install APK, XAPK, APKS, and APKM](./install-apk-xapk-apks-apkm.md) |
| Sidelo itself shows an install or analysis error | [Exceptions](./exceptions.md) |

## Safe checks that apply to most failures

1. Restart the phone. A stuck install session often clears after a reboot.
2. Confirm the file finished downloading and still has the original `.apk`, `.apks`, `.apkm`, or `.xapk` extension.
3. Free storage. Android needs room for the package and the installed app.
4. On Android 8 and later, allow **Install unknown apps** for the browser or file manager that opened the file.
5. If the same app is already installed, the update must use the same signing certificate. A mismatched signature produces **App not installed**.
6. Read any Play Protect or OEM security warning. Sidelo does not bypass those protections.

## When Sidelo helps

Sidelo is useful when:

- The stock Package installer UI crashes or keeps stopping, but the APK itself is valid.
- You need to install split packages such as APKS, APKM, or XAPK without extracting them first.
- You want a dedicated Android package installer with a permission preview before you confirm.

Sidelo 1.0.0 uses the package id `io.sidelo.installer`. Download it from [GitHub Releases](https://github.com/Saeed-io/Sidelo-Installer/releases). Basic installs work after you grant install permission. As a normal user app, silent installs need [Shizuku or Root](./quick-start.md). When Sidelo runs as the system package installer, it can install silently without an extra authorizer. Default-installer locking can use Shizuku, Root, or Dhizuku. Several other advanced flags still need Shizuku or Root.

## When Sidelo cannot help

- The APK is corrupt, incomplete, or not a real Android package.
- The app is built for a different CPU architecture or a newer Android version than the phone supports.
- An installed copy of the same package name uses a different signature.
- The system Package Manager service itself is broken, storage is full, or a device policy blocks installs.

In those cases, download a complete compatible package from the original source, or resolve the device restriction first.

## Related guides

- [What is Sidelo Installer?](./intro.md)
- [Install Sidelo](./installation.md)
- [FAQ](./faq.md)
