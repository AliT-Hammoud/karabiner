# @mxstbr's Karabiner Elements configuration

If you like TypeScript and want your Karabiner configuration maintainable & type-safe, you probably want to use the custom configuration DSL / generator I created in `rules.ts` and `utils.ts`!

> “This repo is incredible - thanks so much for putting it together! I always avoided Karabiner mostly because of its complicated configuration. **Your project makes it so much easier to work with and so much more powerful. I'm geeking out on how much faster I'm going to be now.**”
>
> — @jhanstra ([source](https://github.com/mxstbr/karabiner/pull/4))

Watch the video about this repo:

[<img width="772" alt="CleanShot 2024-04-17 at 17 47 16@2x" src="https://github.com/mxstbr/karabiner/assets/7525670/c8565c48-10ad-4479-b690-ddc35d1ca8ce">](https://www.youtube.com/watch?v=j4b_uQX3Vu0)

Watch my interview with Raycast for a deeper dive into how I connect this with Raycast as my personal productivity system:

[![](https://github.com/mxstbr/karabiner/assets/7525670/f974cee3-ac92-4f80-8bf7-9efdf81f78b5)](https://www.youtube.com/watch?v=m5MDv9qwhU8)

You probably don't want to use my exact configuration, as it's optimized for my personal style & usage. Best way to go about using this if you want to? Probably delete all the sublayers in `rules.ts` and add your own based on your own needs!

## Installation

1. Install & start [Karabiner Elements](https://karabiner-elements.pqrs.org/)
1. Clone this repository
2. open the repo for the `karabiner`
3. builds the `karabiner.json` from the `rules.ts`.
4. run `yarn build:deploy` to build `karabiner.json` from `rules.ts` and copy it directly into `~/.config/karabiner/` (or run `yarn deploy` to only copy an already-built `karabiner.json`)
5. Karabiner reloads `karabiner.json` automatically when it changes. If a change isn't picked up, [restart Karabiner-Console-User-Server](https://karabiner-elements.pqrs.org/docs/manual/misc/configuration-file-path/) with `` launchctl kickstart -k gui/$(id -u)/org.pqrs.service.agent.Karabiner-Console-User-Server ``

## Keybindings

Caps Lock is the **Hyper** key (⌃⌥⇧⌘). Tapped on its own it sends `Escape`; held down it activates a sublayer, so every binding below is `Hyper + <sublayer> + <key>`.

`Hyper + Space` creates a Notion todo via Raycast.

`Hyper + ←↑↓→` switches iTerm2 split panes (`⌘⌥` + arrow) when iTerm2 is frontmost, and does nothing elsewhere. These sit at the top level rather than under a sublayer so pane navigation is a single chord, with no dependence on how long the sublayer key is held.

For a top-level command to stay app-gated, `createHyperSubLayers()` in `utils.ts` re-appends the command's own `conditions` after the hyper/sublayer-variable conditions it generates — that generated array is a literal and would otherwise replace them, firing the binding in every app. Sublayer commands already get this for free from `createHyperSubLayer()`.

### `b` — Browse

| Key | Opens |
| --- | --- |
| `f` | facebook.com |
| `g` | github.com |
| `n` | news.ycombinator.com |
| `t` | twitter.com |
| `y` | youtube.com |

### `o` — Open applications

| Key | App | Key | App |
| --- | --- | --- | --- |
| `a` | Android Studio | `m` | Microsoft Outlook |
| `b` | O**b**sidian | `n` | Notion |
| `c` | Claude | `p` | Postman |
| `f` | Finder | `s` | Device Hub |
| `g` | Google Chrome | `t` | Microsoft Teams |
| `h` | Herdr | `v` | Visual Studio Code |
| `i` | iTerm2 | `w` | WhatsApp |
| `k` | TickTick | `x` | Xcode (window picker) |
| `l` | WalletApp | | |

`x` goes through `appWithPicker()` in `utils.ts`, which runs `scripts/pick_window.applescript` so you can choose between multiple open Xcode windows instead of just focusing the app. The script is app-agnostic — it takes the app name as its only argument:

- **Labels come from each window's document path**, formatted like Xcode's "Open Recent" menu — `E-Sim.xcworkspace — esim-b2c-ios` — so different checkouts of the same project stay distinguishable.
- **Duplicates get disambiguated**: several windows on the same project are tagged with the file each one is showing (`E-Sim.xcworkspace — esim-b2c-ios (Shared.swift)`), and anything still identical gets a trailing `[n]`.
- **Fallbacks**: apps that don't expose document paths fall back to window titles containing an em dash (which drops Xcode auxiliary windows like "Archives" and "Organizer"), then to all named windows.
- **Shortcuts**: one window is focused directly without a prompt, and if the app isn't running it's just launched.

Because the app name only arrives at runtime, the script can't compile app-specific terminology (`document`, `path`) ahead of time; it builds the AppleScript as text and evaluates it with `run script` against the real app. Windows are raised by their window `id` where available, falling back to the title.

### `w` — Window

| Key | Action |
| --- | --- |
| `h` / `l` | Left / right half |
| `k` / `j` | Top / bottom half |
| `f` | Maximize |
| `e` | Entire screen (native fullscreen, toggles) |
| `y` / `o` | Previous / next display |
| `u` / `i` | Previous / next tab |
| `n` | Next window of the same app |
| `b` / `m` | Back / forward |
| `;` | Hide window |

Window positioning goes through Raycast's window management commands. Split panes are on `Hyper + ←↑↓→` rather than in this sublayer.

**Tab switching (`u` / `i`)** sends `⌃⇧Tab` / `⌃Tab` in most apps. iTerm2 maps those to *most-recently-used* tab order, so when iTerm2 is frontmost the same keys send `⌘⇧[` / `⌘⇧]` instead — iTerm2's positional Previous/Next Tab. This is implemented as two manipulators on the same key, the iTerm2-conditional one first; see the `frontmost_application_if` condition in `rules.ts`.

### `d` — Display

| Key | Action |
| --- | --- |
| `u` | Move frontmost window to screen 1 |
| `i` | Move frontmost window to screen 2 |
| `o` | Move frontmost window to screen 3 |
| `1` | Arrange the **work** layout (below) |

Unlike `w`'s previous/next display, these target a specific monitor, which matters once
three are connected. Screens are numbered by position: 1 is the built-in display, then
externals left to right (top to bottom when stacked) as arranged in System Settings →
Displays. That way the same keys work at any desk, and a screen that isn't connected is a
no-op.

**Work layout (`1`)** moves every window of these apps to its screen and maximizes it
there. Apps that aren't running are skipped, not launched.

| Screen | Apps |
| --- | --- |
| 1 | Google Chrome, WhatsApp |
| 2 | iTerm2, Xcode, Visual Studio Code |
| 3 | Microsoft Teams, Obsidian, Microsoft Outlook, Simulator, Claude |

To change the arrangement or add another layout, edit the `layout()` call under `d` in
`rules.ts`; apps are listed by bundle id.

`scripts/move_to_display.js` moves a window through the app's own AppleScript `bounds`,
which covers scriptable apps (iTerm2, Chrome, Finder). Everything else (VS Code, Claude,
Teams, Obsidian, Simulator, WhatsApp) falls back to System Events, which needs
Accessibility. A Karabiner keypress gets this through the grant on
Karabiner-Console-User-Server, so running the script from a terminal can behave
differently.

### `s` — System

| Key | Action |
| --- | --- |
| `a` | Mission Control (**a**ll windows) |
| `u` / `j` | Volume up / down |
| `i` / `k` | Brightness up / down |
| `l` | **L**ock screen |
| `p` | Play / pause |
| `;` | Next track |
| `e` | Toggle Elgato key light |
| `d` | Toggle **d**o not disturb |
| `t` | Toggle system **t**heme |
| `c` | Open **c**amera |
| `v` | **V**oice dictation (`⌥Space`) |

### `v` — moVe

On the left hand so `hjkl` stay vim-like.

| Key | Action |
| --- | --- |
| `h` `j` `k` `l` | Arrow keys |
| `u` / `i` | Page down / page up |
| `m` | Magic**m**ove (homerow.app) |
| `s` | **S**croll mode (homerow.app) |
| `d` | `⇧⌘D` |

### `c` — musi**C**

| Key | Action |
| --- | --- |
| `p` | Play / pause |
| `n` / `b` | Next / previous track |

### `r` — Raycast

| Key | Command |
| --- | --- |
| `c` | Color picker |
| `n` | Dismiss notifications |
| `l` | Create shortlink |
| `e` | Search emoji & symbols |
| `p` | Confetti |
| `a` | Raycast AI chat |
| `s` | Silent mention |
| `h` | Clipboard history |
| `1` / `2` | Connect favorite Bluetooth device 1 / 2 |

### Non-Hyper rules

- **OnMicro K68 keyboard:** it's a PC layout, so the key next to the spacebar reports as Option. Command and Option are swapped back on that device only; the built-in Apple keyboard is untouched.
- **Minecraft:** Backspace sends Space while Minecraft is focused.

## Development

```
yarn install
```

to install the dependencies. (one-time only)

```
yarn run build
```

builds the `karabiner.json` from the `rules.ts`.

```
yarn run watch
```

watches the TypeScript files and rebuilds whenever they change.

## License

Copyright (c) 2022 Maximilian Stoiber, licensed under the [MIT license](./LICENSE.md).
