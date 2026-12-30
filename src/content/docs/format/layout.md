---
title: Project Layout
description: How a muddy project is laid out, how items pair JSON with Lua, and how folders, resources, and tokens work.
---

A muddy project is a folder with an `mfile` and a `src/` directory. This is
the same layout [muddler](https://github.com/demonnic/muddler) uses.

```text
MyPackage/
├── mfile
├── README.md
└── src/
    ├── aliases/
    ├── buttons/
    ├── keys/
    ├── scripts/
    ├── timers/
    ├── triggers/
    └── resources/
```

You only need the folders you use. Plenty of packages are just
`src/scripts/`.

| Part | What it holds |
| ---- | ------------- |
| [`mfile`](/format/mfile/) | The package's name, version, author, and other details |
| [`src/aliases/`](/format/aliases/) | Aliases |
| [`src/buttons/`](/format/buttons/) | Buttons, menus, and toolbars |
| [`src/keys/`](/format/keys/) | Keybindings |
| [`src/scripts/`](/format/scripts/) | Scripts |
| [`src/timers/`](/format/timers/) | Timers |
| [`src/triggers/`](/format/triggers/) | Triggers |
| `src/resources/` | Images, sounds, and any other files your package ships |

## Items are JSON plus Lua

Each kind of item has a JSON file named after it: `aliases.json`,
`buttons.json`, `keys.json`, `scripts.json`, `timers.json`, `triggers.json`. The file holds a list, with one
entry per item.

```json
[
  {
    "name": "Say Hi",
    "regex": "^hi$"
  }
]
```

The code for an item goes in a `.lua` file beside the JSON file, named after
the item. Spaces in the name become underscores:

```text
src/aliases/
├── aliases.json
└── Say_Hi.lua
```

If an item is not a folder and muddy can't find its Lua file, the build warns
you and carries on with no code for that item.

For a one-liner, you can skip the file and put the code in the entry:

```json
{
  "name": "Say Hi",
  "regex": "^hi$",
  "script": "send('say hi')"
}
```

When `script` is set, muddy uses it and does not look for a file.

## Settings every item has

| Setting | What it does | Default |
| ------- | ------------ | ------- |
| `name` | The item's name in Mudlet. Required. | |
| `isActive` | Whether the item is switched on. | `"yes"` |
| `isFolder` | Whether the item is a folder (a group, in Mudlet's editor). | `"no"` |
| `script` | Lua code. Leave it out to use the item's `.lua` file. | |
| `children` | Items nested inside this one. | |

Yes-or-no settings take `"yes"` and `"no"`. `true` and `false` work too.

## Folders

There are two ways to group items into folders.

**Use directories.** Every directory under a kind's folder becomes a folder in
Mudlet, with the directory's name:

```text
src/triggers/
└── Combat/
    ├── triggers.json
    └── Low_health.lua
```

That gives you a `Combat` folder in Mudlet with the triggers from that
`triggers.json` inside it. Directories can be nested as deep as you like.

To give such a folder its own settings, say to switch it off, add an entry for
it to the JSON file one level up. Use the directory's name and
`"isFolder": "yes"`:

```json
[
  {
    "name": "Combat",
    "isFolder": "yes",
    "isActive": "no"
  }
]
```

**Use `children`.** An entry with `"isFolder": "yes"` can list its items
right there:

```json
[
  {
    "name": "Combat",
    "isFolder": "yes",
    "children": [
      {
        "name": "Low health",
        "patterns": [{"pattern": "You are bleeding", "type": "substring"}]
      }
    ]
  }
]
```

The Lua files for children sit beside the JSON file that lists them, however
deep the nesting goes. Here that is `Low_health.lua`, next to `triggers.json`.

## Order

Mudlet keeps items in the order the package has them. Scripts load in that
order, and buttons sit on their toolbar in it.

- **Items in a JSON file** build in the order the file lists them.
- **A `children` folder** builds where its entry sits in the list.
- **Directories** build as a block. At the top of a kind, such as
  `src/scripts/`, they come after the items in that folder's JSON file. Inside
  a directory, its sub-directories come before the items in its JSON file.

So when a folder has to sit between two items, write it as a `children`
folder. The order between two directories side by side comes from the file
system, in muddy and in muddler alike. When that order matters, put the
folders in a JSON file as `children` folders, where the order is the one you
write.

## Resources

Everything in `src/resources/` is copied into the package as it is, keeping
its folders. Once the package is installed, Mudlet puts those files in the
package's own folder, which you reach from Lua with:

```lua
getMudletHomeDir() .. "/@PKGNAME@/"
```

To leave files out of a build, see [Ignore Patterns](/guides/ignore-patterns/).

## Tokens

muddy swaps a few tokens for real values as it builds. Use them anywhere in
your items: in Lua code, and in the JSON files too.

| Token | Becomes |
| ----- | ------- |
| `@PKGNAME@` or `__PKGNAME__` | The package name from your `mfile` |
| `@VERSION@` or `__VERSION__` | The version from your `mfile`, or nothing if there isn't one |

So this line keeps working when you rename the package:

```lua
local logo = getMudletHomeDir() .. "/@PKGNAME@/logo.png"
```

It also lets you `require` a Lua file you ship in `src/resources/`:

```lua
local emco = require("@PKGNAME@.emco")
```

Tokens are not replaced inside the files in `src/resources/`.

## What a build produces

```text
MyPackage/
├── build/
│   ├── MyPackage.mpackage    the package to install or share
│   └── MyPackage.xml         the items, in the form Mudlet reads
└── .output                   only when the mfile sets outputFile
```
