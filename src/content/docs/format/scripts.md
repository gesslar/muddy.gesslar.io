---
title: Scripts
description: The settings for a script in scripts.json.
---

Scripts live in `src/scripts/`, in a file named `scripts.json`.

```json
[
  {
    "name": "Vitals",
    "eventHandlerList": ["gmcp.Char.Vitals"]
  }
]
```

The code goes in `Vitals.lua`, beside the JSON file:

```lua
function Vitals(event)
  echo("HP: " .. gmcp.Char.Vitals.hp .. "\n")
end
```

## Settings

| Setting | What it does | Default |
| ------- | ------------ | ------- |
| `name` | The script's name in Mudlet. Required. | |
| `eventHandlerList` | A list of events this script handles. | none |
| `script` | Lua code. Leave it out to use the script's `.lua` file. | |
| `isActive` | Whether the script is switched on. | `"yes"` |
| `isFolder` | Whether this is a folder. | `"no"` |
| `children` | Scripts nested inside this one. | |

Folders, `children`, and Lua files work the same for every kind of item. See
[Project Layout](/format/layout/).

## Event handlers

`eventHandlerList` is the same as the list of registered event handlers in
Mudlet's script editor. When one of those events happens, Mudlet calls the
function that has the same name as the script. In the example above, that is
`Vitals`.

A script with no events is fine. Most are just code that runs when the package
loads:

```json
[
  {
    "name": "Setup"
  }
]
```

## Load order

Scripts load in the order they are listed in `scripts.json`. Put the ones that
others rely on first.
