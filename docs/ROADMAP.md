# Roadmap

This roadmap covers **this repository**: the starter browser shell, documentation and community setup. The live app at [os.hexos.rf.gd](https://os.hexos.rf.gd/) has its own numbered update history, shown in **Settings → System Updates**.

Items are not promises or dates. Each links to an issue where the details and discussion live. Pull requests are welcome on any of them, see [CONTRIBUTING.md](../CONTRIBUTING.md).

## Shipped

- [x] Tabs with a start page
- [x] Address bar with built-in search
- [x] Back, forward, reload and home
- [x] Bookmarks saved in `localStorage`
- [x] Documentation, community files, issue and pull request templates
- [x] Link to the live app from the start page and the README

## Now: v0.1 MVP

Tracked in the [v0.1 MVP milestone](https://github.com/kkaixzz/HexOS/milestone/1).

- [ ] [#4 Settings panel (search engine, theme, home page)](https://github.com/kkaixzz/HexOS/issues/4)
- [ ] [#3 Browsing history page](https://github.com/kkaixzz/HexOS/issues/3)
- [ ] [#2 Real page titles and favicons on tabs](https://github.com/kkaixzz/HexOS/issues/2)
- [ ] [#5 Keyboard shortcuts for tabs and navigation](https://github.com/kkaixzz/HexOS/issues/5)
- [ ] [#1 Load pages through a proxy so blocked sites can display](https://github.com/kkaixzz/HexOS/issues/1) (high priority)

## Quality and tooling

- [ ] [#6 Unit tests for address normalization and bookmarks](https://github.com/kkaixzz/HexOS/issues/6)
- [ ] [#7 GitHub Actions CI workflow](https://github.com/kkaixzz/HexOS/issues/7)
- [ ] [#10 Treat localhost and host:port input as an address](https://github.com/kkaixzz/HexOS/issues/10)
- [ ] [#11 Tab accessibility: aria-selected and arrow-key navigation](https://github.com/kkaixzz/HexOS/issues/11)

## Presentation

- [ ] [#9 Real screenshots in the README and docs](https://github.com/kkaixzz/HexOS/issues/9)
- [ ] [#12 Favicon and web app manifest](https://github.com/kkaixzz/HexOS/issues/12)
- [ ] [#13 PNG preview image for social sharing](https://github.com/kkaixzz/HexOS/issues/13)

## Needs a decision

- [ ] [#8 Decide how and when to publish the full app source](https://github.com/kkaixzz/HexOS/issues/8)

The full app uses a hosted backend and has not been reviewed for public release yet. Until that review is done, the docs describe the live app from the outside.

## How priorities are chosen

1. Bugs and accessibility problems come first.
2. Then the v0.1 MVP milestone.
3. Then tooling and presentation.

Have an idea? Open a [feature request](https://github.com/kkaixzz/HexOS/issues/new?template=feature_request.yml) or start a [discussion](https://github.com/kkaixzz/HexOS/discussions).
