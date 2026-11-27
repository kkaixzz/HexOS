# HexOS

HexOS is a lightweight web browser that runs entirely in the browser. It has tabs, an address bar with built-in search, back and forward navigation, and bookmarks.

## Features

- Multiple tabs with a start page for new tabs
- Address bar that opens a URL or searches when the text is not an address
- Back, forward, reload and home
- Bookmarks saved in `localStorage` and shown in a bar
- No build step and no dependencies

## Getting started

```bash
git clone https://github.com/kkaixzz/HexOS.git
cd HexOS
npm start
```

You can also open `index.html` directly in any modern browser.

## Project structure

```text
index.html        App shell
src/app.js        Tabs, navigation and bookmarks
src/styles.css    Styles
.github/workflows CI
```

## Known limitations

Pages load inside sandboxed iframes, so sites that block embedding (for example with `X-Frame-Options`) will not display. Proxy-based loading is on the roadmap.

## Roadmap

See the [v0.1 MVP milestone](https://github.com/kkaixzz/HexOS/milestone/1) and the open issues.

## License

[MIT](LICENSE)
