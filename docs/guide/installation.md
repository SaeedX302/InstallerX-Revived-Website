---
title: Install Sidelo Installer on Android
description: "Download and install Sidelo 1.0.0, the open-source Android APK installer. Package id io.sidelo.installer. Requires Android 8.0 or newer."
---

# Installation

Sidelo, also called Sidelo Installer, is published as a single APK. The current release is 1.0.0.

## Supported Versions

Sidelo Installer is designed for modern Android systems but maintains backward compatibility. Sidelo 1.0.0 requires Android 8.0 (SDK 26) or newer.

| Android Version | SDK Level | Support Status | Note |
| :--- | :--- | :--- | :--- |
| **Android 14 - 17** | 34 - 37.0 | ✅ **Full Support** | Recommended for best experience. |
| **Android 8.0 - 13** | 26 - 33 | ⚠️ **Limited Support** | Functionality may be limited. Please report issues if encountered. |

---

## Package and network access

Sidelo is published as a single APK. Network access is controlled in the app settings; see [Recent Updates](./recent-updates.md) for streaming modes and signature limitations.

## Release Channels

::: warning ⚠️ Stability Warning
Development versions (Alpha/Dev) do not guarantee stability and features may be added or removed at any time.
**Switching between build channels may require clearing app data or uninstalling.**
:::

### 1. Stable Release
Builds are manually triggered after a development cycle is complete and tested.
* **Best for:** Daily use.
* **Download:** [GitHub Releases](https://github.com/Saeed-io/Sidelo-Installer/releases/latest)

### 2. Alpha Release (Main Branch)
Automatically built and released when features are merged into the `main` branch.
* **Best for:** Users who want new features early but need relative stability.
* **Download:**
    * [GitHub Releases (Pre-release)](https://github.com/Saeed-io/Sidelo-Installer/releases)

### 3. Dev Builds (CI/CD)
Automatically built from the `dev` branch. Contains the absolute latest code.
* **Best for:** Testing specific bug fixes or bleeding-edge features.
* **Download:** [GitHub Actions Artifacts](https://github.com/Saeed-io/Sidelo-Installer/actions/workflows/auto-preview-dev.yml)
