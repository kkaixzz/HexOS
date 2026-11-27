# Features

This page lists what HexOS does. It has two parts: the **live app** at [os.hexos.rf.gd](https://os.hexos.rf.gd/), and the **starter browser shell** in this repository.

- [The live app](#the-live-app)
- [The starter browser shell](#the-starter-browser-shell-in-this-repository)

---

## The live app

### Two experiences

| | hexOS | hexTouch |
| --- | --- | --- |
| Built for | Desktops and laptops | Phones and tablets |
| Interface | Windows, a Dock, a menu bar and adjustable Liquid Glass | Swipeable home screens, full-screen apps, quick settings and a Dynamic Island |
| Editions | Tundra 21, Cobalt 22, Meridian 23, Harbor 24, Canyon 25, Ventra 26, Solora 27, Nova 28 | Pebble 21, Dawn 22, Mist 23, Tide 24, Petal 25, Glimmer 26, Skyline 27, Aurora 28 |
| Updates | Its own numbered track | A separate numbered track |

The platform choice is saved on the device. Switch under **Settings → Display → Software**. Device layout can also be set to Auto, Phone or Desktop.

On the phone, the status bar opens quick settings and notifications, the bottom bar goes home on tap or swipe up and opens recent apps on hold, and at most six apps stay open at once.

### Editions

Each desktop edition is a complete look with its own appearance, accent colour, wallpaper and glass settings.

| Edition | Era | Tagline |
| --- | --- | --- |
| Tundra 21 | Classic | Flat, simple and fast. The original hexOS look |
| Cobalt 22 | Classic | A touch of depth with soft, solid panels |
| Meridian 23 | Modern | Frosted panels with a gentle blur |
| Harbor 24 | Modern | Calm blues and clean frosted glass |
| Canyon 25 | Modern | Warm light and rounded, floating windows |
| Ventra 26 | Glass | The first Liquid Glass. Bright, soft and rounded |
| Solora 27 | Glass | Silver, white and blue Liquid Glass. The flagship |
| Nova 28 | Future | Ultra clear glass, deeper reflections, the newest look |

### Start-up, accounts and security

- Boot screen, first-time setup and a lock screen
- Sign-in with email or Google
- An optional lock PIN, stored hashed
- Recovery that requires confirmation
- Linked accounts: connect two accounts with a one-time code (valid for 15 minutes, usable once) so both desktops catch up to the same release. Only connection status, the other member's display name and the installed version are shared. Settings, files, messages, roles, apps and passwords are never copied
- Backups that exclude uploaded files

### Built-in apps

| App | What it does |
| --- | --- |
| Finder | Browse, organise, upload and download your files |
| hexBrowser | Tabs, bookmarks, history and web search |
| hexOnline | Friends, messages and group chats with other hexOS people |
| hexStore | Find and install new apps |
| System Settings | Make hexOS yours, including the Liquid Glass engine |
| Notes | Write notes that save as you type |
| Calendar | Events and reminders in month, week and day views |
| Music | Play your own songs and build playlists |
| Photos | Your pictures and albums |
| Game Center | Your games, achievements and friends |
| Calculator | Standard and scientific calculator |
| Weather | Live weather for any city |
| Clock | World clock, alarms, stopwatch and timer |
| Terminal | A simulated hexOS command line |
| Activity Monitor | See what is running |
| Launchpad | A full-screen launcher for every app |
| Trash | Deleted files wait here |

Quick Look (file preview) and Version Recovery (go back to an earlier version of hexOS) are built in as well.

### hexStore apps

| App | What it does |
| --- | --- |
| Snake | The classic. Arrow keys to steer |
| Paint | Draw with a brush, pick colours and clear the canvas |
| Tic-Tac-Toe | Play against the computer |
| Hex Clicker | Click the hex, buy upgrades and watch the numbers climb. Progress is saved |
| hexMods | The official place to get hexOS mods, or make your own (beta) |
| hexVM | Run a whole mini hexOS in a window |

Members can also publish community apps. Community apps and author updates require admin review.

### hexVM

Up to four small guest machines, each with its own miniature files and settings. Guests can run any edition from 21 to 28, independently of the host and safely apart from your real files.

### hexMods (beta)

Style the existing hexOS, Windows-style or Linux-style layouts with checked, appearance-only code. Press **Ctrl + Alt + Shift + M** to turn mods off. The Create tab includes a copyable design prompt. Mods are not applied to the phone layout.

### hexOnline

Friends, messages, public and private servers, channels and server-specific moderation. Profile and server pictures are images rather than emoji, while message reactions still use emoji.

### System updates and recovery

- Each OS feature ships as a numbered release under **Settings → System Updates**
- New features wait for the installed release
- Version Recovery lets you see every version before you go back
- Publishing a website build and installing an OS release are separate things

### Help and tour

- An original walkthrough in Help covers boot, setup, Finder, hexBrowser, hexOnline, the Dynamic Island, hexStore, hexMods, hexVM, Liquid Glass and both editions
- A short film studio can preview and record a silent production, never your real desktop, files, camera or microphone

### Pages

Boot, setup, login, recovery and each installed edition's desktop have their own addresses. Public pages: [About](https://os.hexos.rf.gd/about), [Contact](https://os.hexos.rf.gd/contact), [Versions](https://os.hexos.rf.gd/versions), a page for each edition, and password reset.

### When key features arrived

| Update | Title |
| --- | --- |
| 27.9 | Unlock with a PIN |
| 27.16 | Go back in time |
| 27.23 | hexOnline servers |
| 27.28 | hexMods and Hex Clicker (beta) |
| 27.33 | hexOS Premium |
| 27.36 | hexVM and new icons |
| 27.40 | Two accounts, one update |
| 27.41 | The original walkthrough, in Help |
| 28.0 | Aurora 28.0, the first hexTouch release |

The complete numbered history is shown in **Settings → System Updates** in the live app.

---

## The starter browser shell (in this repository)

A small, dependency-free browser shell. Source: [`index.html`](../index.html), [`src/app.js`](../src/app.js), [`src/styles.css`](../src/styles.css).

| Feature | Details |
| --- | --- |
| Tabs | Open and close tabs, each with its own history. Closing the last tab opens a fresh one |
| Start page | New tabs show a start page with a link to the live app |
| Address bar | Opens a URL, or searches DuckDuckGo when the text is not an address |
| Navigation | Back, forward, reload and home |
| Bookmarks | Star a page to save it. Bookmarks show in a bar and persist in `localStorage` |
| Isolation | Pages load in sandboxed iframes (`allow-scripts allow-forms allow-popups allow-same-origin`) |
| No dependencies | No build step, no framework, no runtime packages |

### Known limitations

- Sites that forbid embedding do not display ([#1](https://github.com/kkaixzz/HexOS/issues/1))
- Tabs show the hostname, not the page title or favicon ([#2](https://github.com/kkaixzz/HexOS/issues/2))
- No history page yet ([#3](https://github.com/kkaixzz/HexOS/issues/3))
- No settings panel yet ([#4](https://github.com/kkaixzz/HexOS/issues/4))
- No keyboard shortcuts yet ([#5](https://github.com/kkaixzz/HexOS/issues/5))
- `localhost:3000` is treated as a search ([#10](https://github.com/kkaixzz/HexOS/issues/10))

Screenshots will be added once reviewed for personal information ([#9](https://github.com/kkaixzz/HexOS/issues/9)).
