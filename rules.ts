import fs from "fs";
import { KarabinerRules } from "./types";
import {
  createHyperSubLayers,
  app,
  appWithPicker,
  display,
  layout,
  open,
  window,
  shell,
} from "./utils";

const rules: KarabinerRules[] = [
  // Define the Hyper key itself
  {
    description: "Hyper Key (⌃⌥⇧⌘)",
    manipulators: [
      {
        description: "Caps Lock -> Hyper Key",
        from: {
          key_code: "caps_lock",
          modifiers: {
            optional: ["any"],
          },
        },
        to: [
          {
            set_variable: {
              name: "hyper",
              value: 1,
            },
          },
        ],
        to_after_key_up: [
          {
            set_variable: {
              name: "hyper",
              value: 0,
            },
          },
        ],
        to_if_alone: [
          {
            key_code: "escape",
          },
        ],
        type: "basic",
      },
      //      {
      //        type: "basic",
      //        description: "Disable CMD + Tab to force Hyper Key usage",
      //        from: {
      //          key_code: "tab",
      //          modifiers: {
      //            mandatory: ["left_command"],
      //          },
      //        },
      //        to: [
      //          {
      //            key_code: "tab",
      //          },
      //        ],
      //      },
    ],
  },
  ...createHyperSubLayers({
    spacebar: open(
      "raycast://extensions/stellate/mxstbr-commands/create-notion-todo"
    ),
    // iTerm2: hyper + arrows switches split panes directly (⌘⌥ + arrow),
    // no sublayer needed — faster and immune to w-release timing.
    left_arrow: {
      description: "iTerm2: Pane Left",
      conditions: [
        {
          type: "frontmost_application_if",
          bundle_identifiers: ["^com\\.googlecode\\.iterm2$"],
        },
      ],
      to: [
        {
          key_code: "left_arrow",
          modifiers: ["right_command", "right_option"],
        },
      ],
    },
    right_arrow: {
      description: "iTerm2: Pane Right",
      conditions: [
        {
          type: "frontmost_application_if",
          bundle_identifiers: ["^com\\.googlecode\\.iterm2$"],
        },
      ],
      to: [
        {
          key_code: "right_arrow",
          modifiers: ["right_command", "right_option"],
        },
      ],
    },
    up_arrow: {
      description: "iTerm2: Pane Up",
      conditions: [
        {
          type: "frontmost_application_if",
          bundle_identifiers: ["^com\\.googlecode\\.iterm2$"],
        },
      ],
      to: [
        {
          key_code: "up_arrow",
          modifiers: ["right_command", "right_option"],
        },
      ],
    },
    down_arrow: {
      description: "iTerm2: Pane Down",
      conditions: [
        {
          type: "frontmost_application_if",
          bundle_identifiers: ["^com\\.googlecode\\.iterm2$"],
        },
      ],
      to: [
        {
          key_code: "down_arrow",
          modifiers: ["right_command", "right_option"],
        },
      ],
    },
    // b = "B"rowse
    b: {
      f: open("https://facebook.com"),
      g: open("https://github.com"),
      n: open("https://news.ycombinator.com"),
      t: open("https://twitter.com"),
      y: open("https://youtube.com"),
      
    },
    // o = "Open" applications
    o: {
      // 1: app("1Password"),
      a: app("Android Studio"),
      b: app("Obsidian"),
      c: app("Claude"),
      f: app("Finder"),
      g: app("Google Chrome"),
      h: app("Herdr"),
      i: app("iTerm-2"),
      k: app("TickTick"),
      l: app("WalletApp"),
      m: app("Microsoft Outlook"),
      n: app("Notion"),
      p: app("Postman"),
      s: app("Simulator"),
      t: app("Microsoft Teams"),
      v: app("Visual Studio Code"),
      w: app("Whatsapp"),
      x: appWithPicker("Xcode"),
      
      // Open todo list managed via *H*ypersonic
      // h: open(
      //   "notion://www.notion.so/stellatehq/7b33b924746647499d906c55f89d5026"
      // ),
      
      // l: open(
      //   "raycast://extensions/stellate/mxstbr-commands/open-mxs-is-shortlink"
      // ),
    },

    // TODO: This doesn't quite work yet.
    // l = "Layouts" via Raycast's custom window management
    // l: {
    //   // Coding layout
    //   c: shell`
    //     open -a "Visual Studio Code.app"
    //     sleep 0.2
    //     open -g "raycast://customWindowManagementCommand?position=topLeft&relativeWidth=0.5"

    //     open -a "Terminal.app"
    //     sleep 0.2
    //     open -g "raycast://customWindowManagementCommand?position=topRight&relativeWidth=0.5"
    //   `,
    // },

    // w = "Window"
    w: {
      semicolon: {
        description: "Window: Hide",
        to: [
          {
            key_code: "h",
            modifiers: ["right_command"],
          },
        ],
      },
      y: window("previous-display"),
      o: window("next-display"),
      k: window("top-half"),
      j: window("bottom-half"),
      h: window("left-half"),
      l: window("right-half"),
      f: window("maximize"),
      // "E"ntire screen: native macOS fullscreen, which unlike f also hides the
      // menu bar and Dock. Toggles, so the same keys exit fullscreen.
      e: {
        description: "Window: Fullscreen",
        to: [
          {
            key_code: "f",
            modifiers: ["right_control", "right_command"],
          },
        ],
      },
      // iTerm2 maps ⌃⇧Tab/⌃Tab to most-recently-used tab order, so use its
      // positional Previous/Next Tab shortcuts (⌘⇧[ / ⌘⇧]) there instead.
      u: [
        {
          description: "Window: Previous Tab (iTerm2)",
          conditions: [
            {
              type: "frontmost_application_if",
              bundle_identifiers: ["^com\\.googlecode\\.iterm2$"],
            },
          ],
          to: [
            {
              key_code: "open_bracket",
              modifiers: ["right_command", "right_shift"],
            },
          ],
        },
        {
          description: "Window: Previous Tab",
          to: [
            {
              key_code: "tab",
              modifiers: ["right_control", "right_shift"],
            },
          ],
        },
      ],
      i: [
        {
          description: "Window: Next Tab (iTerm2)",
          conditions: [
            {
              type: "frontmost_application_if",
              bundle_identifiers: ["^com\\.googlecode\\.iterm2$"],
            },
          ],
          to: [
            {
              key_code: "close_bracket",
              modifiers: ["right_command", "right_shift"],
            },
          ],
        },
        {
          description: "Window: Next Tab",
          to: [
            {
              key_code: "tab",
              modifiers: ["right_control"],
            },
          ],
        },
      ],
      n: {
        description: "Window: Next Window",
        to: [
          {
            key_code: "grave_accent_and_tilde",
            modifiers: ["right_command"],
          },
        ],
      },
      b: {
        description: "Window: Back",
        to: [
          {
            key_code: "open_bracket",
            modifiers: ["right_command"],
          },
        ],
      },
      // Note: No literal connection. Both f and n are already taken.
      m: {
        description: "Window: Forward",
        to: [
          {
            key_code: "close_bracket",
            modifiers: ["right_command"],
          },
        ],
      },
    },

    // d = "Display" — move windows to a specific monitor.
    // Screens are numbered by position (1 built-in, then externals left to right,
    // top to bottom) so the same keys work at any desk; a missing screen is a
    // silent no-op.
    d: {
      u: display(1),
      i: display(2),
      o: display(3),
      1: layout("work", {
        1: ["com.google.Chrome", "net.whatsapp.WhatsApp"],
        2: ["com.googlecode.iterm2", "com.apple.dt.Xcode", "com.microsoft.VSCode"],
        3: [
          "com.microsoft.teams2",
          "md.obsidian",
          "com.microsoft.Outlook",
          "com.apple.iphonesimulator",
          "com.anthropic.claudefordesktop",
        ],
      }),
    },

    // s = "System"
    s: {
      // "A"ll apps via Mission Control
      a: {
        to: [
          {
            key_code: "mission_control",
          },
        ],
      },
      u: {
        to: [
          {
            key_code: "volume_increment",
          },
        ],
      },
      j: {
        to: [
          {
            key_code: "volume_decrement",
          },
        ],
      },
      i: {
        to: [
          {
            key_code: "display_brightness_increment",
          },
        ],
      },
      k: {
        to: [
          {
            key_code: "display_brightness_decrement",
          },
        ],
      },
      l: {
        to: [
          {
            key_code: "q",
            modifiers: ["right_control", "right_command"],
          },
        ],
      },
      p: {
        to: [
          {
            key_code: "play_or_pause",
          },
        ],
      },
      semicolon: {
        to: [
          {
            key_code: "fastforward",
          },
        ],
      },
      e: open(
        `raycast://extensions/thomas/elgato-key-light/toggle?launchType=background`
      ),
      // "D"o not disturb toggle
      d: open(
        `raycast://extensions/yakitrak/do-not-disturb/toggle?launchType=background`
      ),
      // "T"heme
      t: open(`raycast://extensions/raycast/system/toggle-system-appearance`),
      c: open("raycast://extensions/raycast/system/open-camera"),
      // 'v'oice
      v: {
        to: [
          {
            key_code: "spacebar",
            modifiers: ["left_option"],
          },
        ],
      },
    },

    // v = "moVe" which isn't "m" because we want it to be on the left hand
    // so that hjkl work like they do in vim
    v: {
      h: {
        to: [{ key_code: "left_arrow" }],
      },
      j: {
        to: [{ key_code: "down_arrow" }],
      },
      k: {
        to: [{ key_code: "up_arrow" }],
      },
      l: {
        to: [{ key_code: "right_arrow" }],
      },
      // Magicmove via homerow.app
      m: {
        to: [{ key_code: "f", modifiers: ["right_control"] }],
        // TODO: Trigger Vim Easymotion when VSCode is focused
      },
      // Scroll mode via homerow.app
      s: {
        to: [{ key_code: "j", modifiers: ["right_control"] }],
      },
      d: {
        to: [{ key_code: "d", modifiers: ["right_shift", "right_command"] }],
      },
      u: {
        to: [{ key_code: "page_down" }],
      },
      i: {
        to: [{ key_code: "page_up" }],
      },
    },

    // c = Musi*c* which isn't "m" because we want it to be on the left hand
    c: {
      p: {
        to: [{ key_code: "play_or_pause" }],
      },
      n: {
        to: [{ key_code: "fastforward" }],
      },
      b: {
        to: [{ key_code: "rewind" }],
      },
    },

    // r = "Raycast"
    r: {
      c: open("raycast://extensions/thomas/color-picker/pick-color"),
      n: open("raycast://script-commands/dismiss-notifications"),
      l: open(
        "raycast://extensions/stellate/mxstbr-commands/create-mxs-is-shortlink"
      ),
      e: open(
        "raycast://extensions/raycast/emoji-symbols/search-emoji-symbols"
      ),
      p: open("raycast://extensions/raycast/raycast/confetti"),
      a: open("raycast://extensions/raycast/raycast-ai/ai-chat"),
      s: open("raycast://extensions/peduarte/silent-mention/index"),
      h: open(
        "raycast://extensions/raycast/clipboard-history/clipboard-history"
      ),
      1: open(
        "raycast://extensions/VladCuciureanu/toothpick/connect-favorite-device-1"
      ),
      2: open(
        "raycast://extensions/VladCuciureanu/toothpick/connect-favorite-device-2"
      ),
    },
  }),
  {
    description: "Change Backspace to Spacebar when Minecraft is focused",
    manipulators: [
      {
        type: "basic",
        from: {
          key_code: "delete_or_backspace",
        },
        to: [
          {
            key_code: "spacebar",
          },
        ],
        conditions: [
          {
            type: "frontmost_application_if",
            file_paths: [
              "^/Users/mxstbr/Library/Application Support/minecraft/runtime/java-runtime-gamma/mac-os-arm64/java-runtime-gamma/jre.bundle/Contents/Home/bin/java$",
            ],
          },
        ],
      },
    ],
  },
];

fs.writeFileSync(
  "karabiner.json",
  JSON.stringify(
    {
      global: {
        show_in_menu_bar: false,
      },
      profiles: [
        {
          name: "Default",
          // The OnMicro K68 is a PC-layout keyboard: the key next to the spacebar
          // is Alt, so macOS sees Option where Command should be. Swap them back,
          // on that keyboard only — the built-in Apple keyboard is already correct.
          devices: [
            {
              identifiers: {
                is_keyboard: true,
                vendor_id: 39658,
                product_id: 4137,
              },
              simple_modifications: [
                {
                  from: { key_code: "left_option" },
                  to: [{ key_code: "left_command" }],
                },
                {
                  from: { key_code: "left_command" },
                  to: [{ key_code: "left_option" }],
                },
                {
                  from: { key_code: "right_option" },
                  to: [{ key_code: "right_command" }],
                },
                {
                  from: { key_code: "right_command" },
                  to: [{ key_code: "right_option" }],
                },
              ],
            },
          ],
          complex_modifications: {
            rules,
          },
        },
      ],
    },
    null,
    2
  )
);
