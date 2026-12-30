---
title: muddy and muddler
description: What muddy and muddler share, what each one adds, and where they behave differently.
---

muddy follows [muddler](https://github.com/demonnic/muddler)'s project format
on purpose. If you know one, you know most of the other. This page lists what
is shared, what each tool adds, and the places where the same project builds
differently.

It compares the current muddy with muddler's source as of September 2026.

## What's the same

| | |
| --- | --- |
| Project layout | An `mfile`, and `src/` with a folder for each kind of item |
| Item files | `aliases.json`, `keys.json`, `scripts.json`, `timers.json`, `triggers.json`, with the same setting names |
| Buttons | `src/buttons/buttons.json`, with settings named as Mudlet names them, and the short names `pushdown`, `flat`, and `customLayout` |
| Timers | `time`, or `hours`, `minutes`, `seconds`, and `milliseconds` |
| Patterns | The same types, `substring` when none is given, and colour patterns written as `"2,0"` |
| Keybindings | `keys`, or `keyCode` and `keyModifier` |
| Lua files | Named after the item, spaces as underscores, beside the JSON file |
| Folders | Directories become folders, and `children` nests items |
| `mfile` | `package`, `version`, `author`, `title`, `description`, `icon`, `dependencies`, `outputFile` |
| Fallbacks | The folder name for a missing `package`, and `README.md` for a missing `description` |
| Tokens | `@PKGNAME@`, `__PKGNAME__`, `@VERSION@`, `__VERSION__` |
| Resources | `src/resources/` is copied into the package |
| Output | `build/<package>.mpackage`, `build/<package>.xml`, and `.output` |
| Generate | `--generate` asks questions and makes a starter project |
| Watch | `--watch` rebuilds when a file changes |

## What muddy adds

| | |
| --- | --- |
| [Add modules](/guides/add-modules/) | `--add` makes a new item from the command line |
| [Ignore patterns](/guides/ignore-patterns/) | `ignore` in the `mfile` leaves files out of a build |
| [Version management](/guides/version-management/) | `muddy version` bumps, prints, or sets the version |
| [Unpack](/guides/unpack/) | Turns a built `.mpackage` back into a project |
| [Signing](/signing/sign/) | Signs a package, and checks one you downloaded |
| [Hot reload](/guides/hot-reload/) | A Mudlet package and helper script that reinstall on every rebuild |
| Watch mode keys | `r` to rebuild now, `q` to quit |
| Other options | `--mfile` to build from a different mfile, `--nerd` for fuller errors |
| Runs on Node.js | `npx @gesslar/muddy`, with no Java to install |
| More key names | `f19` to `f35`, and `cmd`, `meta`, `win`, `opt` as modifiers |
| Shorter pattern types | `begin` and `exact`, as well as muddler's `startOfLine` and `exactMatch` |
| Folder warnings | A warning when a timer or keybinding folder has settings Mudlet won't use |
| Checks on what you wrote | A build that fails, by name, on a timer part out of range or a pattern type that doesn't exist. A warning for a colour pattern Mudlet can't match. |

## What muddler has that muddy doesn't

| | |
| --- | --- |
| `--default` | Makes a full template project with every kind of item. |
| `--version` | Prints muddler's version. |

## Where the same project builds differently

These are accepted by both tools, and the results are not the same. Check
them if you are moving a project from muddler.

| In your project | muddler | muddy |
| --------------- | ------- | ----- |
| A symbol such as `!` | Adds shift for you, as on a US keyboard | Binds the key as written, for any keyboard. On a US keyboard, write `"shift+!"`. See [Keybindings](/format/keys/#things-to-watch-for). |
| A timer part out of range, such as `"minutes": 90` | Writes it as given, `00:90:00.000`, which is not a time | The build fails, naming the timer and the part. Write `"hours": 1, "minutes": 30`. |
| A colour pattern with no comma, such as `"green"` | Stops the build | Warns, and builds the pattern as typed |
| A colour pattern in Mudlet's stored form, `ANSI_COLORS_F{2}_B{0}` | Stops the build | Works the same as `"2,0"` |
| Colour numbers in the package | As typed: `F{2}` | Padded to three digits: `F{002}`. Mudlet reads both the same. |
| A colour pattern from a package Mudlet exported, such as `FG6BG2` | Stops the build | Reads it as the colours Mudlet means by it |
| Words for a button's numbered settings, such as `"location": "left"` | Writes the word into the package, which Mudlet can't read | Works the same as the number |
| A button setting with a wrong value, such as `"buttonColumn": "two"` | Writes it into the package as typed | Fails the build |
| `buttonColor` on a button | Writes it into the package | Leaves it out. Mudlet no longer reads it either way. |
| `buttonFillerOffset` on a toolbar | Not written | Written |
| `dependencies` as a list | Takes the comma-separated form only | Works the same as the comma-separated form |

## If you are on muddy 3.5.1 or earlier

Older versions of muddy built these differently from muddler. All of them now
match.

| In your project | muddy 3.5.1 and earlier |
| --------------- | ----------------------- |
| A timer with `hours`, `minutes`, `seconds`, or `milliseconds` | Ignored them, leaving a time of zero, which Mudlet won't run |
| A colour pattern such as `"2,0"` | Wrote it as typed, which Mudlet can't use |
| A pattern with no `type` | The build failed |
| A `prompt` pattern with no `pattern` | The build failed |
| `highlight` with no colours | Black on black |
| `dependencies` in the `mfile` | Left out of the package |
| Key names `caps`, `num`, `scroll`, and the modifier `ctl` | Not recognised |
| `keyCode` and `keyModifier` on a keybinding | Ignored |
| Buttons in `src/buttons/` | Not read |

Three more fixes since 3.5.1 are muddy's own:

- A trigger made with `--add trigger` failed the build, because its two
  highlight colours start out empty. An empty colour now takes the default.
- A `time` past `23:59:59.999` built as written, and Mudlet never ran the
  timer. It now fails the build.
- [Unpack](/guides/unpack/) moved a folder that sat between two items. The
  folder now keeps its place.
