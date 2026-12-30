---
title: Changelog
description: What changed in each release of muddy, newest first.
---

What changed in each release of muddy, newest first. This page sticks to what
you'd notice when using it. For everything else, dependency updates included,
see the [releases on GitHub](https://github.com/gesslar/muddy/releases).

## 3.6.1

_December 30, 2026_

The `README.md` that `--generate` writes into a new project now links to
[this site](/format/layout/) for how to describe your items in JSON, where it
used to send you to muddler's wiki. Nothing changes in how muddy builds.

## 3.6.0

_December 30, 2026_

Buttons, and a project written for muddler now builds into what Mudlet
expects.

- Buttons build from `src/buttons/buttons.json`. A folder at the top is a
  toolbar, a folder inside one is a menu, and anything else is a button.
  Settings such as `location` take a word, like `"left"`, or Mudlet's number,
  and muddler's short names `pushdown`, `flat`, and `customLayout` work too.
  See [Buttons](/format/buttons/).
- `--add button` puts a new button on the project's first toolbar, and makes a
  toolbar if there is none. `muddy unpack` writes a package's buttons back
  out, where it used to drop them. `--generate` asks whether you want example
  buttons, so anything that pipes answers into it needs one more line.
- Timers read `hours`, `minutes`, `seconds`, and `milliseconds`. They were
  ignored before, which left a timer Mudlet wouldn't run. A part out of range,
  or a `time` past `23:59:59.999`, now fails the build. See
  [Timers](/format/timers/#writing-the-time).
- Colour patterns written as `"2,0"` are turned into the form Mudlet matches,
  with `IGNORE` and `DEFAULT` for either side. A pattern with no `type` is a
  `substring`, and a `prompt` pattern needs no `pattern`. See
  [Triggers](/format/triggers/#colour-patterns).
- Keybindings take `keyCode` and `keyModifier` for a key with no name, the
  modifier `ctl`, and the lock keys as `caps`, `num`, and `scroll`. See
  [Keybindings](/format/keys/#keys-with-no-name).
- `dependencies` in the `mfile` is written into the package, as names with
  commas between them or as a list, and unpack writes it back. See
  [The mfile](/format/mfile/#dependencies).
- Smaller fixes: a `highlight` with no colours is red on yellow, Mudlet's own
  default, where it was black on black. A trigger made with `--add trigger`
  builds. Packages exported from Mudlet unpack and rebuild cleanly: a colour
  pattern such as `FG6BG2` comes back as `"2,0"`, and the `-1` key codes that
  older versions of Mudlet wrote come back as unbound keys.

## 3.5.1

_December 30, 2026_

A dependency update and README tidying: the command for installing muddy as a
dev dependency now reads `npm i -D @gesslar/muddy`. Nothing changes in how
muddy works.

## 3.5.0

_December 30, 2026_

Sign the packages you build, and check the signed ones you download.

- `muddy --sign <key>` signs the package it builds with an SSH key, using the
  `ssh-keygen` that already ships with Windows, macOS, and Linux. A build that
  is asked to sign and can't will fail instead of writing an unsigned package.
  See [Sign a Package](/signing/sign/).
- `--public-key-url`, given with `--sign`, records in the package where your
  public key is published.
- `muddy verify` checks a signed package: that the signature matches, that
  every file is intact, and that the key is the publisher's. See
  [Verify a Package](/signing/verify/).
- `muddy signer` reports which key signed a package and whether that key is
  published where the package says, as text or as JSON with `--json`. See
  [See Who Signed a Package](/signing/signer/).
- `muddy unpack` leaves the signature files out of the project it writes, and
  watch mode doesn't sign.

## 3.4.0

_October 25, 2026_

muddler's names for trigger pattern types, and a long list of fixes to building
and unpacking.

- Trigger patterns accept muddler's type names `startOfLine`, `exactMatch`,
  and `colour`, alongside muddy's `begin`, `exact`, and `color`. Unpacking
  still writes muddy's names. See [Triggers](/format/triggers/).
- Text with an `&` in it, such as `&nbsp;` in a style sheet, is no longer cut
  short when Mudlet imports the package. This covers scripts, commands,
  patterns, and event handler names.
- Items can hold other items in a `children` list, the way muddler lays them
  out: a chain of triggers inside a trigger, or offset timers inside a timer.
  A folder can also be declared in the JSON file to give it settings of its
  own, such as being disabled. Unpack writes both back out.
- `muddy version` takes a project directory, and follows `--mfile`, so you can
  bump a project you're not standing in. See
  [Version Management](/guides/version-management/).
- An `mfile` with no `package` builds under the project folder's name, and one
  with no `version` builds without one. An `mfile` that isn't valid JSON stops
  the build with a message saying what's wrong.
- Unpack copes with more of what real packages contain: many more named keys,
  items and folders that share a name, and folders whose names can't be used
  as directory names.

## 3.3.0

_June 27, 2026_

New projects come with the hot reload helper script.

- `muddy --generate` writes a `<Package>.MuddyHelper.lua` into the new project,
  the same one `muddy unpack` writes. See
  [Hot Reload in Mudlet](/guides/hot-reload/).
- Item names with characters that can't go in a file name, such as `/`, `:`,
  or `*`, are handled. Unpack writes a safe `.lua` file name for them, and
  `--add` turns such a name down and asks for a better one.

## 3.2.3

_June 26, 2026_

Unpack no longer loses the name of a folder that holds both items and
subfolders.

## 3.2.2

_June 26, 2026_

Tidying in the Muddy mpackage, the one that does
[hot reload](/guides/hot-reload/).

- It checks for Mudlet 4.20.0 or newer, and does nothing on an older Mudlet.
- A failed install or uninstall cleans up after itself.

## 3.2.1

_June 25, 2026_

The package icon is recorded by its file name alone, which is what Mudlet
expects. See [The mfile](/format/mfile/).

## 3.2.0

_June 25, 2026_

Hot reload is more dependable. The Muddy mpackage now waits for your
old package to finish uninstalling before it installs the new build. Before
this, the install sometimes didn't happen. See
[Hot Reload in Mudlet](/guides/hot-reload/).

## 3.1.1

_June 25, 2026_

A fix for an unlikely case in how `muddy version` finds the `version` key in a
file.

## 3.1.0

_June 25, 2026_

`muddy version` can keep a `package.json` in step with your `mfile`.

- `--package` also writes the new version into a `package.json` in the same
  directory, leaving the rest of that file as you wrote it.
- If there is no `package.json`, or it has no `version`, the `mfile` is still
  updated and you get a warning. `--no-warn` silences it. See
  [Version Management](/guides/version-management/).

## 3.0.0

_June 25, 2026_

muddy runs in reverse: `muddy unpack` turns a built `.mpackage` back into a
project you can edit.

- Definitions, scripts, folders, resources, and the `mfile` all come back,
  including pattern types, key combinations, trigger highlights, and event
  handlers. See [Unpack an mpackage](/guides/unpack/).
- Unpack writes a `<Package>.MuddyHelper.lua` beside the `mfile`, ready for
  hot reload. `--no-helper` skips it.
- `--readme` writes the package's description to `README.md` instead of the
  `mfile`.

## 2.3.0

_June 24, 2026_

Hot reload arrives, and watch mode is rebuilt.

- The Muddy mpackage reinstalls your package every time it's
  rebuilt. See [Hot Reload in Mudlet](/guides/hot-reload/).
- Watch mode has a new file watcher underneath, and pressing <kbd>r</kbd>
  rebuilds right away. See [Watch Mode](/guides/watch-mode/).

## 2.2.3

_June 21, 2026_

Dependency updates and README tidying. Nothing changes in how muddy works.

## 2.2.2

_May 14, 2026_

Clearer messages during a build. A project with no description in its `mfile`
and no `README.md` now gets a warning.

## 2.2.1

_May 14, 2026_

Watch mode waits a moment for file changes to settle before it rebuilds, so a
burst of changes makes one build. This was a fix for Windows.

## 2.2.0

_May 13, 2026_

A `muddy version` command for the version in your `mfile`.

- `muddy version patch`, `minor`, and `major` bump it, `muddy version current`
  prints it, and `muddy version set 4.5.6` sets it. Only the version number
  changes, and no git commit or tag is made. See
  [Version Management](/guides/version-management/).
- muddy runs on any Node.js 24 release.

## 2.1.0

_April 12, 2026_

Triggers can be written the way muddler writes them: a `patterns` list with
named types, and settings such as `multiline`, `filter`, `highlight`, and
`soundFile`. See [Triggers](/format/triggers/).

## 2.0.0

_April 12, 2026_

Keybindings are written as key combinations.

- A keybinding's `keys` setting takes a combination such as `Ctrl+Shift+R`,
  with the key names Mudlet shows. This replaces the numeric `keyCode` and
  `keyModifier` settings. See [Keybindings](/format/keys/).
- The build warns about a combination it can't read, and about a folder of
  keybindings or timers with settings that Mudlet ignores on folders.

## 1.6.0

_April 11, 2026_

Ignore patterns are matched against paths inside `src/` everywhere. Before
this, files under `src/resources/` were matched from the resources folder, so
the same pattern could mean two things. See
[Ignore Patterns](/guides/ignore-patterns/).

## 1.5.0

_April 9, 2026_

`muddy --add <type>` adds a new alias, key, script, timer, or trigger to a
project: an entry in the JSON file and an empty `.lua` file beside it. `--name`
names it. See [Add Modules](/guides/add-modules/).

## 1.4.1

_April 9, 2026_

A `title` in your `mfile` makes it into the package. See
[The mfile](/format/mfile/).

## 1.4.0

_April 9, 2026_

Each build writes the time it was built to `build/.built`.

## 1.3.0

_April 7, 2026_

`muddy --generate` starts a new project. It asks for a name, version, author,
and description, and which item types you want, then writes the `mfile`, the
`src/` folders with a working example of each, and a `README.md`. See
[Quick Start](/start/quick-start/).

## 1.2.0

_April 6, 2026_

`-m`, `--mfile <path>` builds with an `mfile` other than the project's own. See
[Command Line](/reference/cli/).

## 1.1.0

_April 6, 2026_

An `ignore` list in your `mfile` leaves files out of the package by glob
pattern, both items and resources. See
[Ignore Patterns](/guides/ignore-patterns/).

## 1.0.0

_April 5, 2026_

muddy moves from the Unlicense to the 0BSD license, and runs on Node.js 24.11
and newer. See [Credits & License](/credits/).

## 0.4.3

_March 1, 2026_

The install instructions use npm in place of pnpm, along with dependency
updates. Nothing changes in how muddy works.

## 0.4.2

_February 8, 2026_

The `.output` file is overwritten in place rather than deleted and written
again.

## 0.4.1

_February 8, 2026_

A fix for the README fallback added in 0.4.0.

## 0.4.0

_February 8, 2026_

- A build also writes the package's XML to `build/<package>.xml`.
- When your `mfile` has no description, the contents of `README.md` are used.
  See [The mfile](/format/mfile/).

## 0.3.0

_February 8, 2026_

An item that doesn't say otherwise is active and is not a folder.

## 0.2.0

_February 8, 2026_

The tokens `@PKGNAME@`, `__PKGNAME__`, `@VERSION@`, and `__VERSION__` are
replaced with your package's name and version in the built package. See
[Project Layout](/format/layout/).

## 0.1.0

_February 8, 2026_

The `.mpackage` is written to a `build` directory inside the project, rather
than straight into the project folder.

## 0.0.1

_February 8, 2026_

The first release. muddy builds a Mudlet `.mpackage` from a muddler-style
project: an `mfile`, and a `src/` folder of aliases, keys, scripts, timers,
triggers, and resources. It includes watch mode, which rebuilds when a file
changes.
