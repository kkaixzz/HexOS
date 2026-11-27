# Getting started

There are two ways to get going: use the live app, or run the starter browser shell from this repository.

## Option 1: use the live app

Open **[https://os.hexos.rf.gd/](https://os.hexos.rf.gd/)** in a modern browser. Nothing to install.

1. **Choose an experience.** hexOS is for desktops and laptops. hexTouch is for phones and tablets. You can switch later under **Settings → Display → Software**.
2. **Boot and set up.** On a new device you go through first-time setup. The setup creates a welcome guide and a Projects folder for you.
3. **Sign in.** Use email or Google sign-in. You can add an optional PIN for the lock screen.
4. **Explore.** Open Finder, hexBrowser, hexStore and Settings from the Dock or Launchpad. The original walkthrough is available from **Help**.

Useful public pages:

- [About](https://os.hexos.rf.gd/about)
- [Versions](https://os.hexos.rf.gd/versions): previews of all eight editions
- [Contact](https://os.hexos.rf.gd/contact)

> The live app depends on a hosted backend for accounts, data and server features, so it cannot yet be run fully offline from this repository.

## Option 2: run the starter browser shell locally

The repository contains a small browser shell (tabs, address bar, bookmarks) written in plain HTML, CSS and JavaScript.

### Requirements

- [Node.js](https://nodejs.org/) with npm. Version 20 is recommended.
- A modern browser.
- Git, if you want to clone the repository.

### Steps

```bash
git clone https://github.com/kkaixzz/HexOS.git
cd HexOS
npm start
```

`npm start` runs `npx serve .`. The first run downloads the `serve` helper, then prints the local address to open.

There is no build step, so you can also open `index.html` directly in your browser.

### Check your changes

```bash
npm run lint
```

This runs `node --check src/app.js`, which catches JavaScript syntax errors. It is not a full linter.

## Using the starter browser

| You want to | Do this |
| --- | --- |
| Open a website | Type an address with a dot and no spaces (for example `example.com`) or a full `http://` or `https://` URL, then press Enter |
| Search | Type words, or text with spaces, and press Enter. The search runs on DuckDuckGo |
| Open a new tab | Click **+** |
| Close a tab | Click the **x** on the tab |
| Go back, forward or reload | Use the arrow and reload buttons |
| Return to the start page | Click the home button |
| Bookmark a page | Click the star. Click it again to remove the bookmark |

Bookmarks are stored in your browser's `localStorage` under the key `hexos.bookmarks`. Clearing site data removes them.

## Deploying the starter

Because there is no build step, the repository root is already a static site. Any static host can serve `index.html`, `src/app.js` and `src/styles.css`.

## Troubleshooting

| Problem | Cause and fix |
| --- | --- |
| A site shows a blank frame | Many sites forbid being embedded with `X-Frame-Options` or a CSP `frame-ancestors` rule. This is a known limitation, see [#1](https://github.com/kkaixzz/HexOS/issues/1) |
| `localhost:3000` runs a search | Known issue, see [#10](https://github.com/kkaixzz/HexOS/issues/10). Type `http://localhost:3000` instead |
| `npm start` fails | Check that Node.js and npm are installed (`node --version`). The command needs network access the first time to fetch `serve` |
| Bookmarks vanished | They live in `localStorage`. Private windows and cleared site data reset them |

## Next steps

- Read [FEATURES.md](FEATURES.md) for what the live app offers.
- Read [ARCHITECTURE.md](ARCHITECTURE.md) to see how the starter works inside.
- Read [CONTRIBUTING.md](../CONTRIBUTING.md) if you want to help.
