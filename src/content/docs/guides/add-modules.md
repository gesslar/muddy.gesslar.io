---
title: Add Modules
description: Scaffold a new alias, button, key, script, timer, or trigger from the command line with --add.
---

muddy can scaffold new modules directly from the command line using `--add`.
This creates the type directory (if needed), adds an entry to the `{type}.json`
with all available fields from the schema pre-filled, and creates an empty
`.lua` file — ready for you to fill in.

```shell
# Add a named script
muddy . --add script --name "My Script"

# Add an alias with auto-generated temp name (new_alias_1, new_alias_2, ...)
muddy . --add alias

# Short form
muddy . -a trigger --name "Health Warning"
```

Valid types: `alias`, `button`, `key`, `script`, `timer`, `trigger`.

A button goes onto a toolbar, since Mudlet shows nothing for a button without
one. See [Buttons](/format/buttons/#adding-a-button-from-the-command-line).

## What you get

Say you run this:

```shell
muddy . --add alias --name "Say Hi"
```

muddy adds an entry to `src/aliases/aliases.json`, with every setting an alias
can have already there for you to fill in:

```json
[
  {
    "name": "Say Hi",
    "isActive": "yes",
    "isFolder": "no",
    "regex": "",
    "command": ""
  }
]
```

It also creates an empty `src/aliases/Say_Hi.lua` for the alias's code.
