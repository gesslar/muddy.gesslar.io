---
title: Aliases
description: The settings for an alias in aliases.json.
---

Aliases live in `src/aliases/`, in a file named `aliases.json`.

```json
[
  {
    "name": "Say Hi",
    "regex": "^hi (\\w+)$"
  }
]
```

The code goes in `Say_Hi.lua`, beside the JSON file:

```lua
send("say Hi, " .. matches[2] .. "!")
```

## Settings

| Setting | What it does | Default |
| ------- | ------------ | ------- |
| `name` | The alias's name in Mudlet. Required. | |
| `regex` | The pattern to match against what you type. | |
| `command` | Text to send to the game when the alias fires. The same as the command box in Mudlet's alias editor. | |
| `script` | Lua code. Leave it out to use the alias's `.lua` file. | |
| `isActive` | Whether the alias is switched on. | `"yes"` |
| `isFolder` | Whether this is a folder. | `"no"` |
| `children` | Aliases nested inside this one. | |

Folders, `children`, and Lua files work the same for every kind of item. See
[Project Layout](/format/layout/).

## Backslashes

In JSON, a backslash starts an escape, so a pattern needs two of them where
you would type one in Mudlet. `^hi (\w+)$` is written:

```json
"regex": "^hi (\\w+)$"
```

## Send a command with no code

For an alias that only sends something, `command` is enough:

```json
[
  {
    "name": "Check score",
    "regex": "^sc$",
    "command": "score"
  }
]
```

muddy still looks for `Check_score.lua` and warns that it isn't there. The
warning is harmless.
