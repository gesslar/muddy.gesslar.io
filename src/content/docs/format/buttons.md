---
title: Buttons
description: The settings for buttons, menus, and toolbars in buttons.json.
---

Buttons live in `src/buttons/`, in a file named `buttons.json`.

Mudlet shows buttons on a toolbar, so a button always sits inside a folder:

- A **folder at the top** is a **toolbar**.
- A **folder inside a toolbar** is a **menu**.
- **Anything else** is a **button**.

The easy way to make a toolbar is a directory. This is
`src/buttons/Combat/buttons.json`, and `Combat` becomes the toolbar:

```json
[
  {
    "name": "Look",
    "commandButtonDown": "look"
  },
  {
    "name": "Heal"
  }
]
```

`Look` sends a command. `Heal` runs the code in `Heal.lua`, beside the JSON
file:

```lua
send("drink health")
echo("Healing!\n")
```

A button can do both. The command is sent first, then the code runs.

## Settings for a button

| Setting | What it does | Default |
| ------- | ------------ | ------- |
| `name` | The button's label in Mudlet. Required. | |
| `commandButtonDown` | Text to send to the game when the button is pressed. | |
| `commandButtonUp` | For a push-down button: text to send when it comes back up. | |
| `isPushButton` | `"yes"` for a [push-down button](#push-down-buttons). muddler's `pushdown` works too. | `"no"` |
| `mButtonState` | Whether a push-down button starts `"up"` or `"down"`. | `"up"` |
| `script` | Lua code. Leave it out to use the button's `.lua` file. | |
| `icon` | The path to an image file to show on the button. | |
| `css` | A [style sheet](#styling) for the button. | |
| `buttonRotation` | Turns the label: `"none"`, `"left"`, or `"right"`. | `"none"` |
| `isActive` | Whether the button is switched on. | `"yes"` |
| `isFolder` | Whether this is a folder: a toolbar or a menu. | `"no"` |
| `children` | Buttons and menus nested inside this one. | |

## Settings for a toolbar

A toolbar is a folder, so these go on an entry with `"isFolder": "yes"`.

| Setting | What it does | Default |
| ------- | ------------ | ------- |
| `location` | Where the toolbar sits: `"top"`, `"left"`, `"right"`, or `"floating"`. | `"top"` |
| `orientation` | Which way the buttons run: `"horizontal"` or `"vertical"`. | `"horizontal"` |
| `buttonColumn` | How many rows the buttons are laid out in. For a toolbar that runs down the window, how many columns. From 0 to 99. | `1` |
| `css` | A [style sheet](#styling) for the toolbar. | |
| `isActive` | Whether the toolbar is shown. | `"yes"` |

Folders, `children`, and Lua files work the same for every kind of item. See
[Project Layout](/format/layout/).

### Giving a directory's toolbar its settings

When the toolbar is a directory, put an entry with the same name in the
`buttons.json` one level up. The two build as one toolbar.

`src/buttons/buttons.json`:

```json
[
  {
    "name": "Combat",
    "isFolder": "yes",
    "location": "left",
    "orientation": "vertical"
  }
]
```

`src/buttons/Combat/buttons.json` holds the buttons, as before.

### A toolbar in one file

You can skip the directory and list the buttons as `children`. Their Lua files
go beside this JSON file.

```json
[
  {
    "name": "Combat",
    "isFolder": "yes",
    "location": "left",
    "children": [
      {"name": "Look", "commandButtonDown": "look"},
      {"name": "Heal"}
    ]
  }
]
```

## Menus

A folder inside a toolbar is a menu. Its buttons drop down when you click it.

```json
[
  {
    "name": "Combat",
    "isFolder": "yes",
    "children": [
      {"name": "Look", "commandButtonDown": "look"},
      {
        "name": "Potions",
        "isFolder": "yes",
        "children": [
          {"name": "Health", "commandButtonDown": "drink health"},
          {"name": "Mana", "commandButtonDown": "drink mana"}
        ]
      }
    ]
  }
]
```

## Push-down buttons

A push-down button stays down when you press it, and comes back up when you
press it again. It has a command for each:

```json
{
  "name": "Sneak",
  "isPushButton": "yes",
  "commandButtonDown": "sneak on",
  "commandButtonUp": "sneak off"
}
```

An ordinary button only ever sends `commandButtonDown`.

## Styling

`css` takes a Qt style sheet, the same thing you type into the style box in
Mudlet's button editor:

```json
{
  "name": "Flee",
  "commandButtonDown": "flee",
  "css": "QPushButton { background-color: #aa0000; color: white; }"
}
```

## Words and numbers

Mudlet stores `location`, `orientation`, `buttonRotation`, and `mButtonState`
as numbers. muddy takes the word or the number, and
[unpack](/guides/unpack/) gives you the word back.

| Setting | Words, and the numbers they stand for |
| ------- | ------------------------------------- |
| `location` | `"top"` 0, `"left"` 2, `"right"` 3, `"floating"` 4 |
| `orientation` | `"horizontal"` 0, `"vertical"` 1 |
| `buttonRotation` | `"none"` 0, `"left"` 1, `"right"` 2 |
| `mButtonState` | `"up"` 1, `"down"` 2 |

The words are lower case, as shown. A value that isn't in this table fails the
build, with a message naming the button and the setting.

`location` also takes `1`. That was the bottom edge, which Mudlet no longer
offers and treats as the top. Packages exported from Mudlet often carry it.

## Things to watch for

- **A button needs a toolbar.** Mudlet shows nothing for a button at the top
  level of `src/buttons/buttons.json`. muddy warns you, and still builds the
  package. Put the button in a folder.
- **Order.** Buttons appear in the order you list them. Directories inside a
  folder come before the buttons listed in its JSON file, so a menu that sits
  between two buttons is written with `children`. See
  [Order](/format/layout/#order).
- **Lua files.** A button with no `script` and no `.lua` file gets a warning,
  like any other item. An empty `.lua` file is fine for a button that only
  sends a command.

## Older settings

Mudlet still reads these from a package, though its editor no longer offers
them. muddy keeps them so that an older package survives
[unpack](/guides/unpack/) and a rebuild.

| Setting | What it does | Default |
| ------- | ------------ | ------- |
| `isFlatButton` | Draws the button flat. muddler's `flat` works too. | `"no"` |
| `useCustomLayout` | Places and sizes the item from the four settings below. muddler's `customLayout` works too. | `"no"` |
| `posX`, `posY` | Position, in pixels. | `0` |
| `sizeX`, `sizeY` | Size, in pixels. | `0` |
| `buttonFillerOffset` | How many places the toolbar's first button is moved along. From 0 to 98. | `0` |

Two more things come from older packages and from muddler:

- **`buttonColor`** is accepted and left out of the package. Mudlet no longer
  reads it.
- **`orientation` on a button** does nothing, because Mudlet lays buttons out
  by their toolbar's `orientation`. muddy writes a button as vertical when you
  leave it out, as Mudlet's editor and muddler do.

## Adding a button from the command line

```shell
muddy . --add button --name "Heal"
```

This puts the button on the project's first toolbar:

- A toolbar listed in `src/buttons/buttons.json` comes first.
- With none there, it is the first directory under `src/buttons/` that has a
  `buttons.json`, going by name. The button and its `.lua` file go into that
  directory.
- If the project has no toolbar yet, muddy makes one named `Toolbar` in
  `src/buttons/buttons.json`.

A toolbar can have its settings in `src/buttons/buttons.json` and its buttons
in [a directory of its name](#giving-a-directorys-toolbar-its-settings). The
new button goes into that directory, with the others.

muddy turns down a name the toolbar already has. See
[Add Modules](/guides/add-modules/).
