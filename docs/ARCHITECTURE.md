# Architecture

This document explains how HexOS is put together. It covers two things, kept apart on purpose:

1. [The live app](#the-live-app) at [os.hexos.rf.gd](https://os.hexos.rf.gd/), whose source is not yet published here ([#8](https://github.com/kkaixzz/HexOS/issues/8)).
2. [The starter browser shell](#the-starter-browser-shell) that lives in this repository.

---

## The live app

### Overview

The live app is a single-page React application built with Vite. One codebase serves both experiences, **hexOS** (desktop) and **hexTouch** (phone), so apps, files and settings are shared. A hosted backend provides accounts, data and server features.

```mermaid
flowchart LR
    subgraph Browser
        R["React app"]
        UI["UI components"]
        SH["Shell: desktop or phone"]
        AP["Apps"]
        R --> SH
        SH --> AP
        R --> UI
    end
    subgraph Backend["Hosted backend"]
        AU["Accounts and sessions"]
        DB["Owner-scoped data: profiles, files, notes, events"]
        FN["Server functions"]
    end
    R --> AU
    R --> DB
    AP --> FN
```

### Start-up phases

The top-level component moves through these phases:

```mermaid
stateDiagram-v2
    [*] --> choose: no saved platform
    [*] --> boot: platform saved
    choose --> boot: pick desktop or phone
    boot --> setup: not signed in, new device
    boot --> login: not signed in, returning
    boot --> lock: signed in
    boot --> desktop: signed in, no lock
    setup --> desktop
    login --> desktop
    lock --> desktop
    desktop --> installer: Recovery
    installer --> setup: install an edition
    installer --> desktop: cancel
```

The installed edition decides which address the desktop uses. Opening another edition's address shows a notice instead of switching editions.

### Source layout (live app)

The layout of the app, as reviewed for this documentation:

| Area | Purpose |
| --- | --- |
| `src/pages` | Public pages: About, Contact, Versions, edition detail, password reset, not found |
| `src/os` | The operating system shell: boot, setup, login, lock, desktop, Dock, menu bar, Launchpad, Dynamic Island, settings state |
| `src/os/apps` | Built-in and store apps (Finder, hexBrowser, hexOnline, hexStore, Settings, Notes, Calendar, Music, Photos, Terminal, Weather, Clock, games, hexMods, hexVM) |
| `src/os/phone` | The hexTouch shell: home screen, island, sheets, app chrome |
| `src/os/linked` | Linked accounts and sync status |
| `src/os/vm` | hexVM guest machines |
| `src/os/tour`, `src/os/film` | The original walkthrough and the short film studio |
| `src/components/ui` | Shared UI primitives built on Radix UI |
| `src/lib` | Session handling and the backend client |

### App registry

Every app is described once in a manifest: id, name, icon colours, category, default window size, version and description. A second map links each id to its React component. Member-made community apps are added to the manifest at run time and use ids that start with `c_`, which resolve to a generic community app host.

### Editions

An edition is a data object: number, name, era, tagline, appearance (light or dark), accent colour, wallpaper, Liquid Glass settings, Dock size and Dock magnification. Choosing an edition applies that object to the profile settings. The default edition is Solora 27.

### Data and privacy

- Profiles, files, notes and events are **owner-scoped**: a signed-in member can only read their own.
- Contact messages are readable by staff only.
- Linked-account state is staff-only. The linking service returns only connection status, the other member's display name and the installed desktop version. Codes are generated on the server, shown once, stored as digests and expire after 15 minutes.
- Backups exclude uploaded files.
- The lock PIN is stored hashed.

### Server functions

The hosted backend runs server functions for community apps, linked-account updates, hexOnline, Premium, weather and web search. Search credentials stay on the server.

### hexOnline etiquette

Requests share pacing and back off when the server is busy, and polling is reduced when it can be.

---

## The starter browser shell

### Files

| File | Role |
| --- | --- |
| `index.html` | The page: tab bar, toolbar, bookmarks bar, viewport and start page. Includes meta tags and a link to the live app |
| `src/app.js` | All behaviour: tabs, navigation, bookmarks, rendering |
| `src/styles.css` | Dark theme, layout and controls |

### State

State is a few variables in `src/app.js`:

```text
tabs      array of { id, title, history[], index, frame }
activeId  id of the visible tab
nextId    counter for new tab ids
```

Each tab keeps its own `history` array and a pointer `index`, so back and forward work per tab. The `frame` is a lazily created iframe, added to the viewport the first time the tab navigates.

### Navigation flow

```mermaid
flowchart TD
    A["User submits the address bar"] --> B["normalizeInput"]
    B -->|"Starts with http:// or https://"| U["Use as is"]
    B -->|"No spaces and contains a dot"| H["Prefix https://"]
    B -->|"Anything else"| S["DuckDuckGo search URL"]
    U --> N["navigate(tab, url)"]
    H --> N
    S --> N
    N --> F["Push to tab history, set iframe src"]
    F --> R["render: tabs, address, bookmarks, start page"]
```

### Rendering

`render()` is called after every state change. It shows the active tab's iframe, hides the others, toggles the start page, updates the address bar and the bookmark star, then redraws the tab strip and the bookmarks bar. Tab titles and bookmark labels are set with `textContent`, never `innerHTML`.

### Storage

Bookmarks are stored as JSON in `localStorage` under `hexos.bookmarks`. Reads and writes are wrapped in `try` and `catch`, so corrupted data falls back to an empty list.

### Isolation

Each page loads in an iframe with `sandbox="allow-scripts allow-forms allow-popups allow-same-origin"`.

### Known limits

Sites that send `X-Frame-Options` or a CSP `frame-ancestors` rule cannot be shown. A proxy layer is proposed in [#1](https://github.com/kkaixzz/HexOS/issues/1).
