---
title: APK not installing on Android
description: "How to fix APK installation failed, App not installed, Package appears to be invalid, App isn't compatible, parse error, and error parsing package. Sidelo cannot repair a bad APK."
---

# APK not installing on Android

**Can't install APK**, **APK installation failed**, and **why is an APK not installing** usually come down to the file, the phone, or a conflict with an app that is already installed. Read the exact message before you change installers.

Sidelo Installer can retry a valid package when the stock installer UI is the problem. It cannot make a bad package install.

## App not installed

**App not installed** is a generic failure. Check these causes in order:

1. **Incomplete download.** Delete the file and download it again. Compare the file size with the source page if one is listed.
2. **Unknown-app permission.** Allow the browser or file manager to install unknown apps.
3. **Not enough storage.** Free space, reboot, and retry.
4. **An older or different build is already installed.** Updates must keep the same package name and signing certificate.
5. **The APK is a split or bundle file with the wrong extension.** A `.xapk`, `.apks`, or `.apkm` file renamed to `.apk` will not install as a normal APK.

## App not installed as package appears to be invalid

**Package appears to be invalid** usually means Android could not read a complete, well-formed package. Common causes:

- The download stopped early.
- The file is not actually an APK, even if the name ends in `.apk`.
- You opened one split APK from an APKS, APKM, or XAPK set instead of the full bundle.
- The archive is damaged.

Download the original file again. If the app is distributed as XAPK, APKS, or APKM, install the bundle with a tool that understands that format, such as [Sidelo](./install-apk-xapk-apks-apkm.md). Do not extract random APKs from the bundle unless you know which splits the device needs.

Sidelo will also reject a corrupt archive. Re-download the file rather than retrying the same broken copy.

## App not installed as app isn't compatible

**App isn't compatible** means the package does not match this phone. Typical reasons:

- The APK contains native libraries for another CPU, such as an x86 build on an ARM phone.
- The app requires a newer Android version than the device is running.
- The app is restricted to other device types or screen configurations.

Download a build that matches the phone. No installer, including Sidelo, can make an incompatible APK compatible.

## Parse error or error parsing package

**There was a problem parsing the package**, **Parse error**, and **Error parsing APK** mean Android could not parse the file as an installable package.

Try this:

1. Delete the file.
2. Download it again on a stable connection.
3. Confirm the extension is `.apk` for a single APK, or `.apks`, `.apkm`, or `.xapk` for a bundle.
4. Make sure the phone meets the app's minimum Android version. Very old Android releases sometimes report a parse error for packages they cannot read.
5. If the file came from a messaging app, save it to Downloads first. Some apps hand over an incomplete temporary file.

A parse error is a file or format problem. Clearing Package installer cache will not repair a truncated APK.

## There is a conflict with an existing package

If Android says the app was not installed because the package conflicts with an existing package, the installed app was signed with a different certificate. Uninstall the installed copy, then install the new file. Uninstalling removes that app's local data.

If you are updating the same app from the same publisher, download the official update instead of a resigned copy.

## Play Protect or an OEM warning blocked the install

If Play Protect or the phone maker warns about the app, stop and verify the source. Sidelo does not bypass Play Protect or other security protections. Install only packages you trust.

## Fix the APK installer, then retry

If the file is complete and compatible, but the installer screen crashes, follow [Package installer not working](./package-installer-not-working.md). After the stock installer is healthy, retry the APK.

If the stock installer UI still fails and the package is valid, install [Sidelo](./installation.md) and open the same file with Sidelo Installer. Grant **Install unknown apps** for Sidelo if Android asks.

## What to try with Sidelo, and what not to expect

Sidelo can:

- Install a valid APK, APKS, APKM, or XAPK.
- Show package name, version, and permissions before you confirm.
- Surface a clearer error when analysis fails, such as a missing split or an unreadable archive.

Sidelo cannot:

- Repair a corrupt APK.
- Install an app that is incompatible with the device.
- Update an app whose installed signature does not match.
- Bypass Play Protect, work-profile policy, or OEM install blocks.

If Sidelo reports a specific error, continue with [Exceptions](./exceptions.md).
