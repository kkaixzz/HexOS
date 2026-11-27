# Changelog

All notable changes to this repository are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

This file covers the repository: the starter browser shell, documentation and community files. The live app at [os.hexos.rf.gd](https://os.hexos.rf.gd/) has its own numbered system updates, shown in **Settings → System Updates**.

## [Unreleased]

## [0.1.0] - 2026-11-27

### Added

- Starter browser shell with tabs, a start page, an address bar with built-in search, back, forward, reload, home and bookmarks saved in `localStorage`
- `npm start` (serves the folder with `npx serve .`) and `npm run lint` (`node --check src/app.js`)
- MIT license
- A rewritten README with a banner, badges, a link to the live demo, a Mermaid diagram, project structure, tech stack, roadmap and FAQ
- `assets/banner.svg` and `assets/logo.svg`
- Documentation in `docs/`: index, getting started, features, architecture, roadmap and FAQ
- `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` and `SECURITY.md`
- Issue forms for bugs and feature requests, an issue chooser with links to the live app, a pull request template, `CODEOWNERS` and a Dependabot configuration
- Meta description, Open Graph tags and a link to https://os.hexos.rf.gd/ in `index.html`

### Changed

- Repository homepage now points to https://os.hexos.rf.gd/ and the description was updated

### Known limitations

- Sites that forbid embedding do not display in the starter browser ([#1](https://github.com/kkaixzz/HexOS/issues/1))
- No CI workflow yet ([#7](https://github.com/kkaixzz/HexOS/issues/7))
- The full app source is not published in this repository ([#8](https://github.com/kkaixzz/HexOS/issues/8))

[Unreleased]: https://github.com/kkaixzz/HexOS/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/kkaixzz/HexOS/releases/tag/v0.1.0
