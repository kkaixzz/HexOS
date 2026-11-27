# Frequently asked questions

## The project

### What is HexOS?

HexOS is a web-based operating system experience. **hexOS** is the desktop version, with windows, a Dock, a menu bar and adjustable Liquid Glass. **hexTouch** is the phone and tablet version, with swipeable home screens, full-screen apps and a Dynamic Island. Try it at [os.hexos.rf.gd](https://os.hexos.rf.gd/).

### Is it a real operating system?

No. It runs inside a browser tab. It does not replace Windows, macOS, Linux, Android or iOS.

### Is there a paid option?

The live app has a hexOS Premium option, introduced in update 27.33. It raises the size limit for HTML apps (free accounts are limited to 600,000 characters). Details are in the live app.

### Where can I follow the project?

- Live app: [os.hexos.rf.gd](https://os.hexos.rf.gd/)
- Official TikTok: [@officialhexos](https://www.tiktok.com/@officialhexos)
- Questions and ideas: [GitHub Discussions](https://github.com/kkaixzz/HexOS/discussions)
- Contact page of the live app: [os.hexos.rf.gd/contact](https://os.hexos.rf.gd/contact)

## Using it

### Which browsers work?

HexOS is built for modern browsers. Some features depend on the browser. For example, recording in the built-in film studio relies on browser support, and full-length cross-browser recording has not been confirmed.

### How do I switch between the desktop and the phone experience?

Open **Settings → Display → Software** and choose hexOS or hexTouch. The choice is saved on the device. Device layout can also be set to Auto, Phone or Desktop.

### What are the editions?

HexOS comes in eight looks, Tundra 21 to Nova 28. The phone has eight matching looks, Pebble to Aurora. Browse them on the [Versions page](https://os.hexos.rf.gd/versions). See [FEATURES.md](FEATURES.md) for the list.

### How do I turn off a mod that broke my desktop?

Press **Ctrl + Alt + Shift + M** to turn mods off.

### Does the Terminal run real commands?

No. It is a simulated hexOS command line.

### Are my files private?

Profiles, files, notes and events are owner-scoped, so other members cannot read them. Backups do not include uploaded files.

### Why did a new feature not appear after I opened the site?

New features wait for the matching numbered system update. Open **Settings → System Updates** to install it.

## This repository

### What is in this repository?

Documentation, community files, the issue tracker and a small dependency-free starter browser shell. See the [README](../README.md).

### Can I run the full HexOS from this repository?

Not yet. The live app uses a hosted backend for accounts, data and server features, and its source is not published here. A decision on publishing it is tracked in [#8](https://github.com/kkaixzz/HexOS/issues/8).

### How do I run the starter browser?

```bash
git clone https://github.com/kkaixzz/HexOS.git
cd HexOS
npm start
```

See [GETTING_STARTED.md](GETTING_STARTED.md).

### Why do some websites show a blank page in the starter browser?

Those sites tell browsers not to display them inside another page. The starter loads pages in iframes, so it cannot show them. A proxy option is proposed in [#1](https://github.com/kkaixzz/HexOS/issues/1).

### Where are my starter bookmarks stored?

In your browser's `localStorage`, under the key `hexos.bookmarks`. They stay on your device.

### Why is there no CI workflow yet?

The connection used to set up this repository could not create files under `.github/workflows`. The workflow is waiting to be added by hand, see [#7](https://github.com/kkaixzz/HexOS/issues/7), which includes the file.

## Contributing

### How can I help?

Read [CONTRIBUTING.md](../CONTRIBUTING.md), then pick an issue labelled [good first issue](https://github.com/kkaixzz/HexOS/labels/good%20first%20issue).

### How do I report a security problem?

Use GitHub's private vulnerability reporting, described in [SECURITY.md](../SECURITY.md). Please do not open a public issue.

### Which license applies?

The [MIT License](../LICENSE).
