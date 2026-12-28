# Sidelo Website

This repository contains the website for **Sidelo**, also called **Sidelo Installer**, built with [VitePress](https://vitepress.dev/).

Sidelo by TSun Studio. Sidelo is an open-source Android package installer for APK, APKS, APKM and XAPK files.

- Documentation site: https://sidelo.tsunstudio.cv/
- Website repository: https://github.com/Saeed-io/Sidelo-Installer-Website
- Main project repository: https://github.com/Saeed-io/Sidelo-Installer
- Releases: https://github.com/Saeed-io/Sidelo-Installer/releases

## About

This repository is dedicated to the documentation website only.
The main application source code is maintained in the Sidelo Installer repository.

The site includes:

- English documentation
- Simplified Chinese documentation
- A custom VitePress theme with a product landing page and unified docs styling
- User guides and installation instructions
- Troubleshooting guides for a broken Android package installer and APK install failures
- Feature explanations and FAQ pages

## Development

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run docs:dev
```

Build the site:

```bash
npm run docs:build
```

Preview the production build locally:

```bash
npm run docs:preview
```

## Project Structure

```text
.
├── docs/                         # VitePress documentation source
│   ├── .vitepress/               # Site configuration and custom theme
│   │   └── theme/                # Custom Vue theme, landing page, and styles
│   ├── guide/                    # English documentation
│   └── zh/                       # Simplified Chinese documentation
├── .github/workflows/            # GitHub Pages deployment workflow
├── package.json
├── package-lock.json
└── LICENSE
```

## Deployment

The website is automatically built and deployed to GitHub Pages through GitHub Actions.

Deployments are triggered when changes are pushed to the `main` branch and affect:

- `docs/**`
- `package.json`
- `package-lock.json`
- `.github/workflows/deploy-docs.yml`

## Contributing

Documentation improvements are welcome.

To contribute:

1. Fork this repository.
2. Create a new branch.
3. Edit or add documentation under `docs/`.
4. Submit a pull request.

You can also use the **“Edit this page on GitHub”** link available on each documentation page.

## License

This project is released under the [GPL-3.0 License](./LICENSE).
