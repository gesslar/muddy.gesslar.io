---
title: Quick Start
description: Generate a muddy project, build it into an mpackage, and install it in Mudlet.
---

In a few minutes you'll have a project on disk, a built package, and that
package installed in Mudlet.

## 1. Generate a project

```shell
npx @gesslar/muddy --generate
```

muddy asks a few questions: a project name, a starting version, an author, and
a one-line description. Then it asks which kinds of example items you want
(scripts, aliases, triggers, keybindings, timers, buttons) and whether you
want a `.gitignore`. Press Enter to take the default shown in `[brackets]`.

It creates a folder named after the project. With example scripts and aliases,
it looks like this:

```text
MyPackage/
├── mfile                        describes the package
├── README.md                    a template to fill in
├── MyPackage.MuddyHelper.lua    for hot reloading in Mudlet
├── .gitignore                   ignores build/ and .output
└── src/
    ├── aliases/
    │   └── MyPackage/
    │       ├── aliases.json
    │       └── MyPackage.lua
    └── scripts/
        └── MyPackage/
            ├── scripts.json
            └── MyPackage_example_script.lua
```

## 2. Look around

There are three things to know about a project.

**The `mfile` describes the package.** It's a small JSON file:

```json
{
  "package": "MyPackage",
  "version": "1.0.0",
  "author": "gesslar",
  "title": "\"MyPackage\" by gesslar",
  "outputFile": true
}
```

**`src/` has a folder for each kind of item**: `aliases`, `buttons`, `keys`,
`scripts`, `timers`, and `triggers`. You only need the ones you use.

**Each item is an entry in a JSON file, plus a Lua file.** The JSON file is
named after the kind (`aliases.json`, `triggers.json`, and so on) and lists the
items with their settings. The code for each item lives beside it in a `.lua`
file with the item's name. Spaces in the name become underscores, so a trigger
called `Rat out` gets its code from `Rat_out.lua`.

This is the same layout muddler uses. [Project Layout](/format/layout/) has
the full picture, and each kind of item has a page listing its settings, such
as [Triggers](/format/triggers/).

## 3. Build it

```shell
npx @gesslar/muddy MyPackage
```

The package is written to `MyPackage/build/MyPackage.mpackage`. The same
folder also gets `MyPackage.xml`, which is the package's contents in the form
Mudlet reads.

Because the generated `mfile` sets `outputFile` to `true`, the build also
writes a small `.output` file at the root of the project, with the package's
name and where the `.mpackage` is:

```json
{"name":"MyPackage","path":"/build/MyPackage.mpackage"}
```

## 4. Install it in Mudlet

Open Mudlet's package manager (Alt-O) and install
`MyPackage/build/MyPackage.mpackage`. Dragging the file onto the Mudlet window
works too.

## Next steps

- Rebuild on every change with [watch mode](/guides/watch-mode/).
- Skip the reinstalling: have Mudlet pick up every rebuild with
  [hot reload](/guides/hot-reload/).
- Add more items with [`--add`](/guides/add-modules/).
