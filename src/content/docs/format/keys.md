---
title: Keybindings
description: The settings for a keybinding in keys.json, and how to write a key combination.
---

Keybindings live in `src/keys/`, in a file named `keys.json`.

```json
[
  {
    "name": "Clear screen",
    "keys": "ctrl+shift+c"
  }
]
```

The code goes in `Clear_screen.lua`, beside the JSON file:

```lua
clearWindow()
```

## Settings

| Setting | What it does | Default |
| ------- | ------------ | ------- |
| `name` | The keybinding's name in Mudlet. Required. | |
| `keys` | The key combination, such as `"ctrl+shift+c"` or `"f5"`. | |
| `keyCode` | The key's number, for a key with no name. See [Keys with no name](#keys-with-no-name). | |
| `keyModifier` | The modifiers' number, to go with `keyCode`. | |
| `command` | Text to send to the game when the key is pressed. | |
| `script` | Lua code. Leave it out to use the keybinding's `.lua` file. | |
| `isActive` | Whether the keybinding is switched on. | `"yes"` |
| `isFolder` | Whether this is a folder. | `"no"` |
| `children` | Keybindings nested inside this one. | |

Folders, `children`, and Lua files work the same for every kind of item. See
[Project Layout](/format/layout/).

## Writing a key combination

Join the parts with `+`: any modifiers, then one key. Upper and lower case
make no difference.

```json
"keys": "ctrl+alt+f1"
```

### Modifiers

| Modifier | Also written |
| -------- | ------------ |
| `shift` | |
| `ctrl` | `control`, `ctl` |
| `alt` | `opt`, `option` |
| `meta` | `cmd`, `command`, `win`, `super` |
| `keypad` | |

Use `keypad` for keys on the number pad: `"keypad+5"`.

### Keys

| Kind | Names |
| ---- | ----- |
| Letters and digits | `a` to `z`, `0` to `9` |
| Function keys | `f1` to `f35` |
| Editing | `space`, `tab`, `backspace`, `return`, `enter`, `insert`, `delete`, `escape` |
| Moving around | `left`, `right`, `up`, `down`, `home`, `end`, `pageup`, `pagedown` |
| Locks and others | `capslock`, `numlock`, `scrolllock` (or `caps`, `num`, `scroll`), `print`, `pause`, `clear` |
| Symbols | Type the symbol itself, such as `-`, `/`, `*`, or `;` |

Some keys have shorter names: `esc`, `bksp`, `ins`, `del`, `spc`, `pgup`, and
`pgdn`.

`return` is the Enter key on the main part of the keyboard. `enter` is the one
on the number pad.

### Things to watch for

- **Bindings are key presses, not characters.** A capital `K` is the `k` key
  with shift held, so write `"shift+k"`. Writing `"K"` binds plain `k`.
- **Symbols follow your keyboard.** muddy binds the key and the modifiers you
  write, and nothing more, because keyboards differ from country to country.
  Write the symbol, with the modifiers you hold to type it. On a US keyboard
  `!` is typed with shift, so the binding is `"shift+!"`. On a keyboard where
  `!` has its own key, it is `"!"`.
- **The plus key.** `+` joins the parts, so write the key as `plus`:
  `"ctrl+plus"`. A doubled plus at the end works too: `"ctrl++"`.
- **One key per binding.** If you give two, muddy keeps the first and warns
  you.

If muddy doesn't recognise a key name, it warns you and still builds the
package. That binding won't fire in Mudlet until you fix the name.

## Keys with no name

A few keys have no name muddy knows, such as the camera button some keyboards
have. Bind one by its numbers. `keyCode` is the key, and `keyModifier` is
the modifiers held with it:

```json
[
  {
    "name": "Camera button",
    "keyCode": 17825824,
    "keyModifier": 0
  }
]
```

These are the numbers Mudlet stores for a keybinding. The easy way to find
them is to make the keybinding in Mudlet, export it, and run
[unpack](/guides/unpack/) on the package: a key muddy can't name comes back
with its `keyCode` and `keyModifier` filled in. A key muddy can name, held
with a modifier it can't, comes back with `keys` and `keyModifier`.

- Each is a whole number, as a number or a string of digits. Anything else
  fails the build.
- A `keyCode` of `0` or `33554431` means "no key". muddy warns you, because
  the binding will never fire.
- You can leave `keys` out when you give `keyCode`.
- If you give both, `keyCode` replaces the key from `keys`, and `keyModifier`
  replaces its modifiers.

:::note
`keyCode`, `keyModifier`, `ctl`, and the short lock-key names `caps`, `num`,
and `scroll` are new after muddy 3.5.1.
:::

## Folders of keybindings

A keybinding folder groups keybindings. Mudlet does not fire a folder's own
`keys`, `command`, or `script`, so muddy warns you if you set any of them on a
folder. Put them on a keybinding inside it.
