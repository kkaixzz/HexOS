<div align="center">

![HexOS banner: a desktop and a phone experience, right in your browser](assets/banner.svg)

# HexOS

**A desktop and a phone experience, right in your browser.**

Windows, a Dock, adjustable Liquid Glass, an app store and a full phone layout with a Dynamic Island, delivered as a web app.

[![Open the live demo](https://img.shields.io/badge/Live%20demo-os.hexos.rf.gd-22d3ee?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=0b1220)](https://os.hexos.rf.gd/)

[![License: MIT](https://img.shields.io/github/license/kkaixzz/HexOS?color=22d3ee)](LICENSE)
[![Stars](https://img.shields.io/github/stars/kkaixzz/HexOS?style=flat&color=22d3ee)](https://github.com/kkaixzz/HexOS/stargazers)
[![Issues](https://img.shields.io/github/issues/kkaixzz/HexOS?color=22d3ee)](https://github.com/kkaixzz/HexOS/issues)
[![Last commit](https://img.shields.io/github/last-commit/kkaixzz/HexOS?color=22d3ee)](https://github.com/kkaixzz/HexOS/commits/main)
[![Website status](https://img.shields.io/website?url=https%3A%2F%2Fos.hexos.rf.gd%2F&label=website&up_message=online&down_message=offline&up_color=22d3ee)](https://os.hexos.rf.gd/)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-22d3ee)](CONTRIBUTING.md)

[**Live demo**](https://os.hexos.rf.gd/) · [Documentation](docs/README.md) · [Roadmap](docs/ROADMAP.md) · [Report a bug](https://github.com/kkaixzz/HexOS/issues/new/choose) · [Discussions](https://github.com/kkaixzz/HexOS/discussions) · [Official TikTok](https://www.tiktok.com/@officialhexos)

</div>

---

## Table of contents

- [Live demo](#-live-demo)
- [About](#about)
- [Features](#-features)
- [How it fits together](#how-it-fits-together)
- [Project structure](#project-structure)
- [Tech stack](#tech-stack)
- [Getting started](#-getting-started)
- [Roadmap](#roadmap)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [FAQ](#faq)
- [License](#license)

## 🚀 Live demo

**Try HexOS now: [https://os.hexos.rf.gd/](https://os.hexos.rf.gd/)**

No install needed. Open it on a desktop or laptop for **hexOS**, or on a phone or tablet for **hexTouch**. You choose the experience before boot and can switch later under **Settings → Display → Software**.

Other public pages on the site: [About](https://os.hexos.rf.gd/about), [Versions](https://os.hexos.rf.gd/versions) (all eight edition previews) and [Contact](https://os.hexos.rf.gd/contact).

## About

HexOS is a web-based operating system experience. **hexOS** is the desktop and laptop version, **hexTouch** is the separate phone and tablet version. Both run in the browser, share apps, files and settings, and each has its own numbered system update history.

This repository is the project's public home: documentation, community files, the issue tracker and a small dependency-free **starter browser shell** that you can run locally.

> [!IMPORTANT]
> The full source of the live app is **not published in this repository yet** (see [#8](https://github.com/kkaixzz/HexOS/issues/8)). What you can run locally today is the starter browser shell. The "live app" sections of this README describe what runs at [os.hexos.rf.gd](https://os.hexos.rf.gd/).

## ✨ Features

### In the live app

- **Two experiences.** hexOS has windows, a Dock, a menu bar and adjustable Liquid Glass. hexTouch has swipeable home screens, full-screen apps, quick settings and a Dynamic Island.
- **Eight desktop editions.** Tundra 21, Cobalt 22, Meridian 23, Harbor 24, Canyon 25, Ventra 26, Solora 27 and Nova 28. The phone has eight looks too: Pebble, Dawn, Mist, Tide, Petal, Glimmer, Skyline and Aurora.
- **A real start-up flow.** Boot, first-time setup, sign-in with email or Google, a lock screen with an optional PIN, and a recovery flow that asks for confirmation.
- **Built-in apps.** Finder, hexBrowser, hexOnline, hexStore, Settings, Calculator, Notes, Calendar, Music, Photos, Terminal (a simulated command line), Weather, Clock, Activity Monitor, Trash, Launchpad and Game Center.
- **hexStore.** Install extra apps such as Snake, Paint, Tic-Tac-Toe, Hex Clicker, hexMods and hexVM. Member-made community apps go through admin review.
- **hexMods (beta).** Restyle hexOS with checked, appearance-only code. Press Ctrl + Alt + Shift + M to turn mods off.
- **hexVM.** Run up to four small guest hexOS machines in a window, each with its own miniature files and settings.
- **hexOnline.** Friends, messages, public and private servers, channels and per-server moderation.
- **Linked accounts.** Connect two accounts with a one-time code so both desktops catch up to the same release. Nothing else is copied between them.
- **Updates you control.** Numbered System Updates, a Version Recovery app to go back to an earlier version, and a guided original walkthrough in Help.
- **Private by design.** Profiles, files, notes and events are owner-scoped, and backups exclude uploaded files.

See [docs/FEATURES.md](docs/FEATURES.md) for the full list.

### In this repository

The starter browser shell (`index.html`, `src/app.js`, `src/styles.css`):

- Multiple tabs with a start page for new tabs
- An address bar that opens a URL, or searches (DuckDuckGo) when the text is not an address
- Back, forward, reload and home
- Bookmarks saved in `localStorage` and shown in a bar
- No build step and no dependencies

## How it fits together

The diagram shows the start-up flow of the live app, from choosing an experience to the running shell.

```mermaid
flowchart TD
    V["Visitor opens os.hexos.rf.gd"] --> C{"Choose an experience"}
    C -->|"Desktop"| D["hexOS desktop"]
    C -->|"Phone or tablet"| P["hexTouch phone"]
    D --> B["Boot"]
    P --> B
    B --> S{"Signed in?"}
    S -->|"New device"| SU["Setup"]
    S -->|"Returning, signed out"| LG["Sign in"]
    S -->|"Yes"| LK["Lock screen, optional PIN"]
    SU --> SH["Shell: windows, apps, files, settings"]
    LG --> SH
    LK --> SH
    SH --> AP["Apps: Finder, hexBrowser, hexOnline, hexStore, Settings and more"]
    SH --> BE[("Hosted backend: profiles, files, notes, events, servers")]
```

More detail, including the starter browser shell, is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Project structure

```text
HexOS/
├── assets/
│   ├── banner.svg                  README banner
│   └── logo.svg                    Project logo
├── docs/
│   ├── README.md                   Documentation index
│   ├── ARCHITECTURE.md             How the pieces fit together
│   ├── GETTING_STARTED.md          Try it and run it locally
│   ├── FEATURES.md                 Full feature list
│   ├── ROADMAP.md                  What is planned
│   └── FAQ.md                      Common questions
├── .github/
│   ├── ISSUE_TEMPLATE/             Bug report and feature request forms
│   ├── CODEOWNERS
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── dependabot.yml
├── src/
│   ├── app.js                      Tabs, navigation and bookmarks
│   └── styles.css                  Styles
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
├── index.html                      App shell of the starter browser
└── package.json
```

## Tech stack

| Area | Live app at os.hexos.rf.gd | This repository |
| --- | --- | --- |
| Language | JavaScript (JSX) | JavaScript, HTML, CSS |
| UI | React 18, Radix UI primitives, Tailwind CSS 3, Framer Motion, Lucide icons | Plain DOM APIs, hand-written CSS |
| Routing | React Router 6 | Not needed |
| Build | Vite 5 | None, files are served as they are |
| Storage | Hosted backend for accounts, files, notes and events | Browser `localStorage` |
| Tooling | npm | npm scripts: `start` (`npx serve .`) and `lint` (`node --check src/app.js`) |

## 🛠️ Getting started

To use HexOS, just open the [live demo](https://os.hexos.rf.gd/).

To run the starter browser shell from this repository you need [Node.js](https://nodejs.org/) with npm (version 20 is recommended):

```bash
git clone https://github.com/kkaixzz/HexOS.git
cd HexOS
npm start
```

`npm start` runs `npx serve .` and prints a local address to open in your browser. You can also open `index.html` directly in any modern browser, because there is no build step.

Check the JavaScript for syntax errors with:

```bash
npm run lint
```

Pages load inside sandboxed iframes, so sites that block embedding (for example with `X-Frame-Options`) will not display. See [#1](https://github.com/kkaixzz/HexOS/issues/1). A longer walkthrough is in [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md).

## Roadmap

The starter browser shell is tracked in the [v0.1 MVP milestone](https://github.com/kkaixzz/HexOS/milestone/1). Open work:

- [ ] [#1 Load pages through a proxy so blocked sites can display](https://github.com/kkaixzz/HexOS/issues/1)
- [ ] [#2 Show real page titles and favicons on tabs](https://github.com/kkaixzz/HexOS/issues/2)
- [ ] [#3 Add browsing history page](https://github.com/kkaixzz/HexOS/issues/3)
- [ ] [#4 Add a settings panel (search engine, theme, home page)](https://github.com/kkaixzz/HexOS/issues/4)
- [ ] [#5 Keyboard shortcuts for tabs and navigation](https://github.com/kkaixzz/HexOS/issues/5)
- [ ] [#6 Add unit tests for address normalization and bookmarks](https://github.com/kkaixzz/HexOS/issues/6)
- [ ] [#7 Add a GitHub Actions CI workflow](https://github.com/kkaixzz/HexOS/issues/7)
- [ ] [#8 Decide how and when to publish the full app source](https://github.com/kkaixzz/HexOS/issues/8)
- [ ] [#9 Add real screenshots to the README and docs](https://github.com/kkaixzz/HexOS/issues/9)
- [ ] [#10 Treat localhost and host:port input as an address, not a search](https://github.com/kkaixzz/HexOS/issues/10)
- [ ] [#11 Improve tab accessibility: aria-selected and arrow-key navigation](https://github.com/kkaixzz/HexOS/issues/11)
- [ ] [#12 Add a favicon and a web app manifest](https://github.com/kkaixzz/HexOS/issues/12)
- [ ] [#13 Add a 1200x630 PNG preview image for social sharing](https://github.com/kkaixzz/HexOS/issues/13)

See [docs/ROADMAP.md](docs/ROADMAP.md) for how these are grouped.

## Documentation

| Document | What it covers |
| --- | --- |
| [docs/README.md](docs/README.md) | Index of all documentation |
| [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md) | Try HexOS and run the starter locally |
| [docs/FEATURES.md](docs/FEATURES.md) | Everything the live app and the starter can do |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Structure, data flow and diagrams |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Planned work, linked to issues |
| [docs/FAQ.md](docs/FAQ.md) | Frequently asked questions |
| [CHANGELOG.md](CHANGELOG.md) | Release history of this repository |

## Contributing

Contributions are welcome, from typo fixes to new features. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) first. Issues labelled [good first issue](https://github.com/kkaixzz/HexOS/labels/good%20first%20issue) are a friendly place to start. To report a security problem, follow [SECURITY.md](SECURITY.md) and do not open a public issue.

## FAQ

**Is HexOS a real operating system?**
No. It is an operating-system-style experience that runs inside a web browser tab, with windows, apps and settings, but it does not replace the operating system on your device.

**Do I need to install anything?**
No. Open [os.hexos.rf.gd](https://os.hexos.rf.gd/) in a modern browser.

**Can I run the full app from this repository?**
Not yet. The live app uses a hosted backend for accounts, data and server features, and its source is not published here. The repository contains a starter browser shell you can run locally. See [#8](https://github.com/kkaixzz/HexOS/issues/8).

**Why do some sites not open in the starter browser?**
They forbid being shown inside another page. See [#1](https://github.com/kkaixzz/HexOS/issues/1) for the planned proxy option.

More answers are in [docs/FAQ.md](docs/FAQ.md).

## License

Released under the [MIT License](LICENSE).
